// The tour: a few steps that name the parts of the workspace while the
// example project is open behind them. As in Chenoot, it is a card in a
// corner rather than a spotlight. A spotlight has to know where every part
// sits on screen, which breaks with exactly the layout changes it is meant
// to explain, while a card names what is there and leaves the workspace in
// full view and usable behind it, so each step can be tried as it is read.
// It runs only when asked for, from Help or the opening screen.

import { setTour } from "../lib/app";
import { keyLabel } from "../lib/commands";
import { useStore } from "../lib/store";
import { CloseIcon } from "./Icons";

type Step = { title: string; body: () => string };

const STEPS: Step[] = [
  {
    title: "Two surfaces",
    body: () =>
      "The script is on the left and the canvas is on the right. Everything R makes shows on the canvas's stage, one output at a time, as large as it fits, and every output stays in the timeline under it. The example project's scripts are in the sidebar.",
  },
  {
    title: "Run a line",
    body: () =>
      `Click in the script and press ${keyLabel("⌘↩")}. The statement under the cursor runs, and its output takes the stage, naming its line. Move the cursor back onto a line and its output comes back. ${keyLabel("⇧⌘↩")} runs the whole file.`,
  },
  {
    title: "Plots that fill the stage",
    body: () => "A plot fills the stage. Press it to see it full size, Pin it to compare it with the next one, and Export it at the size a slide or a journal needs. Every plot is a press away in the timeline. Try 03-plots.R.",
  },
  {
    title: "Type R at the bottom",
    body: () => "The box at the foot of the canvas runs anything you type when you press Return. Up brings back what you typed before, and ?mean opens the help for mean.",
  },
  {
    title: "Objects along the top",
    body: () => "Each object you make becomes a chip along the top of the canvas. A data frame opens in the data viewer. The buttons beside them open R help, Packages, History, and the Assistant over the canvas.",
  },
  {
    title: "Find anything",
    body: () => `The search in the title bar, or ${keyLabel("⌘K")}, finds every command by name and looks up any function in R help. Help, beside it, explains the app itself.`,
  },
  {
    title: "An R for each project",
    body: () =>
      "The pill at the top right names the R this script runs in. Each project has its own, and a script outside any project gets one of its own, so work never runs in the wrong place. Home shows the opening screen without closing anything.",
  },
];

export function Tour() {
  const step = useStore((state) => state.ui.tour);
  if (step === null) return null;
  const current = STEPS[Math.min(step, STEPS.length - 1)];
  const last = step >= STEPS.length - 1;
  return (
    <aside className="tour" aria-label="Tour" aria-live="polite">
      <header className="tour-head">
        <span className="eyebrow">
          {step + 1} of {STEPS.length}
        </span>
        <button type="button" className="icon-button" aria-label="End the tour" title="End the tour" onClick={() => setTour(null)}>
          <CloseIcon size={13} />
        </button>
      </header>
      <h2>{current.title}</h2>
      <p>{current.body()}</p>
      <div className="tour-actions">
        {step > 0 && (
          <button type="button" className="button quiet" onClick={() => setTour(step - 1)}>
            Back
          </button>
        )}
        <button type="button" className="button primary push-end" onClick={() => setTour(last ? null : step + 1)}>
          {last ? "Done" : "Next"}
        </button>
      </div>
    </aside>
  );
}
