// The canvas: everything R makes, in one place beside the script. Results
// from the script and from the prompt at its foot land in a single feed,
// newest at the bottom, each with the line or command it came from. A plot
// is a card at the canvas's full width, so it is seen the moment it is made
// rather than waiting behind a tab, and every earlier plot is a scroll
// away. The objects in R sit as a row of chips along the top.
//
// This replaces the four panes RStudio uses and earlier versions of this
// app copied: a console drawer, and a column of tabs for the environment,
// plots, help, history, and packages. Those split what R said across five
// places. Help, packages, past commands, the assistant, and a rendered
// report or a running app now slide over the canvas as sheets, opened from
// the buttons on its top bar, and close back to it.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  clearConsole,
  clearWorkspace,
  helpBack,
  helpForward,
  openDialog,
  openExportPlot,
  openHelp,
  refreshPackages,
  setPackageAttached,
  setPlotArea,
  showPanel,
  showPlot,
  updateSettings,
  viewData,
  viewPlot,
} from "../lib/app";
import { keyLabel } from "../lib/commands";
import { cleanHelp } from "../lib/helpHtml";
import { useStore, type ConsoleEntry, type Panel } from "../lib/store";
import type { RObject } from "../lib/types";
import { useViewportSize } from "../lib/viewport";
import { AppWindowIcon, ArrowIcon, BroomIcon, CloseIcon, FunctionIcon, HelpIcon, HistoryIcon, ImportIcon, ModelIcon, PackageIcon, PlusIcon, ReportIcon, SaveIcon, SearchIcon, SparkIcon, TableIcon, ValueIcon } from "./Icons";
import { AssistantPane } from "./AssistantPane";
import { AppPane } from "./AppPane";
import { Composer, HistoryList } from "./Composer";
import { OutputCard, PlotFigure } from "./OutputCard";
import { ReportPane } from "./ReportPane";
import { Splitter } from "./Splitter";

type Sheet = { id: Exclude<Panel, "canvas">; name: string; Icon: typeof TableIcon };

// The sheets, in the order people reach for them. Report and App join
// when there is something to show.
const SHEETS: Sheet[] = [
  { id: "help", name: "R help", Icon: HelpIcon },
  { id: "packages", name: "Packages", Icon: PackageIcon },
  { id: "history", name: "History", Icon: HistoryIcon },
];
const REPORT: Sheet = { id: "report", name: "Report", Icon: ReportIcon };
const APP: Sheet = { id: "app", name: "App", Icon: AppWindowIcon };
const ASSISTANT: Sheet = { id: "assistant", name: "Assistant", Icon: SparkIcon };

/** The canvas, when it is shown: its bar, its feed or a sheet, and the prompt. */
export function Canvas() {
  const open = useStore((state) => state.ui.inspector);
  const width = useStore((state) => state.settings.inspectorWidth);
  const chosen = useStore((state) => state.ui.panel);
  const hasReport = useStore((state) => state.report !== null);
  const hasApp = useStore((state) => state.shinyApp !== null);
  const sheets = [...SHEETS, ...(hasReport ? [REPORT] : []), ...(hasApp ? [APP] : []), ASSISTANT];
  const sheet = sheets.find((item) => item.id === chosen) ?? null;
  const { width: windowWidth } = useViewportSize();
  // The canvas can take up to about two thirds of the window, and never so
  // much that the script is squeezed below a readable width.
  const maxWidth = Math.max(360, Math.min(1100, Math.round(windowWidth * 0.62)));
  const shown = Math.min(width, maxWidth);
  if (!open) return null;
  return (
    <aside className="canvas" id="canvas" tabIndex={-1} aria-label="Canvas" style={{ width: shown }}>
      <Splitter className="column-edge" label="Canvas width" axis="column" value={shown} min={360} max={maxWidth} onChange={(value) => updateSettings({ inspectorWidth: value })} />
      <header className="canvas-bar">
        {sheet ? (
          <div className="sheet-title">
            <button type="button" className="button small quiet" aria-label="Back to the canvas" onClick={() => showPanel("canvas")}>
              <ArrowIcon direction="left" size={14} /> Canvas
            </button>
            <h2>{sheet.name}</h2>
          </div>
        ) : (
          <ObjectChips />
        )}
        <div className="canvas-tools" role="toolbar" aria-label="Sheets">
          {sheets.map((item) => (
            <SheetButton key={item.id} sheet={item} open={sheet?.id === item.id} />
          ))}
        </div>
      </header>
      {sheet ? (
        <div className="canvas-sheet" id={`sheet-${sheet.id}`}>
          {sheet.id === "help" && <HelpPane />}
          {sheet.id === "packages" && <PackagesPane />}
          {sheet.id === "history" && <HistoryList />}
          {sheet.id === "report" && <ReportPane />}
          {sheet.id === "app" && <AppPane />}
          {sheet.id === "assistant" && <AssistantPane />}
        </div>
      ) : (
        <Feed />
      )}
      {sheet?.id !== "assistant" && <Composer />}
    </aside>
  );
}

