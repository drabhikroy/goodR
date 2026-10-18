// The side panel on the right, with its views named in tabs along its
// top. The first view, Workspace, keeps the objects in R and the plots on
// show together: the objects are a short list at the top, and the current
// plot fills the rest, so a new plot is seen as soon as it is made rather
// than waiting behind a tab of its own. An earlier version put each view on
// a rail of labeled icons down the window's edge, one view at a time; in
// real use the rail took a column of its own, read as a second toolbar,
// and hid every plot behind a press. Help, Packages, and the assistant are
// one press away in the tabs, and Report and App join them when there is
// something to show. History lives in the console, beside what it records.

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import {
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
} from "../lib/app";
import { cleanHelp } from "../lib/helpHtml";
import { useStore, type Panel } from "../lib/store";
import type { RObject } from "../lib/types";
import { useViewportSize } from "../lib/viewport";
import { ArrowIcon, BroomIcon, ChevronIcon, ExpandIcon, FunctionIcon, ImportIcon, ModelIcon, PlusIcon, SaveIcon, SearchIcon, TableIcon, ValueIcon } from "./Icons";
import { AssistantPane } from "./AssistantPane";
import { AppPane } from "./AppPane";
import { ReportPane } from "./ReportPane";
import { Splitter } from "./Splitter";

type View = { id: Panel; name: string };

// The views in the order people reach for them while working. Report and
// App join the tabs when there is something to show, and the assistant
// comes last, since it is optional.
const VIEWS: View[] = [
  { id: "workspace", name: "Workspace" },
  { id: "help", name: "Help" },
  { id: "packages", name: "Packages" },
];
const REPORT: View = { id: "report", name: "Report" };
const APP: View = { id: "app", name: "App" };
const ASSISTANT: View = { id: "assistant", name: "Assistant" };

/** The side panel, when it is open: its tabs and the chosen view. */
export function Inspector() {
  const open = useStore((state) => state.ui.inspector);
  const width = useStore((state) => state.settings.inspectorWidth);
  const chosen = useStore((state) => state.ui.panel);
  const hasReport = useStore((state) => state.report !== null);
  const hasApp = useStore((state) => state.shinyApp !== null);
  const all = [...VIEWS, ...(hasReport ? [REPORT] : []), ...(hasApp ? [APP] : []), ASSISTANT];
  // A view that has nothing to show yet falls back to the workspace.
  const current = all.some((item) => item.id === chosen) ? chosen : "workspace";
  const { width: windowWidth } = useViewportSize();
  const maxWidth = Math.max(300, Math.min(720, Math.round(windowWidth * 0.5)));
  // A report or an app needs room to read, so it opens wider than the
  // person's usual width, and the usual width comes back with other views.
  // Either way the width is capped, so a size remembered from a wider
  // window, or from before a report widened it, never crowds the script.
  const wide = current === "report" || current === "app";
  const shown = Math.min(wide ? Math.max(width, Math.min(maxWidth, 560)) : width, maxWidth);
  if (!open) return null;
  return (
    <aside className="inspector" id="inspector" tabIndex={-1} aria-label="Side panel" style={{ width: shown }}>
      <Splitter className="column-edge" label="Side panel width" axis="column" value={shown} min={300} max={maxWidth} onChange={(value) => updateSettings({ inspectorWidth: value })} />
      <ViewTabs views={all} current={current} />
      <div className="inspector-body" role="tabpanel" id={`pane-panel-${current}`} aria-labelledby={`pane-tab-${current}`}>
        {current === "workspace" && <WorkspaceView />}
        {current === "help" && <HelpPane />}
        {current === "packages" && <PackagesPane />}
        {current === "report" && <ReportPane />}
        {current === "app" && <AppPane />}
        {current === "assistant" && <AssistantPane />}
      </div>
    </aside>
  );
}

/**
 * The tabs along the panel's top, moved through with the left and right
 * arrows as the WAI-ARIA tabs pattern describes. Report and App carry a
 * small dot while they work, or a mark when they failed.
 */
