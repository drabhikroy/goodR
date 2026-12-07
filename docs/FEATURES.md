# Features in detail

The README has the short version. This is the long one, grouped roughly by
what you are doing at the time.

## The workspace

The workspace shows two things: your script, and one result beside it.
Everything else is one press away, and nothing is shown twice. There is no
console drawer, no column of tabs, and no second toolbar.

The bar over the script holds a menu of what is open, the open tabs, the
section the cursor is in, and at its right a search for commands and R help,
then Render for reports, Run app for Shiny apps, and Run. The menu is a chip
with a picture for what is on show: a folder and the project's name for a
project, a page and Single script for a script that runs in its own R, and a
pencil and Untitled work for the scratch R that unsaved scripts share. A dot
beside the chip shows while R is busy or has stopped. Its menu says which R is
running and in which folder, lists the project's scripts and data files,
switches between everything open, opens recent projects, shows earlier
versions of the file in front, goes to the start screen, and closes the
project. Keep the files open on the left, in the same menu, brings back a
sidebar of the project's files for anyone who wants it in view.

The canvas beside the script shows one output at a time on a stage, as large
as the space allows. A plot is scaled to fill it, a data frame is shown by
its name as a table you can sort, and printed text sits in a block that is
easy to read. A new output takes the stage as it arrives. Putting the cursor
on a line brings back what that line made, so the stage follows your reading
of the script. The stage has one header: the line it came from on the left,
and pointing at that name lights the line up; on the right, arrows step back
and forward through earlier results, All results lays them all out, and a
menu holds everything done with the result in front: Run again, Copy, Hide,
showing the code that made it, Undo run when there is a run to undo, and Pin.
A plot's own buttons, Full size, Export, and Edit labels, appear when the
plot is pointed at or reached with the keyboard.

All results lays every output of the session over the stage, in lanes, one
for each part of the script they came from. A lane has the section's name,
how many results it holds, and a count of problems when something in it
failed or did not run, written out with a mark rather than shown by color
alone. Pointing at a card lights up the line that made it, and pressing one
brings it to the stage and puts the script's cursor on that line. Once there
are more than a handful of outputs, filters narrow them to plots, printed
results, or problems. A menu saves the cards as a report or clears them, and
Keep earlier results under the result, in that menu, keeps the cards as a
strip under the stage for anyone who prefers them always in view.

You can pin an output to keep it on the stage above the current one, which is
how you compare two plots, or a plot and the table behind it. Statements that
print nothing, such as an assignment, get a small check in the gutter
instead. A line that adds to a plot, such as `abline()` or `legend()`,
redraws that plot in place.

The tools run down the right edge of the window as one column of icons:
Results, Objects, then App or Report when there is one, R help, Assistant,
Packages, and History, with Help, Home, and Settings at the foot. History opens over
the whole window, since then and now need two columns of code. The one on show is marked,
and pressing Results while it is on show hides the canvas, giving the script
the whole width. Resting the pointer on an icon for a moment shows its name.
To see every name all the time, with larger icons, right-click the tools,
choose View, Show or Hide Names Under the Tools, or turn on Show names under
the tool icons in Settings under Appearance. Screen readers hear each name at once.
Objects lists the objects in R with a few words about each, with Import data
and Clear all objects at the top. A data frame opens in the data viewer;
anything else says what it is.

The R prompt is a one-line box under the script, on the same side, where your
eye already is while you write R. Drag its top edge to make it taller. What it
runs takes the stage and joins the earlier results beside results from the
script. It colors R the way the script does, completes names with Tab,
continues unfinished statements, walks back through what you typed with Up,
and answers `readline()` prompts. When R asks a yes-or-no question, such as
whether to use a personal library, the question is written out in full above
the prompt with a button for each answer it accepts.

Every edge can be dragged. RStudio's shortcuts work, from Control and a
number to move between views to Shift Command M for a pipe.

Start screen, in the project menu, shows the opening screen over your work,
the way a browser's home button would. Nothing closes, R keeps running, and
every open script stays open behind it. Continue working, its own shortcut,
or Escape brings the workspace back exactly as it was, and so does starting
or opening anything from the opening screen.

