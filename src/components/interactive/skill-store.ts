"use client";

import { useSyncExternalStore } from "react";
import type { ActiveSkill } from "./skill-links";

/* A tiny external store: the chip sets the active skill, project rows read it. No provider needed. */

let active: ActiveSkill = null;
const listeners = new Set<() => void>();

export function setActiveSkill(next: ActiveSkill) {
  if (active?.name === next?.name) return;
  active = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActiveSkill(): ActiveSkill {
  return useSyncExternalStore(subscribe, () => active, () => null);
}
