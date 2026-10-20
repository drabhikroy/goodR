# R: What Is It Good For?

[![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue)](LICENSE.md)
[![Platform](https://img.shields.io/badge/platform-macOS-lightgray)](#requirements)
![Apple Silicon](https://img.shields.io/badge/Apple%20Silicon-arm64-black?logo=apple&logoColor=white)
![Intel](https://img.shields.io/badge/Intel-x86__64-black?logo=apple&logoColor=white)
[![Release](https://img.shields.io/github/v/release/drabhikroy/goodR)](https://github.com/drabhikroy/goodR/releases)

R: What Is It Good For? is a desktop workspace for R. It has two surfaces,
your script and a canvas beside it where everything R makes lands, each
result linked to the line that made it. It explains errors in plain words,
marks the exact spot that went wrong, and keeps the window quiet until you
ask for more. It is
written for people who are new to R as much as for people who use it every
day, and it is built for the Mac first, with Windows and Linux to follow.

Absolutely everything, as the opening screen says. Clean your data, run the
analysis, write the report, and build the Shiny app in one place.

![The opening screen in dark mode. The app icon, a white R and two orange
dots on a dark blue tile, sits above the name and the tagline. Below are a
line confirming that R is ready. The choices sit in two groups: Start
something new, with a script, a Quarto or R Markdown report, a Shiny app,
and a project, and Open, with a script or a project, each with a line
saying what it makes. On the right, a card offers the example
project and the tour, above recent projects and recent scripts grouped by
day. Help and Settings sit at the top right](docs/images/opening-dark.png)

## What it does

- **A stage for every output.** There is no console drawer and no column
  of tabs. The canvas beside the script shows one output at a time on a
  stage, as large as the space allows: a plot scaled to fill it, a data
  frame shown by its name as a table you can sort, and printed text in a
  block that is easy to read. A new output takes the stage as it arrives,
  and putting the cursor on a line brings back what that line made, so
  the stage follows your reading of the script. It names the line, and
  pointing at it lights the line up
- **Earlier results, and pins to compare.** Under the stage, a strip
  holds every output of the session as a small card, under the name of
  the section of the script it came from, one press or arrow key each.
  Drag its top edge to make it taller and the cards wrap into more rows.
  A menu at its top right saves them as a report, clears them, or hides
  the strip. Pressing one puts the script's cursor on the line that
  made it, and clicking a line brings its output to the stage, with a bar
  down the line's edge while it is there. Past a handful of outputs,
  filters narrow the strip to plots, printed results, or problems.
  Pin an output to keep it on
  the stage above the current one, to compare two plots, or a plot and
  the table behind it. Full size shows a plot over the window, and Export
  sits on the plot itself. Statements that print nothing, such as an
  assignment, get a small check in the gutter instead. A line that adds
  to a plot, such as `abline()` or `legend()`, redraws that plot in place
- **Type R under the script.** The R prompt is a box under the script,
  on the same side, where the eye already is while writing R. What it
  runs takes the stage and joins the timeline, beside results from the
  script.
  It colors R as the script does, completes names with Tab, continues
  unfinished statements, walks back through what you typed with Up, and
  answers `readline()` prompts
- **Objects as cards, everything else as sheets.** The objects in R sit
  as small cards along the canvas's top; a data frame opens in the data viewer,
  and anything else says what it is. R help, Packages, History, the
  assistant, and a rendered report or a running app slide over the canvas
  as sheets from the buttons beside the cards, and close back to it.
  Running code brings the stage back from under a sheet, so results are
  always seen
- **Run what you mean.** Run is a split button. It runs a line in a
  script and a chunk in a document, and its arrow lists every way to run,
  a line or selection, the chunk or section the cursor is in, the whole
  file, or up to the cursor, each with its shortcut. The same menu sets
  what the button runs for that one file, so a script you always run top
  to bottom can have a Run file button of its own. In a script, a section
  is the code under a comment such as `# Clean ----`
- **Write R Markdown and Quarto.** New document starts a Quarto or R
  Markdown file with a title, author, and format, and two example chunks,
  so it renders on the first press. Prose is highlighted as Markdown and
  code as R. Each chunk sits on a tinted band with a Run chunk button on
  its header, Insert chunk adds one, and running a line, a chunk, or the
  whole document sends only the R code, never the header or the prose
- **Or results under each line.** Under each line, in the Results menu,
  puts each result in a tinted well right below the code that made it,
  with plots as small copies, and the stage still shows each one at full
  size. There, a selection
  across several lines and results copies the code and each result in
  order, as it would read in a console. Plain text in Settings drops the
  tint for a more traditional page
- **Actions beside the document.** The title bar holds Home, the project
  or script on show with a menu to switch, the open tabs, and at the
  right, a search for commands and R help. A dot beside the project's
  name shows while R is busy or has stopped. A bar across the
  top of the document holds
  what acts on it: where it is, the section the cursor is in, where
  results go, Render for reports, Run app for Shiny apps, and Run. Every
  edge can be dragged, and RStudio's shortcuts work, from Control and a
  number to move between views to Shift Command M for a pipe
- **Home, without closing anything.** The Home icon at the left of the
  title bar shows the opening screen over your work, the way a browser's
  home button would: nothing closes, R keeps running, and every open
  script stays open behind it. Continue working, its own shortcut, or
  Escape bring the workspace back exactly as it was, and starting or
  opening anything from the opening screen does the same
- **Text you can read, set your way.** The interface text is larger by
  default and scales from 90 to 150 percent. Code has its own settings:
  fourteen free typefaces, each shown in a live sample, a size from 11 to
  24 points, three line spacings, and joined symbols for typefaces that
  have them. Script italics sets comments in Victor Mono's flowing italic
  beside any of them, the look Fira Code iScript is known for.
  Line numbers, the current line band, wrapping, closing brackets,
  brackets colored by depth, and indent width are each one switch. Light,
  Dark, and Paper, a warm page for long reading, each pass the same
  contrast checks
- **Completion and help from R.** Names, a function's arguments, and a data
  frame's columns complete in the script and at the prompt, from the
  engine R ships for its own console. Typing ?mean, searching in the title
  bar, or pressing F1 shows R's own help page, with links between pages
- **Import data with the code in view.** Choose a CSV, Excel, SPSS, Stata,
  SAS, R, Parquet, Feather, or JSON file, see its first rows as R reads
  them, adjust how it is read, and see the exact code before it runs. The
  separator and decimal mark of a text file are guessed for you, and the
  code can go straight into your script
- **Help that answers what you are wondering.** Help, in the Help menu,
  opens over your work without closing anything. Topics
  are listed down the left, grouped by what you are trying to do, with a
  search box above them, and the one you pick fills the right. It opens
  on Start here: the tour, the examples, common questions, and a small
  map of the window where pressing any part points it out in the app.
  Show me, on each topic, takes you straight to the part of the app it
  names and marks it with rings that widen out from it. The tour, which opens by itself
  the first time, walks through the workspace in nine steps, each with a
  small animated picture, and its own Show me points at each part in
  place
- **Examples to try, with real data.** Open the examples, on the opening
  screen or in the Help menu, copies a small project into R Examples in
  your Documents folder and opens it. Instead of the iris and mtcars
  everyone has seen, the examples use real data with a story in it:
  meteorites seen falling and found on the Antarctic ice (NASA), the 894
  stars bright enough to see from a town, with their true colors (HYG
  Database), planets around
  other stars from which a model finds Kepler's third law again (Open
  Exoplanet Catalogue), and sixty years of space launches (Jonathan <!-- standards: proper name -->
  McDowell). There are first steps, data frames, plots, a model, errors
  made on purpose, a Quarto field guide to the night sky, two R Markdown
  files, and four Shiny apps, one with mistakes for the checker to find.
  They run on a fresh R with no extra packages. Opening them again brings
  back any file you deleted, updates the files you have not changed to
  the newest version, and keeps every change you made. Where each dataset comes from, and
  its license, is in the project's README
- **Reports rendered beside the code.** A Quarto (.qmd) or R Markdown
  (.Rmd) file gets a Render button. The report renders in its own fresh R,
  so it shows exactly what its code makes from a clean start, and the
  prompt stays free. Progress shows chunk by chunk, and the finished HTML
  or PDF appears on the canvas beside the code, ready to read while
  you edit. Render as HTML, Word, or PDF from the arrow beside the button.
  A PDF is made with the LaTeX already on your computer when there is one,
  such as MacTeX or TinyTeX, and otherwise with Typst, which comes with
  Quarto and needs nothing more. When a document needs LaTeX and you have
  none, one press installs TinyTeX, a small LaTeX the app keeps in its own
  folder, and the report renders again once it is ready. Settings, under
  Reports, chooses between them. When a chunk fails, the report says why in the same plain words
  as everywhere else and underlines the failing line in your script. Once
  rendered, a report renders again each time you save it, and the preview
  opens at the section you are working on
- **Shiny apps beside the code.** A Shiny app, whether app.R, ui.R and
  server.R, or any script that ends with `shinyApp()`, gets a Run app
  button. The app runs in its own R, so the prompt stays free while it is
  open, and appears on the canvas beside the code. Save any file of the
  app and it reloads there by itself. An app that will not start is
  explained in the same plain words as any error, with the failing line
  marked in your script. An error inside a running app, such as a plot
  that fails, is explained above the app without stopping it, at the
  line where it really happened, read from Shiny's stack trace: the line,
  the function it was in, the render call that led there, and the output
  being made, with Go to line and a fix for a misspelled name. Open in
  browser gives the app a full window
- **Shiny mistakes found before they run.** As you write an app, its
  code is read for the mistakes Shiny never points at: an output or
  input id spelled differently in the UI and the server, a reactive used
  as `data` instead of `data()`, an input read outside a render function
  or reactive, a render function that does not suit its output, and an
  id used twice. Each is underlined at its line and listed above the
  script with Go to line and a one press fix where the fix is clear. An
  app split into ui.R and server.R is read as one. The App sheet maps how
  the app connects, inputs to reactives to outputs, so an output that
  reads nothing, often a mistake, stands out
- **Share an app as a web page.** Share as a web page, from the arrow
  beside Run app, makes a folder holding a page that runs the app in any
  browser, R included, so whoever opens it needs nothing installed. It is
  made with shinylive. Before anything is made, the dialog lists every
  file the page will hold and points out data among them, since anyone
  with the address can download what is in it. Preview the page in the
  App sheet as others will see it, then put the folder on any web host,
  such as GitHub Pages or Netlify. Nothing is uploaded by the app
- **Results as you type.** An optional mode that reruns the statement you
  are editing after a short pause. Anything that writes files, installs
  packages, or changes the session is left alone until you run it yourself
- **Plain language errors, at the exact spot.** When a statement fails, the
  result says what happened in a headline, explains why in everyday words,
  and gives one thing to try. It shows the failing line with the part that
  went wrong marked by carets, underlines the same part in your script, and
  Go to the Spot selects it. A misspelled name gets a one click fix with the
  name you probably meant. Errors at the prompt get the same treatment. R's own
  message is one click away
- **Ask for help online.** On a result that failed, one press writes the
  question the way Posit Community and Stack Overflow ask for it: only the
  lines that led to the error, traced through the script, the error, and
  the R and package versions. Data read from a file is replaced by a small
  sample written with dput(), so anyone can run it. Review and edit it,
  untick the sample if the data is private, then copy it. Nothing is sent
- **Warnings in plain words too.** A warning, such as values that would not
  turn into numbers or rows a plot left out, is explained the same way,
  with a round mark instead of an error's triangle. A package that fails to
  install says which software it needs on your computer, with the command
  that installs it ready to copy
- **Undo the last run.** Option Command Z, or Undo run above a result, puts
  your objects back as they were before you pressed Run, and says what it
  put back. One press of Run is one run, so a whole Run file undoes at once
- **Progress, and why a run was slow.** A run longer than a second shows a
  slim bar over the results with the line, the time so far, and Stop. A
  run of two seconds or more can show where its time went, function by
  function, from R's own sampling while it ran
- **Nothing lost.** Unsaved changes are kept as you type and come back after
  a crash or a quit, with a note saying so. Saving automatically is a
  choice in Settings. If R stops, one press restarts it and runs the script
  again up to where you were
- **Earlier versions of every script.** Each save keeps a version, at most
  one every five minutes, and the last hundred, in the app's own folder.
  The clock beside the file's folder lists them by when they were saved,
  each with what has changed since in a few words, such as "3 lines added
  and 1 changed". Choose one to see each change, the old lines in red and
  the lines now in green, then copy the old lines, put one part back, or
  use the whole version, as an edit that Undo takes back
- **Fix problems in a script.** In the Edit menu. It gathers code that
  packages have retired, such as size for lines in ggplot2 or gather() in
  tidyr, the deprecations R warned about when the script last ran, the
  habits the editor underlines, and failed lines with a clear fix. Each
  shows the line before and after. Untick any, and fix the rest in one
  step that one Undo takes back. Changes that need judgment are listed
  with what to use instead
- **Quick help and ready made code.** Rest the pointer on a function to see
  what it does and how it is called, or on an object to see what it holds.
  In the search, type insert for common tasks, such as reading a CSV file
  or a t-test, with the parts to fill in selected in turn by Tab
- **Focus mode.** Option Command F leaves only the script and the result on
  the stage, with Leave focus always in view
- **Statistics written up for you.** A t-test, Wilcoxon test, chi-squared
  test, correlation, ANOVA, or linear model gets the APA sentence a paper
  would use, ready to copy, with its assumptions checked in plain words
  and what to do when one fails. It is read from R's own result
- **Where did this come from?** Trace an object back through every line
  that made and changed it, and forward to every line that depends on it,
  with one button to run those lines again after a fix
- **What changed.** Run a line again and its result says what moved since
  last time: numbers, printed lines, objects, and a before and after slider
  for plots
- **Exercises for teaching.** Mark lines of a script as exercises and save
  a copy for students with those lines blank. Each attempt is checked by
  comparing what it makes with the answer, so any correct way counts, with
  a hint after the first try and the answer after two
- **Find, rename, and tidy.** Shift Command F finds text in every open
  file and every script in the project. F2 renames an object everywhere in
  the file, and only where it is that object, after showing each line it
  will change. Shift Command A tidies code with styler, the tidyverse
  style, as one edit that one Undo takes back
- **Tidy as you type.** Finishing a line with Return sets its spacing:
  around arrows and operators, after commas, none inside brackets. Only
  that line changes, text in quotes is left alone, and Undo puts it back
- **What does this code do?** Option Command E explains the code at the
  cursor step by step, in the order R runs it, with what each function is
  for, read from R's own help. No assistant is needed
- **Gentle hints.** A dotted line marks habits that work today and cause
  trouble later, such as T for TRUE, 1:length(x), or setwd() in a project.
  Rest the pointer on it for the reason and a one click change
- **Results that last.** Results come back the next time a file opens,
  marked as from last time, beside the code that made them
- **Results into a report.** Save as report, under the timeline, turns the
  results on the canvas into a Quarto document, one chunk per result
- **Check it runs from scratch.** In the Run menu. The script runs in a
  new R with nothing left over from your work, and the line that fails
  there, if any, is named with the reason it most likely fails
- **Plots that match the app.** An optional style, under Results, gives
  base R and ggplot2 plots the app's page, text, and grid colors, light or
  dark
- **Citations.** Insert citation finds a paper by its DOI or its title,
  adds it to references.bib beside the document, names that file in the
  header, and puts the citation at the cursor
- **A guided first project.** Five steps on your own data, from reading a
  file to a written report. Each step ticks itself off when you do it, by
  any means
- **Compact and comfortable.** A compact layout for small screens that
  keeps every target easy to hit, and documents that wrap at a
  comfortable line length
- **An optional assistant on your own computer.** Set it up in three
  steps: use the Ollama already on your Mac or a private copy kept inside
  the app, let the app check your Mac's memory and disk if you wish, and
  choose a model from a short list that says what each is good and weaker
  at. Only code models are listed, since they write R that runs. It
  explains errors and code in plain words, adds comments, suggests a
  clearer version, and writes R from a description. Write a comment that
  says what you want and press Option Command G, and a draft appears under
  it, using your objects and columns, to insert, try again, or discard. Its code goes into your
  script only when you press Insert or Replace, after R's parser has
  checked that it can read it. Nothing leaves your computer
- **An R for each project, found for you.** Every project has its own R,
  and so does every script that belongs to no project. Open a script from
  anywhere, Finder, the Open dialog, or the recent list, and the app looks
  for a `.Rproj` in the folders above it. If it finds one, the script runs
  in that project's R, beside the project's other scripts. If not, it gets
  an R of its own, started in its folder, so `"data.csv"` means the file
  beside it. Several projects can be open at once, and the canvas,
  objects, plots, history, and project sidebar follow the tab in front, so
  nobody has to keep track of which session a file landed in. The name of
  the project or script on show sits at the top left, with a count when
  several are open, and its menu switches between them and opens recent
  projects
- **Projects.** Start a project from a template, an analysis, a Quarto
  report, or a Shiny app, or turn a folder you already have into one. Git
  history and renv package records are a checkbox each. Projects use the
  standard `.Rproj` file, so they also open in RStudio. A sidebar lists the
  project's scripts and its data files
- **Data you can see.** Press a data frame's card and it opens
  in a tab. Every column header shows its type, a small chart of its
  values, its range or most common value, and how many values are missing.
  Choose a column for its details, sort by it, or plot it in one click.
  Keep only some rows, rename a column, or remove it, and the line of R
  that does it goes into your script and runs. Rows load a hundred at a
  time, so large data stays quick
- **Packages and history.** The Packages sheet lists what is installed and
  attaches a package with a checkbox. Check for updates opens the Updates
  page, which lists the packages with newer versions on CRAN, and Update
  all updates them. While
  packages install or update, the result lists each by name with a
  progress bar and says which did not install, with R's own log one press
  away or, by a setting, always on show. The History sheet lists what was
  typed at the prompt and sends any of it back to the prompt or into the
  script
- **Plots exported properly.** Export a plot for a slide, a document, or a
  journal's one or two column width, as PNG, PDF, or SVG. R draws the plot
  again at that size, so text stays in proportion and a PDF stays sharp at
  any zoom
- **R ready when you are.** R starts with the app, before anything is
  opened, and if the window reloads, the app reconnects to the R already
  running, so your objects and unsaved edits are kept
- **Plots and objects at a glance.** Plots are rendered at the canvas's
  width, so text in them is readable without zooming. Each object's card
  describes it in words, such as "data frame, 344 rows, 8 columns" or
  "linear model, R squared 0.76"
- **Packages found as you type.** The app reads `library()`, `require()`,
  and `pkg::` calls, checks which packages are missing, and offers to
  install them. You can have it ask every time or install automatically
- **Menus that grow with you.** Essentials shows what a new R user needs.
  Everything adds six commands to the menus and the search: Run to Here,
  Restart R and Run File, rendering straight to HTML, Word, or PDF, and
  opening a Shiny app in the browser. It changes nothing else. A command
  palette finds any command by name
- **Reset.** Each Settings pane can be put back to how it started, or all
  settings at once. Both ask first and leave your files alone
- **A layout you choose, and one press back.** Layout, in Settings, draws
  the window small. Press a part, the project sidebar, the R prompt, the
  canvas, or the earlier results, to hide or show it; the View menu has
  the same switches. Go back to the standard layout shows every part at
  its first size in one press
- **Updates in one place.** The Updates page in Settings, or Check for
  Updates in the app menu, lists this app, R, packages, Ollama, and the
  assistant's models, each with its version and the newest. It looks
  once a day by itself, or only when asked. The app downloads its own
  update, checks its signature, and installs it, then restarts when you
  say. R and Ollama open their download pages
- **Every R on the machine.** The app looks in the standard install folders
  for every R version, lists the newest first, and lets you switch

![The workspace in dark mode with the penguins project open. The title
bar holds a Home icon, the open script's tab, a search field for help and
commands, a Help button, the R session's name, penguins, in a pill, and a
button to hide the canvas. The project's scripts and data are listed in
the sidebar on the left. The script sits on one raised panel under a bar
holding its folder, the section menu, Results, and a Run line split
button. On the right, the canvas shows the objects in R as small cards along its
top, beside buttons for R help, Packages, History, and the Assistant.
Below them, the stage shows the bar chart from lines 15 to 16 filling the
space, with Pin, Full size, and Export. Under the stage, the timeline
previews every output: the table from line 9, the confidence intervals
from line 13, the chart, and line 19, which did not run because the
package gt is not installed. The R prompt is a box under the script.
Lines 15 and 16 carry a bar down their left edge, marking them as the
source of what is on the stage](docs/images/workspace-dark.png)

![A Shiny app in dark mode with three likely problems found by reading
its code, listed above the script in a warning band. The first says that
output$mas on line 11 has no place in the UI, which has mass instead, with
Go to line 11 and Change to mass buttons. The second says that sizes on
line 12 is a reactive, so it is read as sizes(). In the script, mas,
sizes, and bin are underlined with dotted lines](docs/images/shiny-check-dark.png)

![The Code text section of Settings. A sample of R at the top shows the
chosen typeface, JetBrains Mono, at 17 points. Below are six typefaces,
each named in its own letters, a size slider, three line spacings, and an
option to join symbols such as the assignment arrow into single
shapes.](docs/images/settings-code.png)

![A Quarto report in dark mode. The script, report.qmd, is in the editor,
its chunk on a tinted band with a Run chunk button on its header, under a
bar with Render and Run chunk. The Report sheet on the canvas shows the
rendered page: the title, a heading, and the chunk's code with its output,
with the time the render took, Open in browser, and a button to show the
file in Finder above it. A Report button has joined the canvas's
buttons](docs/images/report-dark.png)

![Help in dark mode. On the left, a search box and the topics in groups:
Get started, Writing and running, Making things, When things go wrong,
and Reference. Start here is open on the right, with two cards, Take the
tour and Open the examples, a small map of the window whose parts can be
pressed to find them, and a few common questions](docs/images/help-dark.png)

![The tour's third step over the example project in dark mode. A card in
the middle of the window shows a small picture of bars rising on a chart,
the title Plots fill the stage, two sentences about the stage, a row of
dots for the nine steps with the third one long, and Back, Show me, and
Next buttons](docs/images/tour-dark.png)

![The Import Data dialog. A semicolon separated survey file is chosen. The
options on the left show the guessed separator, semicolon, and decimal
mark, comma. The preview on the right shows three typed columns, and below
it is the line of R that will run.](docs/images/import-data.png)

![The data viewer. Each column header shows a type badge, a small bar
chart of the column's values, its range, and its missing count. The
selected column, species, has its details beside the table: its most
common values as bars, its missing count, a Plot this column button, and
sort buttons.](docs/images/data-viewer.png)

## What it does not do

- It is not a fork of RStudio or Positron and does not read their settings
- It does not run code on a server. R runs on your computer
- It does not read data files itself. It lists them by name, and R reads
  them when you run the code that loads them
- It does not open files outside the scripts you choose and the scripts in
  the projects those scripts belong to
- It does not collect usage data, crash reports, or anything else
- It does not install R. It finds the R you have and points you to CRAN when
  there is none
- It does not change your files on its own. Saving, installing, and
  running are always your choice, unless you turn on Save files
  automatically

## Planned

These are designed and will arrive in later releases, in roughly this order.

- Publishing a shared app's web page in one step, to a host the person
  chooses
- A Git panel for history, committing, and pushing
- Background jobs, with progress, for long scripts
- Results in a separate window, for a second display
- A first run walkthrough
- Windows and Linux releases. The code already builds and runs on Linux,
  where the tests below run on every change

## Requirements

- macOS 12 Monterey or later, on Apple Silicon or Intel
- R 4.2 or later, from [CRAN](https://cran.r-project.org/) or Homebrew. R
  4.2 is the oldest version ark supports, and the app names an older R and
  declines to start it rather than failing partway through

Nothing else is needed to write and run R. The R kernel, ark, ships inside
the app.

Rendering reports needs two more things, and the app says which is missing
when you first render:

- The rmarkdown and knitr packages in your R, installed with one button
  when the app finds them missing
- [Quarto](https://quarto.org/docs/get-started/), for Quarto documents and
  for PDFs. R Markdown documents render to HTML and Word without it, as
  long as Pandoc is installed, and Quarto brings its own Pandoc

For PDFs, any one of these is enough: the LaTeX already on your computer,
such as MacTeX, TeX Live, MiKTeX, or TinyTeX; the app's own TinyTeX,
installed with one press from Settings, under Reports, or from a PDF that
needed it; or Quarto alone, whose Typst makes PDFs without LaTeX.

Running Shiny apps needs the shiny package in your R. The App sheet offers
to install it the first time an app runs without it. Sharing an app as a
web page needs the shinylive package, which the Share dialog offers to
install, and the internet the first time, when shinylive downloads its own
web files.

## Install

The first public release is being prepared. Until it is published, run the
app from source as described under [Running from source](#running-from-source).

Once it is published:

1. Download [Good-For.dmg](https://github.com/drabhikroy/goodR/releases/latest/download/Good-For.dmg).
   One universal disk image runs on both Apple Silicon and Intel Macs.
2. Open the downloaded `.dmg`.
3. Drag Good For to the **Applications** folder.
4. Open Good For from **Applications**.

Each release lists a SHA256 checksum beside the disk image. To compare it
with your download:

```bash
shasum -a 256 ~/Downloads/Good-For.dmg
```

## Using R: What Is It Good For?

R starts with the app. The opening screen offers a new project first, then
opening a project, starting a script, or opening one, beside the projects
and scripts you used recently. You can also open scripts by dropping them
on the window or by choosing Open With in Finder, where the app is listed
for R, R Markdown, and Quarto files without taking over as their default.

| To | Press |
| --- | --- |
| Start a new project | ⇧⌘N |
| Open a project | ⇧⌘O |
| Open a script | ⌘O |
| Start a new script | ⌘N |
| Save, or Save As | ⌘S, ⇧⌘S |
| Run the line or selection | ⌘↩ |
| Run the chunk, or a script's section | ⌥⌘C |
| Run the whole file | ⇧⌘↩ |
| Start a new Quarto or R Markdown document | ⌥⌘N |
| Insert a chunk | ⌥⌘I |
| Render the report | ⇧⌘K |
| Run a Shiny app | Run app in the title bar, or Run, Run Shiny App |
| Stop | ⌘. |
| Restart R | ⇧⌘0 |
| Export the plot on show | ⇧⌘E |
| Explain the code at the cursor with the assistant | ⌥⌘E |
| Show the assistant | ⌃9 |
| Insert a pipe, an assignment, or a section | ⇧⌘M, ⌥−, ⇧⌘R |
| R help for the name at the cursor | F1 |
| Show R help, history, or packages over the canvas | ⌃3, ⌃4, ⌃7 |
| Move to the canvas, or to the objects in R | ⌃6, ⌃8 |
| Search for any command, or look a function up in R help | ⌘K |
| Help for this app | ⇧⌘/ |
| Show results in the canvas, or under each line | ⌥⌘1, ⌥⌘2 |
| Update results as you type, on or off | ⌥⌘L |
| Show or hide the project sidebar | ⌃⌘S |
| Show or hide the canvas | ⌥⌘0 |
| Show past commands | ⇧⌘Y |
| Show the start screen, without closing anything | ⇧⌘H |
| Move to the editor or the R prompt | ⌃1, ⌃2 |

On Windows and Linux, Ctrl takes the place of ⌘ and Alt the place of ⌥, and
the app shows them that way. The sidebar shortcut there is Ctrl B.

A project's R works in the project folder. Opening a project leaves your
other work open in its own sessions. Closing a project ends its R, and
closing a script that is on its own ends that script's R. A new untitled
script runs in the session of the tab in front, or, with nothing open, in
an R kept for untitled work. Drag the left edge of the canvas, or focus it
and press the left and right arrow keys, to change its width.

Restart R, in the Run menu, restarts the R of the script in front only.
The menu at the top left switches between open projects and scripts.
Choose R Version, in Settings under R and packages or the Run menu,
restarts every session with the new R. Settings is grouped into
Appearance, Layout, Code text, Editor, Results, Reports, Accessibility,
R and packages, Updates, and Menus. Every change
applies at once, so there is nothing to save. Typing three characters of a name, or pressing
Tab, shows completions from R; Tab or Return takes the highlighted one.

## Your data

The app reads and writes only scripts: R, R Markdown, and Quarto files. A
script becomes available to it when you choose it in the Open or Save
dialog, drop it on the window, open it from Finder, or reopen it from the
recent list. Opening a project, or a script inside one, adds the scripts
inside that project's folder, and nothing else. To find a script's
project, the app lists the folders above the script, up to but not
including your home folder, looking only at file names for a `.Rproj`
file. It reads no file contents on the way. Data files, whether listed in a project or
chosen in Import Data, are never opened by the app. R reads them: for the
preview, and when the import code runs. Help pages are R's own, rebuilt
from an allowlist of plain tags so they cannot run code or reach the
network.

The list of what may be opened is kept by the app's own code, which the
interface cannot add to, so a file you never chose stays out of reach.
Dialogs for opening, saving, and choosing a project folder run in that same
code rather than in the interface.

Settings, the recent scripts and projects, and what to reopen at launch are
kept in one file,
`~/Library/Application Support/app.goodfor.ide/settings.json` on the Mac. A
damaged settings file is set aside under a new name rather than deleted.

Unsaved changes are copied to the app's own storage on this computer as you
type, so a crash never loses them, and each copy is removed once its file
is saved or closed. For Undo, R keeps references to your objects as they
were before the last run, in memory only, until the next run. Timing a
run writes R's samples to a temporary file that R removes when it quits.

The data viewer asks R for one page of rows at a time and keeps nothing
after the tab closes. Exporting a plot runs the code that drew it in a
scratch environment, so nothing it assigns reaches your workspace, and puts
the random number state back afterward.

R itself can read and write anywhere your user account can, exactly as it
does in a terminal or in any other R environment. The app does not limit
what your code does.

## The assistant

The assistant is optional and stays off until you set it up from its
button on the canvas, beside R help, Packages, and History. It runs through
[Ollama](https://ollama.com), a free program that runs language models on
your computer.

1. **Ollama.** Use the Ollama already on your Mac, or install a private
   copy inside the app. The private copy is Ollama 0.40.3, a 167 MB
   download checked against Ollama's published SHA-256 before it is
   unpacked. It lives in
   `~/Library/Application Support/app.goodfor.ide/assistant`, runs only
   while the app is open, on a port of its own, and is removed with its
   models from the same screen.
2. **This Mac.** If you agree, the app reads your Mac's memory, free disk
   space, and chip, to mark which models fit. You can skip this step.
   Nothing is saved or sent.
3. **Models.** A short list of free code models, Qwen2.5 Coder in three
   sizes and Qwen3 Coder, each with what it is good and weaker at for help
   with R, how much it downloads, and whether it fits your Mac. The
   suggestion is the largest that fits well.
   Models you already downloaded with Ollama are found and can be used.
   Add, remove, and switch models at any time.

![The assistant's third setup step, Models. Four model cards are listed,
each with its size, a note on how well it fits this Mac, and what it is
good and weaker at. One is marked Suggested for this Mac, and the largest
is marked too large for this Mac's memory.](docs/images/assistant-setup.png)

![The workspace with the Assistant sheet open over the canvas, after Ask
the assistant on a line that failed because the package gt is not
installed. The assistant's answer explains the problem in two sentences
and suggests install.packages("gt"), with a note that R can read the code,
and buttons to put it at the R prompt, insert it at the cursor, or copy
it](docs/images/assistant-dark.png)

What the assistant sees: the code you ask about, R's error message, the R
version, and the names of the objects in your session, with column names
for tables. It never sees the values in your data. What it writes is a
suggestion. Code goes into your script only when you press Insert or
Replace, R's parser checks it first without running it, and Undo takes it
back out. Replace appears only when the suggestion is a reworked version of
the code you asked about, never for a different step that would wipe it
out. A suggestion that only installs packages offers Put in the Console
instead, which places it at the R prompt, since an install is done once
and does not belong in the script.

## Accessibility

- Five color vision palettes, standard, deuteranopia, protanopia,
  tritanopia, and monochrome, each in Light, Dark, and Paper. An automated
  audit runs over 2,000 checks of WCAG 2.2 AA contrast, and confirms that
  states such as warning and error stay distinguishable under simulated
  color vision deficiency. A palette recolors the whole window, buttons,
  links, focus rings, and selection, along with status, code, and plots
- Meaning never depends on color alone. Each state also carries its own
  icon shape and words, such as a triangle and "did not run"
- Appearance follows the system or can be set to light or dark
- Text size from 90 to 150 percent, scaling the whole interface, controls
  included, with code sized on its own from 11 to 24 points
- Every pointer target is at least 44 pixels tall, checked by a test on
  each screen
- Animation stops when the system asks for reduced motion, or when you turn
  on Reduce motion in Settings
- Visible focus on every control, focus kept inside open dialogs and
  returned when they close, menus that move with the arrow keys and close
  with Escape, and full keyboard use through shortcuts and the command
  palette
- Controls are labeled in words rather than icons alone, and every menu
  item shows its keyboard shortcut
- Run results and status changes are announced through live regions
  without moving focus, including what went wrong when a line fails. A
  streaming assistant answer is announced once, when it is finished, rather
  than word by word. Controls carry names and roles for screen readers,
  and every screen passes automated WCAG 2.2 A and AA checks with axe in
  every appearance

Automated checks catch a great deal but not everything. Reports from people
using VoiceOver or other assistive technology are especially welcome.

## How it works

The app is built with [Tauri](https://tauri.app/). A small Rust core owns the
window, the files, and R. The interface is React and TypeScript shown by
the system's own web view, WebKit on the Mac, so the app stays small and
starts quickly. The editor is CodeMirror 6.

The Open and Save dialogs run in the Rust core rather than the interface,
so the paths they return are known to come from you. The core keeps the set
of files you chose, plus the open project's folder for scripts only, and
checks every read and write against it. A new project can only be created
in the folder you just chose in its dialog.

R runs in [ark](https://github.com/posit-dev/ark), the R kernel Posit wrote
for Positron, as a separate process. The Rust core speaks the Jupyter
protocol to it over ZeroMQ on loopback ports, with every message signed by a
key generated for that session. Each run carries an id chosen by the
interface before it is sent, so output can never arrive for a run the
interface does not yet know about. Runs are queued and go one at a time, so
output arrives in order and Run File stops at the first error, as sourcing
a script does.

A few helper functions written in base R are attached to the session as
`tools:goodfor`, the way RStudio attaches `tools:rstudio`. They describe
objects, size plots to the canvas, set the plot palette, check for missing
packages, page through data frames for the viewer, and export plots. They never appear among your objects or mask a name you define.

Plots are rendered by R at the width of the canvas they appear in,
at the display's pixel density, so they arrive sharp instead of being
scaled. ark sends a line that adds to a plot, such as `abline()`, as an
update to the plot already on screen, and the app redraws that plot in
place.

When a line will not parse, ark's message does not say where. The app asks
R's parser, through a helper that parses the code without running it,
which names the line and column, so the spot can be marked.

Reports render in `crates/render`. A Quarto document runs `quarto render`
and an R Markdown document runs `rmarkdown::render()` in a new Rscript,
both with the R chosen in the app, in the report's own folder. The program
starts in a process group of its own, so Stop ends it along with every R
it started. knitr's progress lines drive the progress bar, and when a chunk
fails, knitr's "Quitting from lines" note names the chunk, so the
interface can find the exact line within it. The preview loads the report
through Tauri's asset protocol, which is opened only for the folder of a
report the app has just rendered, inside a sandboxed frame.

Sharing an app runs `shinylive::export()` in a new Rscript, into a new
folder named after the app inside the folder chosen in the system dialog,
so it never writes into a folder that already holds something. A single
file app is copied alone into a folder of its own first, so nothing beside
it is bundled. The preview serves that folder from the Rust core on a
loopback port, with `.wasm` files served as WebAssembly, since browsers run
the page only from a web address. Only folders an export made in this
session can be served or shown in Finder.

Shiny apps run in the same crate, from its `shiny` module, which follows
the app's R the way a render is followed and stops it the same way. The
app runs `shiny::runApp()` in a new Rscript in the app's own folder, on a
loopback port the system picks as free, with Shiny's own reloading turned
on, so saving a file of the app reloads it. Shiny names its address a
moment before it answers there, so the pane waits until the port accepts
a connection before showing the app. Errors inside the running app reach
the pane as Shiny prints them, as warnings that leave the app running,
and a syntax error that stops it names the file, line, and column.

The assistant lives in its own crate, `crates/assistant`. It finds Ollama,
downloads and checks the private copy with the macOS tools `curl` and
`tar`, lists and downloads models, and streams answers over Ollama's local
HTTP interface on the loopback address, bypassing any proxy so requests
cannot leave the machine.

## For developers

### Project layout

```text
crates/rsession/     Talks to R. Finds installations, starts ark, speaks
                     the Jupyter protocol. No interface code, so its
                     tests run against a real R without a window.
  tests/integration/ Tests against real R through the pinned ark.
crates/assistant/    The optional assistant: finding or installing
                     Ollama, the model list and fit check, reading the
                     Mac's specs, and the prompts for each kind of help.
crates/render/       Rendering reports: finding Quarto, choosing the
                     program for each format, following its progress,
                     stopping it, and reading why it failed. Running
                     Shiny apps the same way.
  tests/             Renders real reports with Quarto and R, and runs
                     real Shiny apps.
src-tauri/           The desktop app. Commands, menus, settings, project
                     templates, and file access limited to the scripts
                     you open.
src/                 The interface.
  components/        React components, one file per area of the window.
  lib/               The controller, editor setup, statement splitter,
                     package detection, and error explanations.
  theme/             Color tokens for every palette and appearance.
tests/unit/          Unit tests for the interface logic.
tests/ui/            Interface and accessibility tests in a browser.
scripts/             Downloading ark, the standards gate, and the color
                     audit.
design/icon/         The icon source and the script that builds every
                     size from it.
docs/               The design rationale, with its sources.
  images/           Screenshots and icon variants for this README.
```

### Dependencies

Tauri provides the desktop shell, and React and CodeMirror the interface.
DM Sans and DM Mono are bundled from Fontsource, so nothing is fetched from
the network at run time. The Rust side uses the pure Rust `zeromq` crate, so
building needs no system ZeroMQ library.

ark is not committed to the repository. `scripts/fetch-ark.mjs` downloads
the pinned release from Posit and checks its SHA256 against values recorded
in the script before anything uses it.

### Running from source

You need Node.js 22, Rust 1.90 or later, and R 4.2 or later.

```bash
npm install
node scripts/fetch-ark.mjs
npm start
```

`npm start` builds the Rust core once and opens the app. Changes to the
interface appear live. Changes to the Rust code need the app quit and
`npm start` run again; `npm run tauri dev` rebuilds them automatically
instead.

Keep the project out of folders that a sync service manages, such as
Documents or Desktop when iCloud Drive syncs them. A sync service touches
every file it uploads, and file watchers see each touch as an edit. The
interface ignores touches that leave a file unchanged, and `npm start`
does not watch the Rust code, but `npm run tauri dev` will rebuild and
restart the app for every touch. A folder such as `~/Developer` is not
synced.

`npm run dev` alone serves the interface in a browser with a stand-in for
R, which is handy for working on layout.

### Tests and standards gates

```bash
npm run verify
npm run test:ui
```

`npm run verify` runs, in order, the writing standards gate, the color
contrast audit, a type checked build, the unit tests, and the Rust tests.
The Rust integration tests start a real R through ark and check values,
plots, plot updates from lines such as `abline()`, errors, parse positions,
the data viewer's pages, plot export at exact sizes, interrupting a long
run, answering a `readline()` prompt, and recovering from a crash. The
assistant's tests check the fit rules, the prompts, reading streamed
answers and download progress from a stand-in server, and installing the
private copy from a checked archive, including refusing one whose checksum
differs. They fail rather than skip when R or ark is
missing. The Shiny tests run real apps, from an app.R folder and from a
single script, check that saving reloads the app and that Stop frees its
port, and check that a syntax error is named with its file and line. A
further test exports a real app with shinylive and serves the page; it
needs the shinylive package and the internet. The tests need the packages
they use, and say so and pass without running when one is missing. The
preview server's own tests check content types and that requests cannot
reach outside the exported folder. The render tests render real Quarto and R Markdown documents to
HTML, Word, and PDF, check that a failing chunk is named with its lines,
and stop a long render and confirm its R is gone. They need Quarto and the
rmarkdown and knitr packages, and say so and pass without rendering on a
machine that lacks them. The continuous integration machines have all of
them, and shiny too.

`npm run test:ui` runs the interface tests in Chromium, including axe
accessibility checks in every appearance and the 44 pixel target check on
every screen, every Settings section, and every state of the Report
pane. The preference tests check that
the code typeface, size, and spacing reach the editor, that editor
switches take effect, that plain results and results in the canvas work,
and that a copy across several results under each line holds them all.

The standards gate rejects em and en dashes, contractions, a banned list of
words, and British spellings in every source and document file, and holds
logic files to a 10 percent comment floor. A line can opt out by carrying a
comment that begins `standards:` and says why.

### Building distributable packages

```bash
npx tauri build --target universal-apple-darwin --bundles app,dmg
```

This needs both Mac Rust targets and the universal ark:

```bash
rustup target add aarch64-apple-darwin x86_64-apple-darwin
node scripts/fetch-ark.mjs universal-apple-darwin
```

Output is written to `target/universal-apple-darwin/release/bundle/`.

Build outside iCloud Drive. Folders that iCloud syncs, including
`~/Documents` and `~/Desktop` when Desktop and Documents syncing is on,
attach extended attributes that `codesign` refuses.

### Code signing and verification

The Mac app is signed with a Developer ID Application certificate, uses the
hardened runtime, and is notarized by Apple. ark is signed with the same
certificate and the entitlements in `src-tauri/entitlements.plist`, which
allow it to load libR and package libraries signed by the R Foundation and
other developers.

Releases are built on GitHub Actions by
`.github/workflows/release-macos.yml`, which runs when a version tag is
pushed or by hand with `gh workflow run release-macos.yml`. It signs and
notarizes the app, confirms ark carries its entitlement, runs the R
integration tests against the signed ark, notarizes and staples the disk
image, and attaches it to a draft release. The certificate and Apple
credentials are repository secrets: `CSC_LINK`, `CSC_KEY_PASSWORD`,
`APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, and `APPLE_TEAM_ID`.

Installed copies update themselves through Tauri's updater, which checks
each download against a public key built into the app. To turn this on,
make a key pair once and keep the private half safe:

```bash
npx tauri signer generate -w ~/.tauri/goodr.key
```

Add the private key, and its password if it has one, as the repository
secrets `TAURI_SIGNING_PRIVATE_KEY` and
`TAURI_SIGNING_PRIVATE_KEY_PASSWORD`, and the public key, the text in
`~/.tauri/goodr.key.pub`, as the repository variable
`GOODR_UPDATER_PUBKEY`. A release built with them carries
`Good-For.app.tar.gz` and `latest.json`, which installed copies read once
the release is published. A build without them still works, and its
Updates page links to the release page instead.

To confirm an installed copy is signed and notarized:

```bash
codesign --verify --deep --strict --verbose=4 "/Applications/Good For.app"
spctl --assess --type execute --verbose=4 "/Applications/Good For.app"
```

The second command should report `accepted` and `source=Notarized Developer
ID`.

## Contributing

The reasoning behind the interface, with the research each decision rests
on, is in [docs/DESIGN.md](docs/DESIGN.md). See
[CONTRIBUTING.md](CONTRIBUTING.md) for how the code is organized and what
the checks expect, [SECURITY.md](SECURITY.md) for how to report a
security problem, and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Credits and background

The name comes from the question people new to R often ask, with a nod to
the song. The answer on the opening screen is the point of the app.

R runs through [ark](https://github.com/posit-dev/ark) by Posit Software,
PBC, used under the MIT License. Its license and notice ship inside the app.
The interface is set in DM Sans and DM Mono, used under the SIL Open Font
License.

## License

[PolyForm Noncommercial License 1.0.0](LICENSE.md). The full text is also at
<https://polyformproject.org/licenses/noncommercial/1.0.0>.

Personal use, personal study, hobby projects, teaching, academic research, and
use by charitable, educational, nonprofit, public research, public health, and
government organizations are permitted. Commercial use is not permitted without
a separate license.

Required notice: © 2026 Abhik Roy.

DM Sans and DM Mono are used under the SIL Open Font License. ark is used
under the MIT License.
