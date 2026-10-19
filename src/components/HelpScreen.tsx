// The app's own help, written around the questions people have while they
// work: how to run code, where results go, what the sheets are for, and
// what to do when something goes wrong. It is laid out as Chenoot's help
// is: a short introduction, the two things worth doing first, then a grid
// of topics. One topic opens at a time, under the grid, so the page never
// becomes one long scroll, and the grid stays in view to move between
// topics without going back.
//
// Help shows over the workspace without closing anything, as Home does, so
// it can be read and closed again with everything left as it was. R's own
// documentation is a different thing, in the R help sheet on the canvas.

import { useEffect, useState, type ReactNode } from "react";
import { hideHelpScreen, openExamples, openUrl, showMe, startTour } from "../lib/app";
import { TARGETS, type GuideTarget } from "../lib/guide";
import { COMMANDS, keyLabel } from "../lib/commands";
import { useStore } from "../lib/store";
import { ArrowIcon } from "./Icons";

type Topic = { id: string; label: string; hint: string; body: () => ReactNode; show?: GuideTarget[] };

/** Buttons that take the reader straight to the parts a topic is about,
 * each marked on screen with widening rings. */
function ShowMe({ targets }: { targets: GuideTarget[] }) {
  return (
    <div className="show-me" role="group" aria-label="Show me in the app">
      <span className="show-me-label">Show me</span>
      {targets.map((target) => (
        <button key={target} type="button" className="show-me-chip" onClick={() => showMe(target)}>
          <span className="show-me-dot" aria-hidden="true" />
          {TARGETS[target].label}
        </button>
      ))}
    </div>
  );
}

// Shortcut sections in the order the work goes: running, then the rest.
const SHORTCUT_SECTIONS = ["Run", "File", "Edit", "View", "Window", "Help"];

/** Every command that has a shortcut, from the same list the palette and
 * the menus use, so this table can never disagree with them. */