function ViewTabs({ views, current }: { views: View[]; current: Panel }) {
  const list = useRef<HTMLDivElement>(null);
  const report = useStore((state) => state.report?.status);
  const app = useStore((state) => state.shinyApp?.status);
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = views.findIndex((item) => item.id === current);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % views.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + views.length) % views.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = views.length - 1;
    else return;
    event.preventDefault();
    showPanel(views[next].id);
    setTimeout(() => list.current?.querySelector<HTMLButtonElement>(`[data-tab="${views[next].id}"]`)?.focus(), 0);
  }
  function signOf(id: Panel): { tone: string; words: string } | null {
    if (id === "report" && report === "running") return { tone: "busy", words: "rendering" };
    if (id === "report" && report === "failed") return { tone: "danger", words: "did not render" };
    if (id === "app" && (app === "running" || app === "starting")) return { tone: "ok", words: app };
    return null;
  }
  return (
    <div className="view-tabs" role="tablist" aria-label="Side panel views" ref={list} onKeyDown={onKeyDown}>
      {views.map((item) => {
        const sign = signOf(item.id);
        const selected = item.id === current;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            data-tab={item.id}
            id={`pane-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={selected ? `pane-panel-${item.id}` : undefined}
            aria-description={sign ? sign.words : undefined}
            tabIndex={selected ? 0 : -1}
            className={`view-tab ${selected ? "is-active" : ""}`}
            onClick={() => showPanel(item.id)}
          >
            {item.name}
            {sign && <span className={`view-sign tone-${sign.tone}`} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

/** The objects in R above the plots, both on show at once. */
function WorkspaceView() {
  return (
    <div className="workspace-view">
      <EnvironmentPane />
      <PlotPanel />
    </div>
  );
}

function PlotPanel() {
  const plots = useStore((state) => state.plots);
  const index = useStore((state) => state.plotIndex);
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  // New plots are rendered at exactly this box's size, so they arrive sharp
  // and with readable text instead of being shrunk to fit.
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setPlotArea(entry.contentRect.width, entry.contentRect.height));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // The strip keeps the plot on show in view as plots are added.
  useEffect(() => {
    strip.current?.querySelector<HTMLElement>("[aria-current='true']")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index, plots.length]);

  const plot = plots[index];
  const [large, setLarge] = useState(false);
  return (
    <section className="plot-panel" aria-label="Plots">
      <header className="section-head">
        <h2>Plots</h2>
        {plots.length > 0 && (
          <>
            <button type="button" className="icon-button" aria-label="Earlier plot" disabled={index <= 0} onClick={() => showPlot(index - 1)}>
              <ArrowIcon direction="left" />
            </button>
            <span className="muted plot-count">
              {index + 1} of {plots.length}
            </span>
            <button type="button" className="icon-button" aria-label="Later plot" disabled={index >= plots.length - 1} onClick={() => showPlot(index + 1)}>
              <ArrowIcon direction="right" />
            </button>
            <button type="button" className="icon-button push-end" aria-label="Full size" title="Full size" onClick={() => setLarge(true)}>
              <ExpandIcon size={15} />
            </button>
            <button type="button" className="button small" onClick={openExportPlot}>
              <SaveIcon size={14} /> Export
            </button>
          </>
        )}
      </header>
      <div className={`plot-box ${plot ? "" : "is-empty"}`} ref={box}>
        {plot ? (
          <button type="button" className="plot-open" onClick={() => setLarge(true)} aria-label={`Plot ${index + 1} of ${plots.length}, from ${plot.label}. Open full size`}>
            <img src={`data:image/png;base64,${plot.png}`} alt="" />
          </button>
        ) : (
          <p className="muted">Plots appear here as soon as your code makes one.</p>
        )}
      </div>
      {plot && <p className="pane-note truncate">From {plot.label}</p>}
      {/* Every plot of the session as a small copy, so an earlier one is a
          glance and a press away rather than a count of arrow presses. */}
      {plots.length > 1 && (
        <div className="plot-strip" ref={strip} role="list" aria-label="All plots">
          {plots.map((item, at) => (
            <div role="listitem" key={at}>
              <button type="button" className={`plot-thumb ${at === index ? "is-current" : ""}`} aria-current={at === index} aria-label={`Plot ${at + 1}, from ${item.label}`} onClick={() => showPlot(at)}>
                <img src={`data:image/png;base64,${item.png}`} alt="" />
              </button>
            </div>
          ))}
        </div>
      )}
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

/** The objects in R, as a short list that grows with its content up to
 * a share of the panel and then scrolls, so the plots below keep most of
 * the room. It folds away to its heading. */
function EnvironmentPane() {
  const objects = useStore((state) => state.objects);
  const [open, setOpen] = useState<string | null>(null);
  const [folded, setFolded] = useState(false);
  return (
    <section className={`objects ${folded ? "is-folded" : ""}`} aria-label="Objects in R">
      <header className="section-head">
        <button type="button" className="section-toggle" aria-expanded={!folded} aria-controls="object-list" onClick={() => setFolded(!folded)}>
          <ChevronIcon size={12} open={!folded} />
          <h2>Objects</h2>
          {objects.length > 0 && <span className="muted">{objects.length}</span>}
        </button>
        <button type="button" className="icon-button push-end" aria-label="Import data" title="Import data" onClick={() => openDialog("importData")}>
          <ImportIcon size={15} />
        </button>
        <button type="button" className="icon-button" aria-label="Clear all objects" title="Clear all objects" disabled={!objects.length} onClick={clearWorkspace}>
          <BroomIcon size={15} />
        </button>
      </header>
      <div id="object-list" className="object-scroll" hidden={folded}>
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
      </div>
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
