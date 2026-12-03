fn main() {
    let commands: &'static [&'static str] =
        if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("macos") {
            &["awai_host_info", "yataverse_list_worktrees"]
        } else {
            &["awai_host_info"]
        };
    tauri_build::try_build(
        tauri_build::Attributes::new()
            .app_manifest(tauri_build::AppManifest::new().commands(commands)),
    )
    .expect("Itonami Agent build");
}
