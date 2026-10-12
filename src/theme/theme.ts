// Applies the color tokens, text size, and motion preference to the page.
//
// Every color in the interface comes from tokens.json through CSS custom
// properties set here, so the contrast audit that reads the same file covers
// everything people see.

import tokens from "./tokens.json";
import type { Appearance, PaletteName, Settings } from "../lib/types";

type Mode = "light" | "dark";

const darkQuery = typeof window !== "undefined" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
const motionQuery = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

export function resolveMode(appearance: Appearance): Mode {
  if (appearance === "system") return darkQuery?.matches ? "dark" : "light";
  return appearance;
}

function cssName(key: string) {
  return `--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

export function applyTheme(settings: Pick<Settings, "appearance" | "palette" | "textSize" | "reduceMotion">) {
  const mode = resolveMode(settings.appearance);
  const root = document.documentElement;
  const values: Record<string, string> = {
    ...tokens.modes[mode],
    ...tokens.palettes[settings.palette][mode],
  };
  for (const [key, value] of Object.entries(values)) root.style.setProperty(cssName(key), value);
  root.dataset.mode = mode;
  root.dataset.palette = settings.palette;
  // The interface scales with the text size setting, so controls grow with
  // their labels instead of clipping them.
  root.style.fontSize = `${(settings.textSize / 100) * 14}px`;
  const reduce = settings.reduceMotion || Boolean(motionQuery?.matches);
  root.dataset.motion = reduce ? "reduce" : "full";
  root.style.colorScheme = mode;
}

export function plotColors(palette: PaletteName): string[] {
  return tokens.plotColors[palette];
}

/** Calls `listener` when the system switches between light and dark. */
export function watchSystemAppearance(listener: () => void): () => void {
  darkQuery?.addEventListener("change", listener);
  motionQuery?.addEventListener("change", listener);
  return () => {
    darkQuery?.removeEventListener("change", listener);
    motionQuery?.removeEventListener("change", listener);
  };
}