function Shortcuts() {
  return (
    <div className="help-shortcuts">
      {SHORTCUT_SECTIONS.map((section) => {
        const rows = COMMANDS.filter((command) => command.section === section && command.keys);
        if (!rows.length) return null;
        return (
          <section key={section}>
            <h3>{section}</h3>
            <dl>
              {rows.map((command) => (
                <div key={command.id}>
                  <dt>{command.title}</dt>
                  <dd>
                    <kbd>{keyLabel(command.keys ?? "")}</kbd>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
    </div>
  );
}

// Each topic explains what a part of the app is for and how it behaves,
// rather than repeating labels that are already on screen.
const TOPICS: Topic[] = [
  {
    id: "run",
    show: ["run", "results"],
    label: "Running code",
    hint: "A line, a selection, a chunk, or the file",
    body: () => (
      <>
        <p>
          Put the cursor on a line and press <kbd>{keyLabel("⌘↩")}</kbd>. The whole statement under the cursor runs, even when it spans several lines, and the cursor moves to the next one, so pressing again walks
          through the script. Select some code first to run exactly that.
        </p>
        <p>
          <kbd>{keyLabel("⇧⌘↩")}</kbd> runs the whole file. It stops at the first line that fails and marks the lines after it as not run, so nothing runs on the back of an error. <kbd>{keyLabel("⌘.")}</kbd>{" "}
          stops whatever is running.
        </p>
        <p>
          The Run button above the script does the same. Its arrow offers a line, the chunk or section the cursor is in, or the whole file, and the choice can be kept as that file&#8217;s default, so a report can
          run a chunk at a time and a script a line at a time.
        </p>
        <p>A line that ran and printed nothing, such as an assignment, gets a small check in the margin instead of a result.</p>
      </>
    ),
  },
  {
    id: "canvas",
    show: ["stage", "timeline", "objects", "sheets", "canvasToggle"],
    label: "The canvas",
    hint: "The stage, the timeline, and pinning",
    body: () => (
      <>
        <p>
          The canvas, beside the script, has a stage for one output at a time, as large as the space allows: a plot scaled to fill it, a data frame shown by its name as a table you can sort, and printed
          text in a block that is easy to read. A new output takes the stage as it arrives, and putting the cursor on a line that made one brings that one back. The stage names the line, with a link to it.
        </p>
        <p>
          Under the stage, the timeline holds every output of the session as a small preview, oldest on the left, grouped under the sections of your script. Press one, or move along it with the arrow keys, to
          put it on the stage, and the script&#8217;s cursor goes to the line that made it. Clicking a line in the script works the other way: its output comes to the stage, and the line keeps a bar down its left
          edge while it is there. Once a run makes more than a handful of outputs, filters above the timeline narrow it to plots, printed results, or problems.
        </p>
        <p>
          Pin an output to keep it on the stage above the current one, to compare two plots or a plot and a table. Full size shows a plot over the window, and Export saves it for a slide, a document, or a
          journal column.
        </p>
        <p>
          The chips along the top are the objects in R. A data frame opens in the data viewer, and anything else says what it is. The buttons at the top right open sheets over the canvas: R help, Packages,
          History, the Assistant, and a rendered report or a running app when there is one. The arrow at the top left of a sheet goes back to the canvas.
        </p>
        <p>
          To have results under each line of the script instead, choose Under each line in the Results menu above the script. Drag the canvas&#8217;s left edge to resize it, or hide it with the button at the end
          of the title bar.
        </p>
      </>
    ),
  },
  {
    id: "prompt",
    show: ["prompt"],
    label: "Typing R directly",
    hint: "The prompt under the script",
    body: () => (
      <>
        <p>
          The box under the script runs whatever R you type, when you press Return, and what it prints takes the stage. A statement that is not finished yet continues on the next line, as R shows with a plus sign. Shift Return adds a line
          without running.
        </p>
        <p>
          Up and Down bring back what you typed before, and History lists all of it, with a way to send any command back to the prompt or into the script. Tab completes names from R. Typing <code>?mean</code>{" "}
          opens the help page for <code>mean</code>.
        </p>
        <p>When R asks a question, such as a readline prompt, the box says so and takes the answer.</p>
      </>
    ),
  },
  {
    id: "sessions",
    show: ["session", "home", "sidebar"],
    label: "Projects and sessions",
    hint: "Which R your code runs in",
    body: () => (
      <>
        <p>
          Every project gets an R of its own. A script inside a project folder, one with an <code>.Rproj</code> file, runs in that project&#8217;s R, working in the project folder. A script that belongs to no
          project gets an R of its own too, working in the script&#8217;s folder. Nothing runs in the wrong place because another project happened to be open.
        </p>
        <p>
          The pill at the top right says which R the script in front runs in. Its menu restarts that R, chooses another R version, and lists the other sessions running. Switching tabs brings that
          session&#8217;s objects, plots, and history with it.
        </p>
        <p>Home, at the left of the title bar, shows the opening screen without closing anything. Continue working, or Escape, returns exactly where you were.</p>
      </>
    ),
  },
  {
    id: "data",
    show: ["objects"],
    label: "Data",
    hint: "Importing files and looking at data frames",
    body: () => (
      <>
        <p>
          Import data, on the canvas or in the File menu, reads a CSV, a spreadsheet, or a file from SPSS, Stata, or SAS. It guesses the separator and the decimal mark, shows a preview, and writes the line of R
          that reads the file into your script, so the import is part of the analysis and runs again with it.
        </p>
        <p>
          A data frame opens in the data viewer when you press its chip. Every column shows its type, a small chart of its values, its range or most common value, and how many values are missing. Sort by a
          column or plot it from its header. Rows load a hundred at a time, so large data stays quick.
        </p>
      </>
    ),
  },
  {
    id: "documents",
    label: "Reports and apps",
    hint: "Quarto, R Markdown, and Shiny",
    body: () => (
      <>
        <p>
          A Quarto or R Markdown document runs a chunk at a time, with the Run chunk button on each chunk&#8217;s header. Render makes the finished report and shows it on the canvas beside the code, with a way
          to open it in the browser.
        </p>
        <p>
          A Shiny app gets Run app above the script. The app runs in an R of its own beside the code, so the prompt stays free, and saving a file reloads it. Share makes a web page that runs the app entirely in
          the browser, R included, for anyone to open without installing anything.
        </p>
        <p>
          As you write an app, its code is read for the mistakes Shiny never points at: an output or input id spelled differently in the UI and the server, a reactive used as <code>data</code> instead of{" "}
          <code>data()</code>, an input read outside a render function or reactive, a render function that does not suit its output, and an id used twice. Each is underlined at its line and listed above the
          script, with Go to line and a one press fix where the fix is clear.
        </p>
        <p>
          When something fails inside a running app, Shiny prints the function that failed and a trace that is hard to read. The App sheet reads that trace for you and says where it really happened: the line,
          the function it was in, the render call that led there, and the output being made, with a button to go straight to it, and a fix when a name was misspelled.
        </p>
      </>
    ),
  },
  {
    id: "wrong",
    show: ["stage"],
    label: "When something goes wrong",
    hint: "Errors in plain words, and fixes",
    body: () => (
      <>
        <p>
          A line that fails gets a result saying what happened in plain words, with the exact spot underlined in the script. Where the fix is clear, such as a misspelled name with a close match or a package that
          is not installed, a button makes it. The original message from R is one press away.
        </p>
        <p>
          If R itself stops, your files stay open and safe, and Restart R brings it back. A script that uses a package you do not have says so before you run it, with a button to install it.
        </p>
        <p>With the assistant set up, Ask the assistant on a failed result explains the error in context and suggests a fix you can put in the script.</p>
        <p>Packages, over the canvas or in the Packages menu, checks which installed packages have newer versions and updates them all at once, with the progress on the stage. Restart R afterward.</p>
      </>
    ),
  },
  {
    id: "assistant",
    show: ["sheets"],
    label: "The assistant",
    hint: "Optional, and it stays on this computer",
    body: () => (
      <>
        <p>
          The assistant answers questions about R and your code, explains errors, and suggests code. It is off until you set it up, and it runs entirely on this computer through Ollama: nothing you write is sent
          anywhere.
        </p>
        <p>
          Its answers are suggestions. Code from it never runs by itself. It goes into the script only when you press Insert or Replace, and R checks first that it can read the code, so a broken suggestion is
          labeled before anyone relies on it.
        </p>
      </>
    ),
  },
  {
    id: "settings",
    label: "Settings and accessibility",
    hint: "Look, text, color vision, and menus",
    body: () => (
      <>
        <p>
          Settings, from the app menu or <kbd>{keyLabel("⌘,")}</kbd>, changes the appearance, the size of interface text, the typeface and size of code, how the editor behaves, and how results look.
        </p>
        <p>
          Accessibility offers palettes for each kind of color vision and one in shades of gray. Every palette meets WCAG 2.2 AA contrast, and shapes carry meaning alongside color everywhere, so nothing
          depends on telling two colors apart. Reduce motion turns off movement.
        </p>
        <p>Menus can show the essential commands only, which keeps them short while learning, or every command.</p>
      </>
    ),
  },
  {
    id: "keys",
    show: ["search"],
    label: "Keyboard shortcuts",
    hint: "Every shortcut in one table",
    body: () => (
      <>
        <p>
          <kbd>{keyLabel("⌘K")}</kbd> opens the search in the title bar, which finds any command by name and looks up any function in R help. These are the commands with shortcuts of their own.
        </p>
        <Shortcuts />
      </>
    ),
  },
  {
    id: "about",
    label: "License and credits",
    hint: "Terms, version, and where to report problems",
    body: () => <AboutTopic />,
  },
];

function AboutTopic() {
  const version = useStore((state) => state.info?.version);
  return (
    <>
      <p>R: What Is It Good For? is published under the PolyForm Noncommercial License 1.0.0. Any noncommercial purpose is permitted, including study, research, teaching, and use by charities and public bodies.</p>
      <p>It runs R through ark, the Jupyter kernel for R from Posit, and collects nothing: no telemetry and no accounts.</p>
      <p>Version {version}.</p>
      <div className="help-actions">
        <button type="button" className="button" onClick={() => openUrl("issues")}>
          Report a problem on GitHub
        </button>
      </div>
    </>
  );
}

export function HelpScreen() {
  const platform = useStore((state) => state.info?.platform);
  const [topic, setTopic] = useState<string | null>(null);
  const current = TOPICS.find((item) => item.id === topic);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") hideHelpScreen();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="help-screen">
      <header className={`opening-bar ${platform === "macos" ? "has-traffic-lights" : ""}`} data-tauri-drag-region>
        <div className="opening-bar-start">
          <button type="button" className="button quiet" onClick={hideHelpScreen}>
            <ArrowIcon direction="left" size={13} />
            Back
          </button>
        </div>
      </header>
      <main className="help-page">
        <p className="eyebrow">Help</p>
        <h1>How this works</h1>
        <p className="lede">
          Write R in the script on the left. Everything it makes lands on the canvas beside it, each result linked to the line that made it. Every project runs in an R of its own, so work in one never spills into
          another.
        </p>

        {/* The two things worth doing first are actions, so they sit above
            the reference topics rather than among them. */}
        <div className="help-actions">
          <button type="button" className="button primary" onClick={startTour}>
            Take the tour
          </button>
          <button type="button" className="button" onClick={openExamples}>
            Open the example project
          </button>
        </div>

        {/* Every main part of the window, one press from being found. */}
        <ShowMe targets={["run", "stage", "timeline", "prompt", "objects", "search", "session"]} />

        <div className="topic-grid">
          {TOPICS.map((item) => (
            <button key={item.id} type="button" className={`topic ${topic === item.id ? "is-current" : ""}`} aria-expanded={topic === item.id} aria-controls="help-topic" onClick={() => setTopic(topic === item.id ? null : item.id)}>
              <span className="topic-label">{item.label}</span>
              <span className="topic-hint">{item.hint}</span>
            </button>
          ))}
        </div>

        {current && (
          <section className="topic-body" id="help-topic" aria-labelledby="help-topic-title">
            <h2 id="help-topic-title">{current.label}</h2>
            {current.show && <ShowMe targets={current.show} />}
            {current.body()}
          </section>
        )}
      </main>
    </div>
  );
}