Layout, in Settings, shows a small picture of the window. Press a part (the
project sidebar, the R prompt, the canvas, or the strip of earlier results) to
hide or show it. The View menu has the same switches. Go back to the standard
layout puts every part back as it was on a first run.

A compact layout for small screens keeps every target easy to hit, and
documents wrap at a comfortable line length. Focus mode, Option Command F,
leaves only the script and the result on the stage, with Leave focus always
in view.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/workspace-dark.png">
  <img alt="The workspace with the penguins project. The script is on the left, with Run at the right of the bar above it. On the right, the canvas shows the bar chart made by lines 15 and 16, with arrows, All results, and a menu above it, and the tools run down the right edge as icons. A band above the script offers to install gt, which line 19 uses." src="images/workspace-light.png">
</picture>

## Text and themes

The interface text is larger by default and scales from 90 to 150 percent.
Code has its own settings. There are sixteen typefaces, each shown in a
sample that stays in view while you choose, a size from 11 to 24 points,
three line spacings, and joined symbols for typefaces that have them.

Two of the typefaces are pairings with a script face for comments. One is
Fira Code iScript, used when it is installed and otherwise made from Fira
Code with Victor Mono's italic. The other is JetBrains Mono with Monaspace
Radon's handwriting. Script italics adds Victor Mono's italic comments to any
of the other typefaces.

Line numbers, the current line band, wrapping, closing brackets, brackets
colored by depth, and indent width are each one switch. There are three
themes, Light, Dark, and Paper (a warm page for long reading), and each
passes the same contrast checks.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/settings-code-dark.png">
  <img alt="The Code text section of Settings. A sample of R at the top shows the chosen typeface. Below it, each typeface is a choice named in its own letters." src="images/settings-code-light.png">
</picture>

## Running code

Run is a split button. It runs a line in a script and a chunk in a document.
Its arrow lists every way to run, each with its shortcut: a line or
selection, the chunk or section the cursor is in, the whole file, up to the
cursor, or from the cursor to the end. Choosing a line, a section, or the
whole file runs it now and keeps it as what the button does, for every script,
or for every document, until you choose another. The shortcuts run their own
way without changing the button. In a script, a section is the code under a
comment such as `# Clean ----`.

If you would rather see results under the code, choose Under each line in the
Run menu, the arrow beside Run. Each result then sits in a tinted well right below the code
that made it, with plots as small copies, and the stage still shows each one
at full size. In this mode, a selection across several lines and results
copies the code and each result in order, as it would read in a console.
Plain text in Settings drops the tint for a more traditional page.

Results as you type is an optional mode that reruns the statement you are
editing after a short pause. Anything that writes files, installs packages,
or changes the session is left alone until you run it yourself.

A run longer than a second shows a slim bar over the results with the line,
the time so far, and Stop. A run of two seconds or more can show where its
time went, function by function, from R's own sampling while it ran.

Option Command Z, or Undo run above a result, puts your objects back as they
were before you pressed Run, and says what it put back. One press of Run is
one run, so a whole Run file undoes at once.

Run a line again and its result says what moved since last time: numbers,
printed lines, objects, and, for plots, a before and after slider.

Results come back the next time a file opens, marked as from last time,
beside the code that made them. Save as report, under the timeline, turns
the results on the canvas into a Quarto document with one chunk per result.

Check it runs from scratch, in the Run menu, runs the script in a new R with
nothing left over from your work. If a line fails there, it is named, with
the reason it most likely fails.

## R itself

R starts with the app, before anything is opened. If the window reloads, the
app reconnects to the R already running, so your objects and unsaved edits
are kept.

Every project has its own R, and so does every script that belongs to no
project. Open a script from anywhere (Finder, File Explorer, or another file
manager, the Open dialog, or the recent list) and the app looks for a `.Rproj` in the folders above it. If it finds
one, the script runs in that project's R, beside the project's other
scripts. If not, the script gets an R of its own, started in its folder, so
`"data.csv"` means the file beside it. Several projects can be open at once.
The menu at the top left says Project above a project's name, the window's
title names the project, and opening one says which project you are in.
The canvas, objects, plots, history, and project sidebar follow the tab in
front, so you do not have to keep track of which session a file landed in.
The name of the project or script on show sits at the top left, with a count
when several are open, and its menu switches between them and opens recent
projects.

