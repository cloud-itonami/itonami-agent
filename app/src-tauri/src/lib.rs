// Thin host. The itonami agent core (Otehon .cljc compiled to ClojureScript)
// runs in the WebView.
#[cfg(target_os = "macos")]
mod yataverse_worktrees;

#[tauri::command]
fn awai_host_info() -> serde_json::Value {
    serde_json::json!({
        "schema": "awai.shell.host.v1",
        "app": "cloud.itonami.agent",
        "external_operations": []
    })
}

fn app_context<R: tauri::Runtime>() -> tauri::Context<R> {
    tauri::generate_context!()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default().runtime(tauri_runtime_wry::Wry::default());
    #[cfg(target_os = "macos")]
    let builder = builder.invoke_handler(tauri::generate_handler![
        awai_host_info,
        yataverse_worktrees::yataverse_list_worktrees
    ]);
    #[cfg(not(target_os = "macos"))]
    let builder = builder.invoke_handler(tauri::generate_handler![awai_host_info]);
    builder
        .run(app_context())
        .expect("Itonami Agent initialization failed");
}
