# Examples

A small project to try the app with, built on real data that is not the
usual iris, mtcars, or penguins. Every file runs on a fresh install of R
with no extra packages, except the Shiny apps, which offer to install
shiny the first time.

Open a script from the sidebar and press Command Return (Control Enter on
Windows and Linux) to run a line. Results, plots, and messages appear in
the canvas beside the script. Press Command Shift Return to run the whole
file.

| File | What it shows |
| --- | --- |
| 01-first-steps.R | Running lines, vectors, and a first plot, timing sunlight across the solar system |
| 02-data-frames.R | Reading a file, cleaning real mess, groups, and the data viewer, with 5,000 meteorites |
| 03-plots.R | Several kinds of plot, a map from coordinates, and adding to a plot |
| 04-a-model.R | A linear model that finds Kepler's third law again in planets around other stars |
| 05-when-things-go-wrong.R | Errors and a warning explained in plain words, with fixes |
| 06-report.qmd | A Quarto report on lit windows and migrating birds |
| 07-notebook.Rmd | An R Markdown notebook on sixty years of space launches |
| 08-rmarkdown-basics.Rmd | R Markdown from the start: text, numbers in sentences, tables, plots |
| shiny-basic/app.R | The smallest useful Shiny app, to check everything works |
| shiny-launches/app.R | A Shiny app exploring space launches by year and by who launched them |
| shiny-mistakes/app.R | A Shiny app with four mistakes on purpose, to see them found and fixed |

These are copies. Change them as much as you like. Open Examples again
from the Help menu brings back any file you delete.

## Where the data comes from

- **data/meteorites.csv**: every meteorite seen falling to Earth, and a
  random sample of 4,000 of those found later, from the Meteoritical
  Society's Meteoritical Bulletin, as published by NASA on its open data
  portal (Meteorite Landings). United States government work, in the
  public domain.
- **data/bird_nights.csv** and **data/bird_species.csv**: birds killed by
  flying into McCormick Place, Chicago, counted each night with how many
  window bays were lit, and in total by species. Winger, B. M., Weeks,
  B. C., Farnsworth, A., Jones, A. W., Hennen, M., and Willard, D. E.
  (2019). Data from: Nocturnal flight-calling behaviour predicts <!-- standards: title of a cited work -->
  vulnerability to artificial light in migratory birds. Dryad Digital
  Repository, doi:10.5061/dryad.8rr0498. Released under CC0.
- **data/exoplanets.csv**: confirmed planets around other stars, from the
  Open Exoplanet Catalogue by Hanno Rein and contributors <!-- standards: proper name -->
  (github.com/OpenExoplanetCatalogue), under the MIT license. Copyright
  (C) 2020 Hanno Rein.
- **data/launches.csv** and **shiny-launches/launches_by_year.csv**: launch
  attempts toward orbit from 1957 to 2018, from Jonathan McDowell's JSR
  Launch Vehicle Database (planet4589.org), as prepared by *The Economist*
  for its article "The space race is dominated by new contenders" (2018).

The bird, launch, and meteorite files were taken from the copies the
TidyTuesday project keeps on GitHub, and trimmed to the columns used here.