The app looks in the standard install folders for every R version on the
machine, lists the newest first, and lets you switch.

## Projects

Start a project from a template (an analysis, a Quarto report, or a Shiny
app), or turn a folder you already have into one. Git history and renv
package records are a checkbox each. Projects use the standard `.Rproj`
file, so they also open in RStudio. A sidebar lists the project's scripts and
its data files. The chip at the top left shows the project's lettered tile
and name, so which project is open reads at a glance with the sidebar closed.
When the script column is narrow, the run buttons drop their words for their
pictures, and the tab of the script on show stays in view.

## R Markdown, Quarto, and reports

New document starts a Quarto or R Markdown file with a title, author, format,
and two example chunks, so it renders on the first press. Prose is
highlighted as Markdown and code as R. Each chunk sits on a tinted band with a
Run chunk button on its header, and Insert chunk adds one. Running a line, a
chunk, or the whole document sends only the R code, never the header or the
prose. Running the whole document leaves out a chunk switched off with
`eval=FALSE` (or `#| eval: false` in Quarto), as rendering does. Run chunk on
that chunk still runs it, since you asked for it.

A Quarto (.qmd) or R Markdown (.Rmd) file gets a Render button. The report
renders in its own fresh R, so it shows exactly what its code makes from a
clean start, and the prompt stays free. Progress shows chunk by chunk, and the
finished HTML or PDF appears on the canvas beside the code, where you can
read it while you edit. The arrow beside the button renders as HTML, Word, or
PDF.

An R Markdown file whose header has a `knit:` line renders the way that line
says, as RStudio's Knit button does. A header that hands rendering to a script,
such as one that prints the page to PDF with Chrome, or to
`pagedown::chrome_print`, gets the files that script makes. Choosing a format
from the arrow still renders that format with rmarkdown.

A render stays on show while the file is the same as when it was rendered, so
reopening a file does not mean rendering it again. Once the file changes, and
the change is saved or the file is changed elsewhere, the earlier render is
taken down, with a Render button in its place, so the pane never shows a
report the file no longer makes.

A PDF is made with the LaTeX already on your computer when there is one, such
as MacTeX or TinyTeX. Otherwise it is made with Typst, which comes with Quarto
and needs nothing more. When a document needs LaTeX and you have none, one
press installs TinyTeX, a small LaTeX the app keeps in its own folder, and the
report renders again once it is ready. Settings, under Reports, chooses
between them.

When a chunk fails, the report says why in the same plain words as
everywhere else and underlines the failing line in your script. Once a report
has been rendered, it renders again each time you save it, and the preview
opens at the section you are working on.

Insert citation finds a paper by its DOI or its title, adds it to
references.bib beside the document, names that file in the header, and puts
the citation at the cursor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/report-dark.png">
  <img alt="A Quarto report, report.qmd, in the editor, with its chunk on a tinted band. The Report view on the right shows the rendered page with the chunk's code and output, the time it took, and Open in browser." src="images/report-light.png">
</picture>

## Shiny apps

A Shiny app gets a Run app button, whether it is app.R, ui.R and server.R, or
any script that ends with `shinyApp()`. The app runs in its own R, so the
prompt stays free while it is open, and it appears on the canvas beside the
code. Save any file of the app and it reloads there by itself. Open in
browser gives the app a full window. The app runs until you press Stop or
close its script, and closing a project ends it too, so nothing is left
running with no sign of it on screen. For an app made of ui.R, server.R, and
global.R, closing any of them ends it.

An app that will not start is explained in the same plain words as any error,
with the failing line marked in your script. An error inside a running app,
such as a plot that fails, is explained above the app without stopping it.
The explanation points to the line where it really happened, read from
Shiny's stack trace. It gives the line, the function it was in, the render
call that led there, and the output being made, with Go to line and a fix for
a misspelled name.

As you write an app, its code is read for mistakes Shiny never points out:

- an output or input id spelled differently in the UI and the server
- a reactive used as `data` instead of `data()`
- an input read outside a render function or reactive
- a render function that does not suit its output
- an id used twice

