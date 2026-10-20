// A small menu that opens from a button: it closes on Escape or a click
// outside, gives focus back to its button, and moves between its items
// with the arrow keys, as native menus do.

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";

/** Closes a popover on Escape or a click outside it, returning focus to
 * the button that opened it. */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      const outside = event instanceof MouseEvent && !box.current?.contains(event.target as Node);
      const escape = event instanceof KeyboardEvent && event.key === "Escape";
      if (outside || escape) {
        setOpen(false);
        if (escape) box.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return { open, setOpen, box };
}

/** Moves focus among a menu's items with the arrow keys, as native menus do. */
function menuKeys(event: ReactKeyboardEvent<HTMLElement>) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[role^=menuitem]")];
  const index = items.indexOf(document.activeElement as HTMLElement);
  const next = event.key === "ArrowDown" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
  items[next]?.focus();
}

export function Popover({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="menu" aria-label={label} className={`popover ${className}`} onKeyDown={menuKeys}>
      {children}
    </div>
  );
}