/** A button on the canvas bar that opens its sheet, or closes it when open.
 * Report and App carry a small dot while they work, or a mark when they
 * failed, so their state shows without the sheet open. */
function SheetButton({ sheet, open }: { sheet: Sheet; open: boolean }) {
  const report = useStore((state) => state.report?.status);
  const app = useStore((state) => state.shinyApp?.status);
  let sign: { tone: string; words: string } | null = null;
  if (sheet.id === "report" && report === "running") sign = { tone: "busy", words: "rendering" };
  if (sheet.id === "report" && report === "failed") sign = { tone: "danger", words: "did not render" };
  if (sheet.id === "app" && (app === "running" || app === "starting")) sign = { tone: "ok", words: app };
  const Icon = sheet.Icon;
  return (
    <button
      type="button"
      data-sheet={sheet.id}
      className={`icon-button sheet-button ${open ? "is-on" : ""}`}
      aria-label={sheet.name}
      aria-pressed={open}
      aria-description={sign?.words}
      title={open ? `Back to the canvas` : sheet.name}
      onClick={() => showPanel(open ? "canvas" : sheet.id)}
    >
      <Icon size={17} />
      {sign && <span className={`view-sign tone-${sign.tone}`} aria-hidden="true" />}
    </button>
  );
}

const KIND_ICON: Record<RObject["kind"], typeof TableIcon> = {
  data: TableIcon,
  model: ModelIcon,
  function: FunctionIcon,
  list: ValueIcon,
  value: ValueIcon,
};

/** The objects in R as a row of chips. A data frame opens in the data
 * viewer; anything else shows what it is in a small card under the row.
 * A long list shows its first few and a count of the rest. */