A running app opens in a window of its own, as in RStudio, titled with its
folder, with its address, Open in browser, and Reload along the top. Closing
the window stops the app, and saving one of its files reloads it. Links in
the app to other sites open in the browser, and files it offers go to
Downloads. The App sheet says where the app is and explains any error
inside it.

Each is underlined at its line. A single line above the script counts them,
and pressing it lists each one with Go to line and a one press fix where the
fix is clear. Hide puts the line away until a new kind of mistake turns up,
and Settings, under Results, turns the check off. The whole app is read,
including its R/ helpers and the JavaScript in www/, so an id made by a
helper or set from the page with `Shiny.setInputValue()` counts as made. The
check speaks up only when it is sure: two ids count as a typo only when they
share their words and one word is a letter or two off. An app split into
ui.R and server.R is read as one, a helper in an app's R/ folder is checked
with its app, and an R Markdown or Quarto document with `runtime: shiny`
has its chunks checked. Other scripts are not checked. The App sheet maps how the app connects, from inputs
to reactives to outputs, so an output that reads nothing (often a mistake)
stands out.

Share as a web page, from the arrow beside Run app, makes a folder holding a
page that runs the app in any browser, R included, so whoever opens it needs
nothing installed. It is made with shinylive. Before anything is made, the
dialog lists every file the page will hold and points out any data among
them, since anyone with the address can download what is in it. You can
preview the page in the App sheet as others will see it, then put the folder
on any web host, such as GitHub Pages or Netlify. The app itself uploads
nothing.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/shiny-check-dark.png">
  <img alt="A Shiny app with a likely problem found by reading the code before it runs. A band above the script says 1 likely mistake in this app, opened to say output$mas on line 9 has no place in the UI, which has mass, with Go to line 9 and Change to mass buttons and Hide at the right. mas is underlined in the script." src="images/shiny-check-light.png">
</picture>

## When something goes wrong

When a statement fails, the result says what happened in a headline, explains
why in everyday words, and gives one thing to try. It shows the failing line
with the part that went wrong marked by carets and underlines the same part
in your script; Go to the Spot selects it. A misspelled object or column name gets
a one click fix with the name you probably meant. A misspelled function name
is explained, but not corrected, since the functions R can see depend on
the packages loaded. Errors at the prompt get the same
treatment, and R's own message is one click away.

Under the explanation, What this line was using lists every name the line
reads and what R holds under each right now. An object says what it is, a
column says which data frame it belongs to, and a name R has nothing under
comes first, with a mark and words, since it is the likely cause. That catches
a misspelling, or a line that ran before the line that makes its data, without
typing anything at the prompt.

After a failed line is fixed, Run from line on, beside the explanation, runs it
and everything after it, so a slow first half is not run again. The Run
button's menu has the same as Run from the cursor to the end. While lines in a
file are failed, the bar above the script counts them, and pressing it, or F8,
goes to the next one, with Shift F8 going back and both going round at the
ends. The stage follows the cursor, so the explanation is there when you
arrive.

A warning, such as values that would not turn into numbers or rows a plot
left out, is explained the same way, with a round mark instead of an error's
triangle. A package that fails to install says which software it needs on
your computer, with the command that installs it ready to copy.

On a result that failed, one press writes a question the way Posit Community
and Stack Overflow ask for it. It includes only the lines that led to the
error (traced through the script), the error, and the R and package versions.
Data read from a file is replaced by a small sample written with dput(), so
anyone can run it. You review and edit the question, untick the sample if the
data is private, then copy it. Nothing is sent.

A dotted line marks habits that work today and cause trouble later, such as T
for TRUE, 1:length(x), or setwd() in a project. Rest the pointer on it for
the reason and a one click change.

Fix problems in a script is in the Edit menu. It gathers:

- code that packages have retired, such as size for lines in ggplot2 or
  gather() in tidyr
- the deprecations R warned about when the script last ran
- the habits the editor underlines
- failed lines with a clear fix

Each shows the line before and after. Untick any you want to keep, and fix
the rest in one step that one Undo takes back. Changes that need judgment are
listed with what to use instead.

## Not losing work

