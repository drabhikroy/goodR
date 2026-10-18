// The inspector on the right: one view at a time, chosen from a labeled
// rail along the window's edge. RStudio splits this column into two
// stacked panes, which leaves each one half height, so a plot or a help
// page is cramped and an empty environment holds space it does not use.
// One full height view gives whatever is open all the room, and the rail
// keeps every view one press away with its name always on show (labels,
// not bare icons, are found faster and more surely: Wiedenbeck 1999).
// The rail stays when the view is hidden, and carries small signs of
// what changed: how many objects and plots there are, and whether a
// report is rendering or an app is running.

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  clearWorkspace,
  helpBack,
  helpForward,
  historyToConsole,
  historyToScript,
  openDialog,
  openExportPlot,
  openHelp,
  refreshPackages,
  setPackageAttached,
  setPlotArea,
  showPanel,
  showPlot,
  togglePane,
  updateSettings,
  viewData,
} from "../lib/app";
import { cleanHelp } from "../lib/helpHtml";
import { useStore, type Panel } from "../lib/store";
import type { RObject } from "../lib/types";
import { useViewportSize } from "../lib/viewport";
import { AppWindowIcon, ArrowIcon, BroomIcon, ChartIcon, FunctionIcon, HelpIcon, HistoryIcon, ImportIcon, ModelIcon, PackageIcon, PlusIcon, ReportIcon, SaveIcon, SearchIcon, SparkIcon, TableIcon, ValueIcon } from "./Icons";
import { AssistantPane } from "./AssistantPane";
import { AppPane } from "./AppPane";
import { ReportPane } from "./ReportPane";
import { Splitter } from "./Splitter";

type RailItem = { id: Panel; name: string; Icon: typeof TableIcon };

// The views in the order people reach for them while working. Report and
// App join the rail when there is something to show, and the assistant
// sits apart at the bottom, since it is optional.
const RAIL: RailItem[] = [
  { id: "environment", name: "Environment", Icon: TableIcon },
  { id: "plots", name: "Plots", Icon: ChartIcon },
  { id: "help", name: "Help", Icon: HelpIcon },
  { id: "history", name: "History", Icon: HistoryIcon },
  { id: "packages", name: "Packages", Icon: PackageIcon },
];
const REPORT: RailItem = { id: "report", name: "Report", Icon: ReportIcon };
const APP: RailItem = { id: "app", name: "App", Icon: AppWindowIcon };
const ASSISTANT: RailItem = { id: "assistant", name: "Assistant", Icon: SparkIcon };

/** The rail and, when it is open, the view beside it. */
export function Inspector() {
  const open = useStore((state) => state.ui.inspector);
  const width = useStore((state) => state.settings.inspectorWidth);
  const chosen = useStore((state) => state.ui.panel);
  const hasReport = useStore((state) => state.report !== null);
  const hasApp = useStore((state) => state.shinyApp !== null);
  const items = [...RAIL, ...(hasReport ? [REPORT] : []), ...(hasApp ? [APP] : [])];
  const all = [...items, ASSISTANT];
  // A view that has nothing to show yet falls back to the environment.
  const current = all.some((item) => item.id === chosen) ? chosen : "environment";
  const { width: windowWidth } = useViewportSize();
  const maxWidth = Math.max(300, Math.min(640, Math.round(windowWidth * 0.45)));
  // A report or an app needs room to read, so it opens wider than the
  // person's usual width, and the usual width comes back with other views.
  // Either way the width is capped, so a size remembered from a wider
  // window, or from before a report widened it, never crowds the script.
  const wide = current === "report" || current === "app";
  const shown = Math.min(wide ? Math.max(width, Math.min(maxWidth, 560)) : width, maxWidth);
  return (
    <>
      {open && (
        <aside className="inspector" id="inspector" tabIndex={-1} aria-label={all.find((item) => item.id === current)?.name} style={{ width: shown }}>
          <Splitter className="column-edge" label="Inspector width" axis="column" value={shown} min={300} max={maxWidth} onChange={(value) => updateSettings({ inspectorWidth: value })} />
          <div className="inspector-body" role="tabpanel" id={`pane-panel-${current}`} aria-labelledby={`pane-tab-${current}`}>
            {current === "environment" && <EnvironmentPane />}
            {current === "plots" && <PlotPanel />}
            {current === "help" && <HelpPane />}
            {current === "history" && <HistoryPane />}
            {current === "packages" && <PackagesPane />}
            {current === "report" && <ReportPane />}
            {current === "app" && <AppPane />}
            {current === "assistant" && <AssistantPane />}
          </div>
        </aside>
      )}
      <Rail items={items} current={current} open={open} />
    </>
  );
}