function ObjectChips() {
  const objects = useStore((state) => state.objects);
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const LIMIT = 8;
  const shown = all ? objects : objects.slice(0, LIMIT);
  const chosen = objects.find((object) => object.name === open);
  return (
    <section className="object-chips" aria-label="Objects in R">
      <div className="chip-row" id="object-chips">
        {objects.length === 0 && <span className="muted chip-empty">No objects yet</span>}
        {shown.map((object) => {
          const Icon = KIND_ICON[object.kind];
          const viewable = object.kind === "data" && object.class !== "matrix";
          return (
            <button
              key={object.name}
              type="button"
              className={`object-chip kind-${object.kind} ${open === object.name ? "is-on" : ""}`}
              aria-label={`${object.name} ${object.summary}`}
              aria-expanded={viewable ? undefined : open === object.name}
              title={`${object.summary}${viewable ? ". Open in the data viewer" : ""}`}
              onClick={() => (viewable ? viewData(object.name) : setOpen(open === object.name ? null : object.name))}
            >
              <span className="chip-face">
                <Icon size={14} />
                <code>{object.name}</code>
              </span>
            </button>
          );
        })}
        {objects.length > LIMIT && (
          <button type="button" className="object-chip is-more" onClick={() => setAll(!all)}>
            <span className="chip-face">{all ? "Fewer" : `${objects.length - LIMIT} more`}</span>
          </button>
        )}
        <button type="button" className="object-chip is-action" onClick={() => openDialog("importData")}>
          <span className="chip-face">
            <ImportIcon size={14} /> Import data
          </span>
        </button>
        {objects.length > 0 && (
          <button type="button" className="icon-button chip-clear" aria-label="Clear all objects" title="Clear all objects" onClick={clearWorkspace}>
            <BroomIcon size={15} />
          </button>
        )}
      </div>
      {chosen && (
        <div className="object-detail" role="status">
          <code>{chosen.name}</code> <span className="muted">{chosen.summary}</span>
          {chosen.columns.length > 0 && (
            <ul className="columns">
              {chosen.columns.map((column) => (
                <li key={column}>
                  <code>{column}</code>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

/** A stretch of the feed: one script result, one note, or one command
 * typed at the prompt with everything it printed. */
type Group = { type: "block"; id: number; blockId: string } | { type: "note"; entry: ConsoleEntry } | { type: "typed"; id: number; input: ConsoleEntry | null; out: ConsoleEntry[] };

function groupFeed(entries: ConsoleEntry[]): Group[] {
  const groups: Group[] = [];
  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (entry.kind === "block" && entry.blockId) groups.push({ type: "block", id: entry.id, blockId: entry.blockId });
    else if (entry.kind === "info") groups.push({ type: "note", entry });
    else if (entry.kind === "input") groups.push({ type: "typed", id: entry.id, input: entry, out: [] });
    else if (last?.type === "typed") last.out.push(entry);
    else groups.push({ type: "typed", id: entry.id, input: null, out: [entry] });
  }
  return groups;
}

/** The feed of results, newest at the bottom. It follows new results only
 * while the reader is already at the bottom, so scrolling up to read an
 * earlier one is never yanked away. */
function Feed() {
  const entries = useStore((state) => state.console);
  const order = useStore((state) => state.blockOrder);
  const blocks = useStore((state) => state.blocks);
  const inline = useStore((state) => state.settings.outputLayout === "inline");
  const box = useRef<HTMLDivElement>(null);
  const stuck = useRef(true);
  const live = new Set(order);
  // A script result that printed nothing is shown by its gutter check
  // alone, and a result since replaced by a rerun is gone.
  const groups = groupFeed(entries).filter((group) => {
    if (group.type !== "block") return true;
    // Under each line, script results sit in the script itself.
    if (inline) return false;
    const block = blocks[group.blockId];
    return live.has(group.blockId) && block && !(block.status === "ok" && block.items.length === 0 && !block.paused);
  });

  const hasResults = groups.some((group) => group.type !== "note");

  useLayoutEffect(() => {
    if (stuck.current && box.current) box.current.scrollTop = box.current.scrollHeight;
  });

  // Plots and long output settle after the first paint, as images load and
  // text streams in, and the feed itself gets shorter when the row of
  // object chips above it wraps. Either way it keeps to its bottom, for as
  // long as the reader has not scrolled up.
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!content.current || !box.current) return;
    const observer = new ResizeObserver(() => {
      if (stuck.current && box.current) box.current.scrollTop = box.current.scrollHeight;
    });
    observer.observe(content.current);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // New plots are drawn at the feed's width, so they arrive sharp and
  // with readable text rather than being shrunk to fit.
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width - 40;
      setPlotArea(width, Math.round(width * 0.62));
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="feed"
      id="canvas-feed"
      ref={box}
      role="log"
      aria-label="Results"
      aria-live="off"
      // Focusable so keyboard users can scroll back through results.
      tabIndex={0}
      // The feed lets go of the bottom only when the reader moves up: a
      // wheel or trackpad turn, a key, or the scroll bar. The browser also
      // scrolls on its own as content grows and shrinks, and that never
      // counts. Reaching the bottom again takes hold of it once more.
      onWheel={(event) => event.deltaY < 0 && (stuck.current = false)}
      onKeyDown={(event) => ["ArrowUp", "PageUp", "Home"].includes(event.key) && (stuck.current = false)}
      onPointerDown={(event) => event.target === event.currentTarget && (stuck.current = false)}
      onScroll={(event) => {
        const element = event.currentTarget;
        if (element.scrollHeight - element.scrollTop - element.clientHeight < 8) stuck.current = true;
      }}
    >
      <div className="feed-content" ref={content}>
        {hasResults && (
          <div className="feed-tools">
            <button type="button" className="button small quiet" onClick={clearConsole}>
              Clear
            </button>
          </div>
        )}
        {groups.map((group) =>
          group.type === "block" ? (
            <OutputCard key={`b${group.id}`} blockId={group.blockId} showLine />
          ) : group.type === "note" ? (
            <p key={`n${group.entry.id}`} className="feed-note">
              {group.entry.text.replace(/\n$/, "")}
            </p>
          ) : (
            <TypedCard key={`t${group.id}`} input={group.input} out={group.out} />
          ),
        )}
        {/* Until something has run, the feed says what will appear here. */}
        {!hasResults && (
          <div className="feed-empty">
            <p className="feed-empty-title">Results appear here</p>
            <p className="muted">
              Run a line of your script with <kbd>{keyLabel("⌘↩")}</kbd>, or type R in the box below. Plots, tables, and values land here in order, each with the line it came from.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/** A command typed at the prompt, and what it printed. */
function TypedCard({ input, out }: { input: ConsoleEntry | null; out: ConsoleEntry[] }) {
  const plots = useStore((state) => state.plots);
  return (
    <section className="typed-card" aria-label={input ? `Typed: ${input.text.split("\n")[0]}` : "Output"}>
      {input && (
        <pre className="typed-code">
          {input.text.split("\n").map((line, index) => (
            <div key={index}>
              <span className="prompt" aria-hidden="true">
                {index === 0 ? ">" : "+"}
              </span>
              {line}
            </div>
          ))}
        </pre>
      )}
      {out.map((entry) =>
        entry.kind === "plot" && entry.plot !== undefined && plots[entry.plot] ? (
          <PlotFigure key={entry.id} index={entry.plot} png={plots[entry.plot].png} />
        ) : entry.kind === "error" ? (
          // The headline of a plain error stands out, and the explanation
          // below it reads as ordinary text.
          <div key={entry.id} className="typed-error">
            <pre className="console-error-title">{entry.text.split("\n")[0]}</pre>
            <pre className="console-error-body">{entry.text.split("\n").slice(1).join("\n").replace(/\n$/, "")}</pre>
          </div>
        ) : (
          <pre key={entry.id} className={`typed-out kind-${entry.kind} ${entry.name === "stderr" ? "is-stderr" : ""}`}>
            {entry.text.replace(/\n$/, "")}
          </pre>
        ),
      )}
    </section>
  );
}

/** A plot full size over the window, with the plots before and after it a
 * press or an arrow key away. */
export function PlotViewer() {
  const index = useStore((state) => state.ui.plotView);
  const plots = useStore((state) => state.plots);
  const plot = index === null ? undefined : plots[index];
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") viewPlot(null);
      else if (event.key === "ArrowLeft" && index > 0) viewPlot(index - 1);
      else if (event.key === "ArrowRight" && index < plots.length - 1) viewPlot(index + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, plots.length]);
  if (index === null || !plot) return null;
  return (
    <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && viewPlot(null)}>
      <div role="dialog" aria-modal="true" aria-label={`Plot ${index + 1} of ${plots.length}, full size`} className="plot-large">
        <img src={`data:image/png;base64,${plot.png}`} alt={`Plot ${index + 1} of ${plots.length}, from ${plot.label}`} />
        <div className="plot-large-bar">
          <button type="button" className="icon-button" aria-label="Earlier plot" disabled={index <= 0} onClick={() => viewPlot(index - 1)}>
            <ArrowIcon direction="left" />
          </button>
          <span className="muted">
            Plot {index + 1} of {plots.length}, from {plot.label}
          </span>
          <button type="button" className="icon-button" aria-label="Later plot" disabled={index >= plots.length - 1} onClick={() => viewPlot(index + 1)}>
            <ArrowIcon direction="right" />
          </button>
          <button type="button" className="button push-end" onClick={() => (showPlot(index), viewPlot(null), openExportPlot())}>
            <SaveIcon size={14} /> Export
          </button>
          <button type="button" className="button" autoFocus onClick={() => viewPlot(null)}>
            <CloseIcon size={14} /> Close
          </button>
        </div>
      </div>
    </div>
  );
}

function HelpPane() {
  const help = useStore((state) => state.help);
  const [query, setQuery] = useState(help.query);
  const article = useRef<HTMLElement>(null);
  useEffect(() => setQuery(help.query), [help.query]);

  const page = help.page;
  // The page is rebuilt from an allowlist and placed with DOM calls, never
  // as raw HTML, so nothing in a help file can run.
  useLayoutEffect(() => {
    const target = article.current;
    if (!target || !page?.html) return;
    target.replaceChildren(cleanHelp(page.html));
    target.scrollTop = 0;
  }, [page?.html]);

  // Links between pages carry their package and file or topic, and open
  // here rather than in a browser.
  function onClick(event: React.MouseEvent<HTMLElement>) {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[data-package]");
    if (!anchor) return;
    event.preventDefault();
    openHelp(anchor.dataset.topic ?? "", anchor.dataset.package ?? "", anchor.dataset.file ?? "");
  }

  return (
    <section className="help-pane" aria-label="Help">
      <div className="pane-toolbar">
        <button type="button" className="icon-button" aria-label="Previous help page" disabled={!help.back.length} onClick={helpBack}>
          <ArrowIcon direction="left" />
        </button>
        <button type="button" className="icon-button" aria-label="Next help page" disabled={!help.forward.length} onClick={helpForward}>
          <ArrowIcon direction="right" />
        </button>
        <form
          className="pane-search"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            openHelp(query);
          }}
        >
          <SearchIcon size={14} />
          <input type="search" aria-label="Help topic" placeholder="Function or topic, such as mean" value={query} spellCheck={false} onChange={(event) => setQuery(event.target.value)} />
        </form>
      </div>
      {help.loading && <p className="muted pane-empty">Looking up {help.query} in R</p>}
      {!help.loading && help.missing && <p className="pane-empty">R has no help page for {help.missing}. Check the spelling, or load the package it comes from first.</p>}
      {!help.loading && !help.missing && !page && (
        <p className="muted pane-empty">Type a function's name above, type ?name in the console, or put the cursor on a name in your script and press F1.</p>
      )}
      {!help.loading && !help.missing && page && page.choices.length > 0 && (
        <div className="help-choices">
          <p>{page.topic} is in more than one package. Which one did you mean?</p>
          <ul>
            {page.choices.map((choice) => (
              <li key={`${choice.package}/${choice.file}`}>
                <button type="button" className="button" onClick={() => openHelp("", choice.package, choice.file)}>
                  {choice.package}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <article
        ref={article}
        className="help-doc"
        hidden={help.loading || Boolean(help.missing) || !page?.html}
        aria-label={page ? `Help for ${page.topic}, from ${page.package}` : "Help page"}
        tabIndex={0}
        onClick={onClick}
      />
    </section>
  );
}

function PackagesPane() {
  const packages = useStore((state) => state.packages);
  const [query, setQuery] = useState("");
  useEffect(() => {
    refreshPackages();
  }, []);
  const words = query.trim().toLowerCase();
  const shown = (packages ?? []).filter((item) => !words || item.name.toLowerCase().includes(words) || item.title.toLowerCase().includes(words));
  return (
    <section className="packages-pane" aria-label="Packages">
      <div className="pane-toolbar">
        <label className="pane-search">
          <SearchIcon size={14} />
          <input type="search" aria-label="Search packages" placeholder="Search packages" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <button type="button" className="button small" onClick={() => openDialog("install")}>
          <PlusIcon size={14} /> Install
        </button>
      </div>
      {packages === null && <p className="muted pane-empty">Reading the installed packages from R</p>}
      <ul className="package-list">
        {shown.map((item) => (
          <li key={item.name} className="package-row">
            <label className="package-attach">
              <input type="checkbox" checked={item.loaded} disabled={item.name === "base"} onChange={(event) => setPackageAttached(item.name, event.target.checked)} />
              <span className="visually-hidden">Attach {item.name}</span>
            </label>
            <button type="button" className="package-name" onClick={() => openHelp(`${item.name}-package`, item.name)} title={`Help for ${item.name}`}>
              <code>{item.name}</code>
              <span className="muted truncate">{item.title}</span>
            </button>
            <span className="package-version muted">{item.version}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