Unsaved changes are kept as you type and come back after a crash or a quit,
with a note saying so. Saving automatically is a choice in Settings. If R
stops, one press restarts it and runs the script again up to where you were.

Each save you make keeps a version of the script, however soon after the last,
and so does each run that works, whether the script was saved or not. Only
autosave's own saves fold together, one version for each five minutes of steady
typing. The last two hundred are kept in the app's own folder. History opens at
the full size of the window and grows with it. History, in the tools down the
right, shows the script then and now side by side: the earlier version on the
left in apricot with a dashed edge, and the script now on the right in orchid
with a solid edge, so the two differ in shape as well as color. Lines that
match fold away, leaving two lines of context around each change, so a long
script with a few changes spread through it fits on one screen. Each change
is named for the section it is in, such as "Change 3 of 4, in Plots". The
arrows at the top, or F7 and Shift F7, step through the changes, and a thin
strip down the right marks where every change sits in the whole file. A
slider along the foot moves to any earlier version. It has a dot for each
version and a ✕ for any where a line did not run, with the times written
underneath. Saves made in the same minute share one time, under the first of them, and a time that
would crowd another is left out. Last version that ran jumps to the
newest one that worked. Put one change back, copy its old lines, or use the whole
version, as an edit that Undo takes back. Clicking a change makes it the one
in hand, marked by a bar in the margin, and the buttons at the foot of the
card act on it: Put back this change (or Take out this change, for lines that
are new), Copy, and Use this whole version.

Each earlier version is a card. The one being compared is in front, older
ones stack behind it to the left with a ✓ or ✕ on their edge, and the script
now stays still on the right. Moving the slider, pressing the left and right
arrows, or clicking the edge of a card behind flips one card at a time: going
back, the front card lifts away and the next older one slides forward; coming
forward, the front card sinks back into the stack. With Reduce motion on, the
cards change at once. Each card's header says when it is from, whether it
ran, and how many changes it is from now. The two colors can be changed in
Settings, under Accessibility, by typing a hex or RGB color or picking one.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/history-dark.png">
  <img alt="History of analysis.R. The earlier version from 10:34 AM, which ran without problems, is the card in front on the left, with three changes from now marked in apricot. The script now is on the right with the same changes in orchid. Three older cards stack behind the front one, with a check mark on two and a cross on the one from 10:29 AM. The slider along the foot has a dot for each save at 9:12, 9:43, 10:29, 10:34, and 11:11 AM, a cross at 10:29, and the 10:34 dot chosen." src="images/history-light.png">
</picture>

When a line fails that worked before, its result shows the line as it last
ran without a problem beside the line now, and Put back the version that
worked changes just those lines, as one edit that Undo takes back.

## Reading and writing code

Names, a function's arguments, and a data frame's columns complete in the
script and at the prompt, from the engine R ships for its own console. Typing
?mean, searching in the title bar, or pressing F1 shows R's own help page,
with links between pages.

Rest the pointer on a function to see what it does and how it is called, or
on an object to see what it holds. In the search, type insert for ready made
code for common tasks, such as reading a CSV file or a t-test. Tab then
selects the parts to fill in, one after another.

Option Command E explains the code at the cursor step by step, in the order R
runs it, with what each function is for, read from R's own help. No
assistant is needed.

You can trace an object back through every line that made and changed it, and
forward to every line that depends on it. One button runs those lines again
after a fix.

Shift Command F finds text in every open file and every script in the
project. F2 renames an object everywhere in the file, and only where it is
that object, after showing each line it will change. Shift Command A tidies
code with styler, in the tidyverse style, as one edit that one Undo takes
back.

Finishing a line with Return also tidies its spacing: around arrows and
operators, after commas, and none inside brackets. Only that line changes,
text in quotes is left alone, and Undo puts it back.

## Data

Import data takes a CSV, Excel, SPSS, Stata, SAS, R, Parquet, Feather, or
JSON file. You see its first rows as R reads them, adjust how it is read, and
see the exact code before it runs. The separator and decimal mark of a text
file are guessed for you, and the code can go straight into your script.

