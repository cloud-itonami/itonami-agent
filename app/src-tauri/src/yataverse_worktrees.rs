use reqwest::{redirect::Policy, StatusCode};
use serde::{Deserialize, Serialize};
use std::{
    process::{Command, Stdio},
    time::Duration,
};

const KEYCHAIN_SERVICE: &str = "yataverse-osdk-loopback";
const RESIDENT_PORT: u16 = 8788;
const PAGE_SIZE: usize = 100;
const MAX_BODY_BYTES: usize = 256 * 1024;
const OBJECT_PATH: &str = concat!(
    "/api/v2/ontologies/",
    "ri.ontology.yataverse.ontology.storage-worktree/objects/GitWorktree",
    "?select=worktreeId,path,branch,headSha,active&excludeRid=true"
);

#[derive(Debug, Serialize)]
#[serde(rename_all = "kebab-case")]
pub(crate) enum ReadError {
    Unavailable,
    InvalidResponse,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Worktree {
    worktree_id: String,
    path: String,
    branch: Option<String>,
    head_sha: Option<String>,
    active: Option<bool>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct FoundryPage {
    data: Vec<Worktree>,
    total_count: String,
    next_page_token: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct WorktreePage {
    worktrees: Vec<Worktree>,
    has_more: bool,
}

// Use the resident's existing generic-password lookup. The item is read
// only when the native command runs, and its contents stay on this side.
fn read_keychain_token() -> Result<String, ReadError> {
    let account = format!("127.0.0.1:{RESIDENT_PORT}");
    let output = Command::new("/usr/bin/security")
        .args([
            "find-generic-password",
            "-s",
            KEYCHAIN_SERVICE,
            "-a",
            &account,
            "-w",
        ])
        .stdin(Stdio::null())
        .stderr(Stdio::null())
        .output()
        .map_err(|_| ReadError::Unavailable)?;
    if !output.status.success() {
        return Err(ReadError::Unavailable);
    }
    let mut token = String::from_utf8(output.stdout).map_err(|_| ReadError::Unavailable)?;
    token.truncate(token.trim_end_matches(['\r', '\n']).len());
    if token.len() != 43
        || !token
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
    {
        return Err(ReadError::Unavailable);
    }
    Ok(token)
}

fn decode_page(body: &[u8]) -> Result<WorktreePage, ReadError> {
    let page: FoundryPage = serde_json::from_slice(body).map_err(|_| ReadError::InvalidResponse)?;
    let count = page
        .total_count
        .parse::<u64>()
        .map_err(|_| ReadError::InvalidResponse)?;
    let has_more = count > page.data.len() as u64;
    if page.data.len() as u64 != count.min(PAGE_SIZE as u64)
        || page
            .next_page_token
            .as_ref()
            .is_some_and(|token| token.is_empty())
        || page.next_page_token.is_some() != has_more
        || page
            .data
            .iter()
            .any(|row| row.worktree_id.trim().is_empty() || row.path.trim().is_empty())
    {
        return Err(ReadError::InvalidResponse);
    }
    Ok(WorktreePage {
        worktrees: page.data,
        has_more,
    })
}

async fn read_worktrees(port: u16, token: &str) -> Result<WorktreePage, ReadError> {
    let client = reqwest::Client::builder()
        .no_proxy()
        .redirect(Policy::none())
        .retry(reqwest::retry::never())
        .timeout(Duration::from_secs(3))
        .build()
        .map_err(|_| ReadError::Unavailable)?;
    let request = client
        .get(format!(
            "http://127.0.0.1:{port}{OBJECT_PATH}&pageSize={PAGE_SIZE}"
        ))
        .bearer_auth(token)
        .header(reqwest::header::ACCEPT, "application/json");
    let mut response = request.send().await.map_err(|_| ReadError::Unavailable)?;
    if response.status() != StatusCode::OK {
        return Err(ReadError::Unavailable);
    }
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|_| ReadError::Unavailable)? {
        if chunk.len() > MAX_BODY_BYTES - body.len() {
            return Err(ReadError::InvalidResponse);
        }
        body.extend_from_slice(&chunk);
    }
    decode_page(&body)
}

#[tauri::command]
pub(crate) async fn yataverse_list_worktrees() -> Result<WorktreePage, ReadError> {
    let token = tauri::async_runtime::spawn_blocking(read_keychain_token)
        .await
        .map_err(|_| ReadError::Unavailable)??;
    read_worktrees(RESIDENT_PORT, &token).await
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::{
        io::{BufRead, BufReader, Write},
        net::{Ipv4Addr, TcpListener},
        thread,
        time::Instant,
    };

    // This private fixture never calls the Tauri command or the Keychain.
    fn read_fixture(status: &str, body: &str) -> Result<WorktreePage, ReadError> {
        let listener = TcpListener::bind((Ipv4Addr::LOCALHOST, 0)).unwrap();
        listener.set_nonblocking(true).unwrap();
        let port = listener.local_addr().unwrap().port();
        let response = format!(
            "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
            body.len()
        );
        thread::scope(|scope| {
            let server = scope.spawn(|| {
                let deadline = Instant::now() + Duration::from_secs(4);
                let mut stream = loop {
                    match listener.accept() {
                        Ok((stream, _)) => break stream,
                        Err(error)
                            if error.kind() == std::io::ErrorKind::WouldBlock
                                && Instant::now() < deadline =>
                        {
                            thread::sleep(Duration::from_millis(5));
                        }
                        Err(error) => panic!("no connection to the loopback fixture: {error}"),
                    }
                };
                stream.set_nonblocking(false).unwrap();
                stream
                    .set_read_timeout(Some(Duration::from_secs(3)))
                    .unwrap();
                let mut request = BufReader::new(&stream);
                let mut line = String::new();
                request.read_line(&mut line).unwrap();
                assert_eq!(
                    line,
                    format!("GET {OBJECT_PATH}&pageSize={PAGE_SIZE} HTTP/1.1\r\n")
                );
                let mut authorized = false;
                loop {
                    line.clear();
                    if request.read_line(&mut line).unwrap() == 0 || line == "\r\n" {
                        break;
                    }
                    authorized |= line
                        .trim_end()
                        .eq_ignore_ascii_case("authorization: Bearer synthetic-fixture");
                }
                assert!(authorized);
                // The client may close early when a response exceeds its cap.
                let _ = stream.write_all(response.as_bytes());
            });
            let result = tauri::async_runtime::block_on(read_worktrees(port, "synthetic-fixture"));
            server.join().unwrap();
            result
        })
    }

    #[test]
    fn webview_cannot_invoke_the_worktree_command() {
        use tauri::test::*;

        // A same-named sentinel proves access is rejected before dispatch.
        // Even if the ACL regresses, this test cannot read the real Keychain.
        #[tauri::command(rename = "yataverse_list_worktrees")]
        fn unexpected_worktree_dispatch() -> &'static str {
            "unexpected dispatch"
        }

        let app = mock_builder()
            .invoke_handler(tauri::generate_handler![
                crate::awai_host_info,
                unexpected_worktree_dispatch
            ])
            .build(crate::app_context())
            .unwrap();
        let window = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
            .build()
            .unwrap();
        let invoke = |cmd: &str| {
            get_ipc_response(
                &window,
                tauri::webview::InvokeRequest {
                    cmd: cmd.into(),
                    callback: tauri::ipc::CallbackFn(0),
                    error: tauri::ipc::CallbackFn(1),
                    url: "tauri://localhost".parse().unwrap(),
                    body: tauri::ipc::InvokeBody::default(),
                    headers: Default::default(),
                    invoke_key: INVOKE_KEY.into(),
                },
            )
        };
        assert!(invoke("awai_host_info").is_ok());
        let rejection = invoke("yataverse_list_worktrees")
            .err()
            .expect("Worktrees IPC was allowed");
        assert!(
            rejection
                .as_str()
                .is_some_and(|message| message.contains("not allowed")),
            "unexpected IPC rejection"
        );
    }

    #[test]
    fn loopback_transport_reads_the_projection_and_rejects_http_errors_and_oversized_pages() {
        let page = read_fixture("200 OK", r#"{"data":[],"totalCount":"0"}"#).unwrap();
        assert!(page.worktrees.is_empty());
        assert!(!page.has_more);
        assert!(matches!(
            read_fixture("401 Unauthorized", ""),
            Err(ReadError::Unavailable)
        ));
        assert!(matches!(
            read_fixture("200 OK", &" ".repeat(MAX_BODY_BYTES + 1)),
            Err(ReadError::InvalidResponse)
        ));
    }

    #[test]
    fn projects_the_selected_fields() {
        let page = decode_page(
            br#"{"data":[{"worktreeId":"wt-1","path":"/synthetic/tree","active":true,"ownerChat":"omit-me","__primaryKey":"wt-1"}],"totalCount":"1"}"#,
        )
        .unwrap_or_else(|_| panic!("valid synthetic page"));
        assert_eq!(
            serde_json::to_value(page).unwrap(),
            json!({
                "worktrees": [{
                    "worktreeId": "wt-1", "path": "/synthetic/tree",
                    "branch": null, "headSha": null, "active": true
                }],
                "hasMore": false
            })
        );
    }

    #[test]
    fn rejects_malformed_or_inconsistent_pages() {
        for body in [
            r#"{"data":[{"worktreeId":"wt-1","path":"/synthetic/tree","active":"true"}],"totalCount":"1"}"#,
            r#"{"data":[{"worktreeId":"wt-1"}],"totalCount":"1"}"#,
            r#"{"data":[],"totalCount":0}"#,
            r#"{"data":[],"totalCount":"1"}"#,
            r#"{"data":[],"totalCount":"0","nextPageToken":"unexpected"}"#,
        ] {
            assert!(matches!(
                decode_page(body.as_bytes()),
                Err(ReadError::InvalidResponse)
            ));
        }
    }
}
