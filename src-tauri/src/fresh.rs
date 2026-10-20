//! The command behind Check it runs from scratch. The check itself lives
//! in the render crate. This file finds the folder the script's paths are
//! relative to, writes the code to a file of its own, and keeps one check
//! at a time so Stop can reach it.

use crate::AppState;
use render::fresh::{self, Checked};
use render::run::{follow, Stopper};
use std::path::Path;
use std::sync::{Arc, Mutex as StdMutex};
use tauri::State;

type CommandResult<T> = Result<T, String>;

#[derive(Default)]
pub struct FreshState {
    running: StdMutex<Option<Arc<Stopper>>>,
}

/// Runs `code` in a new R and says whether it ran to the end. `file` is
/// the script it came from, which must be one the person opened, and sets
/// the folder: its project's, or its own. Untitled code runs in a
/// temporary folder.
#[tauri::command]
pub async fn fresh_check(state: State<'_, AppState>, fresh_state: State<'_, FreshState>, file: Option<String>, code: String) -> CommandResult<Checked> {
    let r_home = state.settings.lock().unwrap().r_home.clone();
    if r_home.is_empty() {
        return Err("Choose an R first.".into());
    }
    // A folder of the check's own holds the code, and is the working
    // folder for untitled code. It is removed when the check ends.
    let stamp = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|time| time.as_nanos()).unwrap_or_default();
    let scratch = std::env::temp_dir().join(format!("goodr-check-{}-{stamp}", std::process::id()));
    std::fs::create_dir_all(&scratch).map_err(|error| error.to_string())?;
    let dir = match file {
        Some(file) => {
            let path = state.allowed.lock().unwrap().check(Path::new(&file)).map_err(|error| error.to_string())?;
            crate::files::find_project(&path)
                .and_then(|project| project.parent().map(Path::to_path_buf))
                .or_else(|| path.parent().map(Path::to_path_buf))
                .unwrap_or_else(|| scratch.as_path().to_path_buf())
        }
        None => scratch.as_path().to_path_buf(),
    };
    let code_file = scratch.as_path().join("check.R");
    std::fs::write(&code_file, code).map_err(|error| error.to_string())?;
    let stopper = Arc::new(Stopper::default());
    {
        let mut running = fresh_state.running.lock().unwrap();
        if running.is_some() {
            return Err("A check is already running.".into());
        }
        *running = Some(stopper.clone());
    }
    let plan = fresh::check_plan(&render::find::rscript(Path::new(&r_home)), &code_file, &dir);
    let followed = follow(&plan, stopper, |_| {}).await;
    fresh_state.running.lock().unwrap().take();
    let _ = std::fs::remove_dir_all(&scratch);
    let followed = followed.map_err(|error| format!("R could not start: {error}"))?;
    if followed.stopped {
        return Err("The check was stopped.".into());
    }
    let lines: Vec<String> = followed.lines.into_iter().collect();
    Ok(fresh::read_result(&lines))
}

/// Stops the check under way.
#[tauri::command]
pub fn fresh_stop(fresh_state: State<'_, FreshState>) {
    if let Some(stopper) = fresh_state.running.lock().unwrap().as_ref() {
        stopper.stop();
    }
}
