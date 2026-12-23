"use client";

import { useCallback, useSyncExternalStore } from "react";
import BackgroundGrid, { type GridVariant } from "./background-grid";
import styles from "./bg-grid.module.css";

const STORAGE_KEY = "bg-grid";
const VARIANTS: { value: GridVariant; label: string }[] = [
  { value: "hex", label: "Hex" },
  { value: "penrose", label: "Penrose" },
];

const isVariant = (value: string | null): value is GridVariant => value === "hex" || value === "penrose";

/**
 * Variant resolution order: the ?grid= query param, then the localStorage
 * key "bg-grid", then "penrose". Pure so it can be unit tested.
 */
export function resolveGridVariant(search: string, stored: string | null): GridVariant {
  try {
    const param = new URLSearchParams(search).get("grid");
    if (isVariant(param)) return param;
  } catch {
    // ignore malformed search strings
  }
  if (isVariant(stored)) return stored;
  return "penrose";
}

/*
 * The variant lives in an external store (window.location + localStorage) so
 * it is read on the client without useSearchParams and without a Suspense
 * boundary; the server snapshot is "hex".
 */
const listeners = new Set<() => void>();

function readStored(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): GridVariant {
  return resolveGridVariant(window.location.search, readStored());
}

function getServerSnapshot(): GridVariant {
  return "penrose";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * Site-wide background: the Penrose grid only, with no visible UI. Hex and the
 * variant toggle exist only on /bg-lab (see LabGridSwitcher).
 */
export function GridSwitcher() {
  return <BackgroundGrid variant="penrose" />;
}

/**
 * /bg-lab only: renders the interactive background plus a floating segmented
 * control. The choice comes from ?grid=hex|penrose, else localStorage
 * "bg-grid", else "penrose"; picking an option persists it to localStorage.
 */
export function LabGridSwitcher() {
  const variant = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const choose = useCallback((next: GridVariant) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode etc.) — the choice still applies for this visit
    }
    for (const listener of listeners) listener();
  }, []);

  return (
    <>
      <BackgroundGrid variant={variant} />
      <div className={styles.switcher} role="radiogroup" aria-label="Background grid">
        {VARIANTS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={variant === option.value}
            className={styles.option}
            onClick={() => choose(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </>
  );
}
