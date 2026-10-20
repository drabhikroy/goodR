// The two editing dialogs: Rename, which shows every place a name will
// change before anything changes, and Find in all files, which lists each
// matching line under its file and opens the file at the line chosen.
//
// Both use the shared modal frame, so focus, Tab, and Escape behave as in
// every other dialog.

import { useEffect, useMemo, useState } from "react";
import { openDialog } from "../lib/app";
import { applyRename, currentRenameTarget, findInFiles, openMatch, renamePreview, searchableFiles, type FileMatches } from "../lib/editing";
import { isPlainName } from "../lib/rename";
import { citeDoi, doiIn, searchWorks, type Work } from "../lib/cite";
import { Modal } from "./Dialogs";

const close = () => openDialog(null);

/** Rename: the new name, why it cannot be used when it cannot, and every
 * line it changes. */
export function RenameDialog() {
  const target = currentRenameTarget();
  const [name, setName] = useState(target?.name ?? "");
  const preview = useMemo(() => (target ? renamePreview(target) : null), [target]);
  if (!target || !preview) return null;
  const trimmed = name.trim();
  // Each problem is said before the button can be pressed, never after.
  const problem =
    trimmed === target.name
      ? ""
      : !trimmed
        ? "Type the new name."
        : !isPlainName(trimmed)
          ? "A name starts with a letter, or a dot not followed by a number, and holds only letters, numbers, dots, and underscores."
          : preview.taken(trimmed)
            ? `${trimmed} is already used in this file. Renaming to it would make the two mean the same thing.`
            : "";
  const ready = trimmed !== target.name && !problem;
  const count = preview.places.length;
  return (
    <Modal title={`Rename ${target.name}`} onClose={close}>
      <form
        className="dialog-body"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) applyRename(target, trimmed);
        }}
      >
        <label className="field">
          <span>New name</span>
          <input data-autofocus value={name} spellCheck={false} aria-describedby="rename-problem rename-count" onChange={(event) => setName(event.target.value)} onFocus={(event) => event.target.select()} />
        </label>
        <p id="rename-problem" className="form-note" role="status">
          {problem}
        </p>
        <p id="rename-count" className="hint">
          Changes {count} {count === 1 ? "place" : "places"} in this file. Text, comments, columns after $, and argument names such as data = stay as they are.
        </p>
        <ol className="rename-lines" aria-label="Lines that change">
          {preview.lines.slice(0, 12).map((item) => (
            <li key={item.line}>
              <span className="muted">Line {item.line + 1}</span>
              <code>{item.text.trim()}</code>
            </li>
          ))}
        </ol>
        {preview.lines.length > 12 && <p className="hint">And {preview.lines.length - 12} more lines.</p>}
        <div className="dialog-foot">
          <button type="button" className="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" className="button primary" disabled={!ready}>
            Rename
          </button>
        </div>
      </form>
    </Modal>
  );
}

/** Find in all files: what to find, two options, and the lines found,
 * grouped by file. */
export function FindInFilesDialog() {
  const [query, setQuery] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [found, setFound] = useState<{ files: FileMatches[]; more: boolean } | null>(null);
  const fileCount = useMemo(() => searchableFiles().length, []);

  // Searching waits for a short pause in typing, and a later search
  // replaces an earlier one that finishes after it.
  useEffect(() => {
    if (!query) {
      setFound(null);
      return;
    }
    let current = true;
    const timer = setTimeout(() => {
      findInFiles(query, matchCase, wholeWord).then((result) => current && setFound(result));
    }, 150);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query, matchCase, wholeWord]);

  const total = found?.files.reduce((sum, file) => sum + file.matches.length, 0) ?? 0;
  return (
    <Modal title="Find in all files" onClose={close} wide>
      <div className="dialog-body find-files">
        <label className="field">
          <span>Find</span>
          <input data-autofocus type="search" value={query} spellCheck={false} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="checks row">
          <label className="check">
            <input type="checkbox" checked={matchCase} onChange={(event) => setMatchCase(event.target.checked)} />
            <span>Match case</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={wholeWord} onChange={(event) => setWholeWord(event.target.checked)} />
            <span>Whole names only</span>
          </label>
        </div>
        <p className="hint" role="status">
          {!query
            ? `Looks through ${fileCount} ${fileCount === 1 ? "file" : "files"}: the ones open, and in a project, every script in it.`
            : found === null
              ? "Looking"
              : total === 0
                ? "Not found in any file."
                : `${found.more ? "The first " : ""}${total} ${total === 1 ? "line" : "lines"} in ${found.files.length} ${found.files.length === 1 ? "file" : "files"}.`}
        </p>
        {found && found.files.length > 0 && (
          <div className="find-results">
            {found.files.map((file) => (
              <section key={file.path} aria-label={file.name}>
                <h3>
                  {file.name} <span className="muted">{file.matches.length}</span>
                </h3>
                <ul>
                  {file.matches.map((match) => (
                    <li key={match.line}>
                      <button type="button" onClick={() => openMatch(file.path, match)}>
                        <span className="muted find-line">{match.line + 1}</span>
                        <code>
                          {match.text.slice(0, match.col).trimStart()}
                          <mark>{match.match}</mark>
                          {match.text.slice(match.col + match.match.length)}
                        </code>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}

/** Insert citation: a DOI cites at once, and other words search Crossref
 * for works to choose from. */
export function CiteDialog() {
  const [query, setQuery] = useState("");
  const [works, setWorks] = useState<Work[] | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const doi = doiIn(query);

  async function lookUp() {
    if (!query.trim() || busy) return;
    setBusy(true);
    setProblem("");
    if (doi) {
      setProblem((await citeDoi(doi)) ?? "");
    } else {
      const found = await searchWorks(query.trim());
      if (typeof found === "string") setProblem(found);
      else setWorks(found);
    }
    setBusy(false);
  }

  async function cite(work: Work) {
    setBusy(true);
    setProblem((await citeDoi(work.doi)) ?? "");
    setBusy(false);
  }

  return (
    <Modal title="Insert citation" onClose={close} wide>
      <form
        className="dialog-body cite"
        onSubmit={(event) => {
          event.preventDefault();
          lookUp();
        }}
      >
        <label className="field">
          <span>DOI, or words from the title</span>
          <span className="field-inline">
            <input data-autofocus type="search" value={query} spellCheck={false} onChange={(event) => (setQuery(event.target.value), setWorks(null))} />
            <button type="submit" className="button primary" disabled={!query.trim() || busy}>
              {doi ? "Cite" : "Search"}
            </button>
          </span>
        </label>
        <p className="hint" role="status">
          {busy
            ? "Looking it up"
            : problem ||
              (works === null
                ? "A DOI is cited at once. Other words search Crossref, which lists most published articles and books."
                : works.length
                  ? `${works.length} ${works.length === 1 ? "work" : "works"} found. Choose the one to cite.`
                  : "Nothing found. Try fewer words, or the DOI.")}
        </p>
        {works && works.length > 0 && (
          <ul className="cite-works">
            {works.map((work) => (
              <li key={work.doi}>
                <button type="button" disabled={busy} onClick={() => cite(work)}>
                  <strong>{work.title}</strong>
                  <span className="muted">{[work.authors, work.year, work.journal].filter(Boolean).join(", ")}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>
    </Modal>
  );
}