/**
 * The rail: a vertical list of tabs, moved through with the up and down
 * arrows as the WAI-ARIA tabs pattern describes. Pressing the view that
 * is open hides it, giving the script the room, and pressing any view
 * brings the inspector back.
 */
function Rail({ items, current, open }: { items: RailItem[]; current: Panel; open: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  const all = [...items, ASSISTANT];
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = all.findIndex((item) => item.id === current);
    let next = index;
    if (event.key === "ArrowDown") next = (index + 1) % all.length;
    else if (event.key === "ArrowUp") next = (index - 1 + all.length) % all.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = all.length - 1;
    else return;
    event.preventDefault();
    showPanel(all[next].id);
    setTimeout(() => list.current?.querySelector<HTMLButtonElement>(`[data-tab="${all[next].id}"]`)?.focus(), 0);
  }
  const button = (item: RailItem) => (
    <RailButton key={item.id} item={item} selected={item.id === current} open={open} />
  );
  return (
    <nav className="rail" aria-label="Inspector">
      <div className="rail-list" role="tablist" aria-label="Inspector views" aria-orientation="vertical" ref={list} onKeyDown={onKeyDown}>
        {items.map(button)}
        <span className="rail-gap" aria-hidden="true" />
        {button(ASSISTANT)}
      </div>
    </nav>
  );
}

/** One view on the rail, with its sign of activity when it has one. */
function RailButton({ item, selected, open }: { item: RailItem; selected: boolean; open: boolean }) {
  const objects = useStore((state) => state.objects.length);
  const plots = useStore((state) => state.plots.length);
  const report = useStore((state) => state.report?.status);
  const app = useStore((state) => state.shinyApp?.status);
  // A count for lists, a dot while work runs, and a mark when it failed.
  let sign: { text: string; tone: string; words: string } | null = null;
  if (item.id === "environment" && objects) sign = { text: String(objects), tone: "count", words: `${objects} ${objects === 1 ? "object" : "objects"}` };
  if (item.id === "plots" && plots) sign = { text: String(plots), tone: "count", words: `${plots} ${plots === 1 ? "plot" : "plots"}` };
  if (item.id === "report" && report === "running") sign = { text: "", tone: "busy", words: "rendering" };
  if (item.id === "report" && report === "failed") sign = { text: "", tone: "danger", words: "did not render" };
  if (item.id === "app" && (app === "running" || app === "starting")) sign = { text: "", tone: "ok", words: app === "running" ? "running" : "starting" };
  const Icon = item.Icon;
  return (
    <button
      type="button"
      role="tab"
      data-tab={item.id}
      id={`pane-tab-${item.id}`}
      aria-selected={selected}
      aria-controls={selected && open ? `pane-panel-${item.id}` : undefined}
      aria-description={sign ? sign.words : undefined}
      tabIndex={selected ? 0 : -1}
      className={`rail-tab ${selected && open ? "is-active" : ""}`}
      title={selected && open ? `Hide ${item.name}` : `Show ${item.name}`}
      onClick={() => (selected && open ? togglePane("inspector") : showPanel(item.id))}
    >
      <span className="rail-icon">
        <Icon size={19} />
        {sign && <span className={`rail-sign tone-${sign.tone}`}>{sign.text}</span>}
      </span>
      <span className="rail-name">{item.name}</span>
    </button>
  );
}