Press a data frame's card and it opens in a tab. Every column header shows
its type, a small chart of its values, its range or most common value, and
how many values are missing. Choose a column for its details, sort by it, or
plot it in one click. If you keep only some rows, rename a column, or remove
one, the line of R that does it goes into your script and runs. Rows load a
hundred at a time, so large data stays quick.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/import-data-dark.png">
  <img alt="The Import data dialog for penguins.csv. The choices on the left are the name in R, the separator, the header row, the decimal mark, and how missing values are written. The preview on the right shows the first rows with their types, and below it the line of R that will run." src="images/import-data-light.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/data-viewer-dark.png">
  <img alt="The data viewer showing penguins, 344 rows and 6 columns. Each column header has its type, a small chart of its values, and its missing count. The species column is selected, and the panel beside the table lists its most common values, a Plot this column button, sorting, and changes that each add a line of R to the script." src="images/data-viewer-light.png">
</picture>

## Plots, objects, and statistics

Plots are rendered at the canvas's width, so text in them is readable without
zooming. Each object's card describes it in words, such as "data frame, 344
rows, 8 columns" or "linear model, R squared 0.76".

An optional style, under Results, gives base R and ggplot2 plots the app's
page, text, and grid colors, light or dark.

Export a plot for a slide, a document, or a journal's one or two column
width, as PNG, PDF, or SVG. R draws the plot again at that size, so text
stays in proportion and a PDF stays sharp at any zoom.

A t-test, Wilcoxon test, chi-squared test, correlation, ANOVA, or linear
model gets the APA sentence a paper would use, ready to copy. Its assumptions
are checked in plain words, with what to do when one fails. All of it is read
from R's own result.

## Packages and history

The app reads `library()`, `require()`, and `pkg::` calls, checks which
packages are missing, and offers to install them. You can have it ask every
time or install automatically.

The Packages sheet lists what is installed and attaches a package with a
checkbox. Check for updates opens the Updates page, which lists the packages
with newer versions on CRAN, and Update all updates them. Only the copy of a
package that R loads counts, so an old copy hidden behind a newer one is
never listed. A package whose folder cannot be replaced, often one that came
with R or was installed with an administrator's password, gets its new
version in the user's own library, which R reads first. While packages
install or update, the result lists each by name with a progress bar. Once
the update ends, the packages are checked again, and any still behind are
named, so a failed install never passes for a finished one. R's own log is one press away, or always on show if
you change a setting.

History's second tab, Commands you typed, lists what was typed at the prompt
and sends any of it back to the prompt or into the script.

## Learning and teaching

Help, in the Help menu, opens over your work without closing anything.
Topics are listed down the left, grouped by what you are trying to do, with a
search box above them, and the one you pick fills the right. It opens on
Start here, which has the tour, the examples, common questions, and a small
map of the window where pressing any part points it out in the app. Each
topic has a Show me button, with the parts it covers beside it, that walks
you through those parts in the app one step at a time. The rest of the
window dims, a clear oval closes in on the first part from the edges of the
window, and blue rings draw themselves around it as they turn. A pointer
glides there, pressing it where it is a button, and a card beside it says
what the part does, with the step count, Back, and Next.
Next glides to the next part, and Done or Escape ends the walk.

The tour opens by itself the first time. It walks through the workspace in
nine steps, each with a small animated picture, and its own Show me points at
each part in place.

Open the examples, on the opening screen or in the Help menu, copies a small
project into R Examples in your Documents folder and opens it. Instead of the
iris and mtcars data everyone has seen, the examples use real data with a
story in it:

- meteorites seen falling and found on the Antarctic ice (NASA)
- the 894 stars bright enough to see from a town, with their true colors (HYG
  Database)
- planets around other stars, from which a model finds Kepler's third law
  again (Open Exoplanet Catalogue) <!-- standards: allow, proper name -->
- sixty years of space launches (Jonathan McDowell)

There are first steps, data frames, plots, a model, errors made on purpose, a
Quarto field guide to the night sky, two R Markdown files, and four Shiny
apps, one of them with mistakes for the checker to find. They run on a fresh
R with no extra packages. Opening them again brings back any file you
deleted, updates the files you have not changed to the newest version, and
keeps every change you made. Where each dataset comes from, and its license,
is in the project's README.

