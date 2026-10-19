//! The example project that ships inside the app. Its files are compiled
//! in, so they are always there, and copied into a folder the person can
//! see and change: R Examples, in their Documents folder. Opening the
//! examples again restores any file that was deleted and leaves every
//! file that is there alone, so changes are never overwritten.

use anyhow::{anyhow, Result};
use std::path::{Path, PathBuf};

/// Each file as its path inside the project and its contents.
const FILES: &[(&str, &str)] = &[
    ("README.md", include_str!("../../examples/README.md")),
    ("01-first-steps.R", include_str!("../../examples/01-first-steps.R")),
    ("02-data-frames.R", include_str!("../../examples/02-data-frames.R")),
    ("03-plots.R", include_str!("../../examples/03-plots.R")),
    ("04-a-model.R", include_str!("../../examples/04-a-model.R")),
    ("05-when-things-go-wrong.R", include_str!("../../examples/05-when-things-go-wrong.R")),
    ("06-report.qmd", include_str!("../../examples/06-report.qmd")),
    ("07-notebook.Rmd", include_str!("../../examples/07-notebook.Rmd")),
    ("08-rmarkdown-basics.Rmd", include_str!("../../examples/08-rmarkdown-basics.Rmd")),
    ("app/app.R", include_str!("../../examples/app/app.R")),
    ("shiny-basic/app.R", include_str!("../../examples/shiny-basic/app.R")),
    ("shiny-mistakes/app.R", include_str!("../../examples/shiny-mistakes/app.R")),
    ("data/garden.csv", include_str!("../../examples/data/garden.csv")),
];

/// The project file's name, which is also the project's name in the app.
const PROJECT_FILE: &str = "R Examples.Rproj";

const RPROJ: &str = "Version: 1.0\n\nRestoreWorkspace: No\nSaveWorkspace: No\nAlwaysSaveHistory: Default\n\nEnableCodeIndexing: Yes\nUseSpacesForTab: Yes\nNumSpacesForTab: 2\nEncoding: UTF-8\n";

/// Copies the examples into `folder`, adding only the files that are not
/// there yet, and returns the project file.
pub fn install(folder: &Path) -> Result<PathBuf> {
    std::fs::create_dir_all(folder)?;
    for (relative, contents) in FILES {
        let path = folder.join(relative);
        if path.exists() {
            continue;
        }
        if let Some(parent) = path.parent() {
            std::fs::create_dir_all(parent)?;
        }
        std::fs::write(&path, contents)?;
    }
    let project = folder.join(PROJECT_FILE);
    if !project.exists() {
        std::fs::write(&project, RPROJ)?;
    }
    Ok(project)
}

/// Where the examples go: R Examples in the Documents folder, or in the
/// home folder on a system without one.
pub fn default_folder() -> Result<PathBuf> {
    let base = dirs::document_dir().or_else(dirs::home_dir).ok_or_else(|| anyhow!("There is no Documents or home folder to put the examples in."))?;
    Ok(base.join("R Examples"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn installs_every_file_and_keeps_changes() {
        let dir = std::env::temp_dir().join(format!("goodr-examples-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        let project = install(&dir).unwrap();
        assert!(project.ends_with(PROJECT_FILE));
        for (relative, _) in FILES {
            assert!(dir.join(relative).exists(), "{relative} was not copied");
        }
        // A changed file stays changed, and a deleted one comes back.
        std::fs::write(dir.join("01-first-steps.R"), "x <- 1\n").unwrap();
        std::fs::remove_file(dir.join("03-plots.R")).unwrap();
        install(&dir).unwrap();
        assert_eq!(std::fs::read_to_string(dir.join("01-first-steps.R")).unwrap(), "x <- 1\n");
        assert!(dir.join("03-plots.R").exists());
        std::fs::remove_dir_all(&dir).unwrap();
    }
}
