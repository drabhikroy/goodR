//! Commands for running Shiny apps. The work itself lives in the `render`
//! crate's `shiny` module. This file checks that the file is one the
//! person opened, finds the R they chose, and turns what the app prints
//! into "app-event" events for the interface.
//!
//! One app runs at a time, as in RStudio's viewer. Running another app, or
//! the same one again, stops the one before it. Open hands only the
//! running app's own loopback address to the browser.

use crate::AppState;
use render::run::{follow, Stopper};
use render::shiny::{self, AppFailure, AppLine};
use serde::Serialize;
use std::path::Path;
use std::sync::{Arc, Mutex as StdMutex};
use tauri::{AppHandle, Emitter, Manager, State};
use tauri_plugin_opener::OpenerExt;

/// The app that is running, so Stop and Open can reach it.
struct Running {
    id: String,
    stopper: Arc<Stopper>,
    /// Set once the app answers at its address.
    url: Option<String>,
}

#[derive(Default)]
pub struct ShinyState {
    running: StdMutex<Option<Running>>,
}

impl ShinyState {
    /// Stops the app, as when the window closes.
    pub fn shutdown(&self) {
        if let Some(running) = self.running.lock().unwrap().take() {
            running.stopper.stop();
        }
    }
}

type CommandResult<T> = Result<T, String>;

/// What the app is doing, tagged with the run it belongs to, so a late
/// line from an app that was just replaced cannot be mistaken for the new
/// one's.
#[derive(Clone, Serialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
enum AppEvent {
    /// The app answers at `url`.
    Ready { id: String, url: String },
    /// Code inside the running app failed. The app carries on.
    Problem { id: String, message: String },
    Line { id: String, text: String },
    /// The app's R has ended. No failure means the app closed itself, as
    /// with `stopApp()`.
    Ended { id: String, failure: Option<AppFailure> },
}

/// Starts the app in a file the person opened, with the R chosen in the
/// app, and returns at once. What follows arrives as "app-event" events.
#[tauri::command]
pub async fn app_start(app: AppHandle, state: State<'_, AppState>, apps: State<'_, ShinyState>, id: String, file: String) -> CommandResult<()> {
    let source = state.allowed.lock().unwrap().check(Path::new(&file)).map_err(|error| error.to_string())?;
    let r_home = state.settings.lock().unwrap().r_home.clone();
    let ended = |failure: AppFailure| {
        let _ = app.emit("app-event", AppEvent::Ended { id: id.clone(), failure: Some(failure) });
        Ok(())
    };
    if r_home.is_empty() {
        return ended(AppFailure::NoR);
    }
    let port = shiny::free_port().map_err(|error| format!("No port was free for the app: {error}"))?;
    let plan = match shiny::plan(&source, &render::find::rscript(Path::new(&r_home)), port) {
        Ok(plan) => plan,
        Err(failure) => return ended(failure),
    };
    let stopper = Arc::new(Stopper::default());
    // The app before this one, if any, is stopped first. Its own task sends
    // its ending under its own id, which the interface no longer follows.
    if let Some(previous) = apps.running.lock().unwrap().replace(Running { id: id.clone(), stopper: stopper.clone(), url: None }) {
        previous.stopper.stop();
    }
    tauri::async_runtime::spawn(watch(app.clone(), id, plan, stopper));
    Ok(())
}

/// Follows the app's R from start to end, sending each line on.
async fn watch(app: AppHandle, id: String, plan: render::Plan, stopper: Arc<Stopper>) {
    let emitter = app.clone();
    let tag = id.clone();
    let followed = follow(&plan, stopper, move |text| {
        let event = match shiny::classify(text) {
            AppLine::Listening(url) => {
                // Readiness is checked away from the line reader, so lines
                // keep flowing while the app finishes starting.
                let (app, id) = (emitter.clone(), tag.clone());
                tauri::async_runtime::spawn(async move {
                    if shiny::wait_until_answering(&url).await {
                        ready(&app, &id, url);
                    }
                });
                AppEvent::Line { id: tag.clone(), text: text.to_string() }
            }
            AppLine::Problem(message) => AppEvent::Problem { id: tag.clone(), message },
            AppLine::Text => AppEvent::Line { id: tag.clone(), text: text.to_string() },
        };
        let _ = emitter.emit("app-event", event);
    })
    .await;
    let failure = match followed {
        Err(error) => Some(AppFailure::Ended { message: format!("R could not start: {error}") }),
        Ok(followed) if followed.stopped => Some(AppFailure::Stopped),
        Ok(followed) if followed.status.success() => None,
        Ok(followed) => Some(shiny::diagnose(&Vec::from(followed.lines))),
    };
    let apps = app.state::<ShinyState>();
    let mut running = apps.running.lock().unwrap();
    if running.as_ref().is_some_and(|running| running.id == id) {
        running.take();
    }
    drop(running);
    let _ = app.emit("app-event", AppEvent::Ended { id, failure });
}

/// Records the address of the app with `id`, if it is still the one
/// running, and tells the interface.
fn ready(app: &AppHandle, id: &str, url: String) {
    let apps = app.state::<ShinyState>();
    let mut running = apps.running.lock().unwrap();
    let Some(current) = running.as_mut().filter(|running| running.id == id) else { return };
    current.url = Some(url.clone());
    drop(running);
    let _ = app.emit("app-event", AppEvent::Ready { id: id.to_string(), url });
}

/// Stops the running app and every R it started. Doing nothing when none
/// is running keeps a late press harmless.
#[tauri::command]
pub fn app_stop(apps: State<'_, ShinyState>) {
    if let Some(running) = apps.running.lock().unwrap().as_ref() {
        running.stopper.stop();
    }
}

/// Opens the running app in the system's browser. The address comes from
/// the app's own R, never from the interface, so this cannot open anything
/// else.
#[tauri::command]
pub fn app_open(app: AppHandle, apps: State<'_, ShinyState>) -> CommandResult<()> {
    let url = apps.running.lock().unwrap().as_ref().and_then(|running| running.url.clone()).ok_or("No app is running.")?;
    app.opener().open_url(url, None::<&str>).map_err(|error| error.to_string())
}

/// Ends the app when the window closes, so no R is left running.
pub fn shutdown(app: &AppHandle) {
    app.state::<ShinyState>().shutdown();
}