A guided first project takes you through five steps on your own data, from
reading a file to a written report. Each step ticks itself off when you do
it, by any means.

To teach with a script, mark lines as exercises and save a copy for students
with those lines blank. Each attempt is checked by comparing what it makes
with the answer, so any correct way counts. A hint appears after the first
try and the answer after two.

The menus come in two sizes. Essentials shows what a new R user needs.
Everything adds six commands to the menus and the search: Run to Here,
Restart R and Run File, rendering straight to HTML, Word, or PDF, and opening
a Shiny app in the browser. It changes nothing else. A command palette finds
any command by name.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/help-dark.png">
  <img alt="Help. On the left, a search box and topics in groups. Start here is open, with cards for the tour, the examples, and a first project, a small map of the window whose parts can be pressed to find them, and common questions." src="images/help-light.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/tour-dark.png">
  <img alt="A step of the tour over the example project. The card shows a small bar chart, the title Plots, a short explanation, a row of dots for the steps, and Back, Show me, and Next buttons." src="images/tour-light.png">
</picture>

## The optional assistant

The assistant runs on your own computer, and you set it up in three steps.
Use the Ollama already on your computer or, on a Mac, a private copy kept
inside the app, let the app check your computer's memory and disk if you wish, and choose a model from
a short list that says what each one is good and weaker at. Only code models
are listed, since they write R that runs.

It explains errors and code in plain words, adds comments, suggests a
clearer version, and writes R from a description. Write a comment that says
what you want and press Option Command G, and a draft appears under it, using
your objects and columns. You can insert it, try again, or discard it. Its
code goes into your script only when you press Insert or Replace, after R's
parser has checked that it can read it. Nothing leaves your computer.

## Settings, updates, and reset

Each Settings pane can be put back to how it started. Reset the app, at the
foot of Settings or in the app menu, puts every setting and the layout back.
It can also clear the recent lists, earlier versions of files, kept results,
and the R in use. Files, packages, and models are never touched.

The Updates page in Settings, or Check for Updates in the app menu, lists
this app, R, packages, Ollama, and the assistant's models, each with its
version and the newest one available. It looks once a day by itself, or only
when asked. The app downloads its own update, checks its signature, and
installs it, then restarts when you say. For R and Ollama, it opens their
download pages.

## Keyboard shortcuts and sessions

R starts when the app opens. The opening screen lets you start a new project, open a project, or start or open a script, all in one row, and it lists the projects and scripts you used recently in one list, newest first, which can be narrowed to projects or scripts. Each names its folder, with the full path in its tooltip, so two files with one name are told apart. A line for newcomers offers the examples, the tour, and a first project, and can be put away; all three stay in the Help menu. You can also drop scripts or a project's .Rproj file on the window, or use Open With in Finder. The app shows up there for R scripts, R Markdown, Quarto files, and R projects, but it does not make itself the default app for them, so RStudio stays the default if you have it. An .Rproj file opens its project, as it does in RStudio.

These are the main keyboard shortcuts:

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
| Show R help or packages over the canvas, or the commands you typed | ⌃3, ⌃7, ⌃4 |
| Next and previous change in History | F7, ⇧F7 |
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

On Windows and Linux, Ctrl replaces ⌘ and Alt replaces ⌥, and the app shows them that way. The sidebar shortcut there is Ctrl B.

A project's R works in the project's folder. Opening a project leaves your other work open, each in its own R. Closing a project ends its R, and closing a script that is not part of a project ends that script's R. A new untitled script uses the R of whatever tab is in front, or, if nothing is open, an R kept for untitled work.

Restart R, in the Run menu, restarts only the R of the script in front. Choosing a different R version, from Settings under R and packages or from the Run menu, restarts every session with that version. The menu at the top left switches between open projects and scripts.

To make the canvas wider or narrower, drag its left edge, or focus it and press the left and right arrow keys.

Settings is split into Appearance, Layout, Code text, Editor, Results, Reports, Accessibility, R and packages, Updates, and Menus. Changes apply right away, so there is nothing to save.

When you type three characters of a name, or press Tab, R suggests completions. Tab or Return picks the highlighted one.