function PlotPanel() {
  const plots = useStore((state) => state.plots);
  const index = useStore((state) => state.plotIndex);
  const box = useRef<HTMLDivElement>(null);

  // New plots are rendered at exactly this box's size, so they arrive sharp
  // and with readable text instead of being shrunk to fit.
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setPlotArea(entry.contentRect.width, entry.contentRect.height));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const plot = plots[index];
  const [large, setLarge] = useState(false);
  return (
    <section className="plot-panel" aria-label="Plots">
      {plot && <p className="pane-note truncate">From {plot.label}</p>}
      <div className={`plot-box ${plot ? "" : "is-empty"}`} ref={box}>
        {plot ? (
          <button type="button" className="plot-open" onClick={() => setLarge(true)} aria-label={`Plot ${index + 1} of ${plots.length}, from ${plot.label}. Open full size`}>
            <img src={`data:image/png;base64,${plot.png}`} alt="" />
          </button>
        ) : (
          <p className="muted">Plots appear here when your code draws one.</p>
        )}
      </div>
      {large && plot && (
        <div className="overlay" onMouseDown={() => setLarge(false)} onKeyDown={(event) => event.key === "Escape" && setLarge(false)}>
          <div role="dialog" aria-modal="true" aria-label={`Plot ${index + 1}, full size`} className="plot-large">
            <img src={`data:image/png;base64,${plot.png}`} alt={`Plot ${index + 1} of ${plots.length}, from ${plot.label}`} />
            <button type="button" className="button" autoFocus onClick={() => setLarge(false)}>
              Close
            </button>
          </div>
        </div>
      )}
      {plots.length > 0 && (
        <div className="plot-controls">
          <button type="button" className="icon-button" aria-label="Earlier plot" disabled={index <= 0} onClick={() => showPlot(index - 1)}>
            <ArrowIcon direction="left" />
          </button>
          <span className="muted">
            Plot {index + 1} of {plots.length}
          </span>
          <button type="button" className="icon-button" aria-label="Later plot" disabled={index >= plots.length - 1} onClick={() => showPlot(index + 1)}>
            <ArrowIcon direction="right" />
          </button>
          <button type="button" className="button small push-end" onClick={openExportPlot}>
            <SaveIcon size={14} /> Export
          </button>
        </div>
      )}
    </section>
  );
}

const KIND_ICON: Record<RObject["kind"], typeof TableIcon> = {
  data: TableIcon,
  model: ModelIcon,
  function: FunctionIcon,
  list: ValueIcon,
  value: ValueIcon,
};

function EnvironmentPane() {
  const objects = useStore((state) => state.objects);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="objects" aria-label="Objects in R">
      <div className="pane-toolbar">
        <button type="button" className="button small quiet" onClick={() => openDialog("importData")}>
          <ImportIcon size={14} /> Import data
        </button>
        <button type="button" className="button small quiet push-end" disabled={!objects.length} onClick={clearWorkspace}>
          <BroomIcon size={14} /> Clear
        </button>
      </div>
      {objects.length === 0 && <p className="muted pane-empty">Objects you create appear here. Data frames open in the data viewer.</p>}
      <ul>
        {objects.map((object) => {
          const Icon = KIND_ICON[object.kind];
          // Data frames open in the data viewer. Other objects with parts
          // expand in place to list them.
          const viewable = object.kind === "data" && object.class !== "matrix";
          const expandable = !viewable && object.columns.length > 0;
          return (
            <li key={object.name}>
              <button
                type="button"
                className={`object-row kind-${object.kind}`}
                aria-expanded={expandable ? open === object.name : undefined}
                onClick={() => (viewable ? viewData(object.name) : expandable && setOpen(open === object.name ? null : object.name))}
              >
                <span className="object-icon">
                  <Icon size={16} />
                </span>
                <span className="object-text">
                  <code>{object.name}</code>
                  <span className="muted">{object.summary}</span>
                </span>
                {viewable && <span className="object-action">View</span>}
              </button>
              {open === object.name && (
                <ul className="columns">
                  {object.columns.map((column) => (
                    <li key={column}>
                      <code>{column}</code>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What was typed in the console, newest first, with a way to send each
 * command back to the console or into the script, as RStudio's History
 * pane does. */
function HistoryPane() {
  const history = useStore((state) => state.history);
  const [query, setQuery] = useState("");
  const shown = [...history].reverse().filter((code) => code.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section className="history-pane" aria-label="Console history">
      <div className="pane-toolbar">
        <label className="pane-search">
          <SearchIcon size={14} />
          <input type="search" aria-label="Search the history" placeholder="Search the history" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      {history.length === 0 && <p className="muted pane-empty">Commands typed in the console are listed here. Send one back to the console, or into your script.</p>}
      {history.length > 0 && shown.length === 0 && <p className="muted pane-empty">Nothing in the history matches.</p>}
      <ul className="history-list">
        {shown.map((code) => (
          <li key={code} className="history-row">
            <pre className="history-code">{code}</pre>
            <div className="history-actions">
              <button type="button" className="button small quiet" onClick={() => historyToConsole(code)}>
                To console
              </button>
              <button type="button" className="button small quiet" onClick={() => historyToScript(code)}>
                To script
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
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
