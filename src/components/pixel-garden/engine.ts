/**
 * One requestAnimationFrame loop for all pixel art on the page. Tasks say whether they are visible
 * and whether they need another frame; the loop stops when none do, and while the tab is hidden.
 * Under reduced motion there is no loop and no pointer tracking: tasks draw once, static.
 */
export type Task = {
  /** Draw a frame. Return true if another frame is needed. */
  draw: (now: number, dt: number) => boolean;
  visible: () => boolean;
};

export const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, inside: false };

const tasks = new Set<Task>();
let frame = 0;
let last = 0;
let listening = false;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
}

export function canHover() {
  return typeof window !== "undefined" && (window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false);
}

export const dpr = () => Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, 2);

function loop(now: number) {
  frame = 0;
  if (document.hidden) return;
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
  last = now;
  let more = false;
  for (const task of tasks) {
    if (task.visible() && task.draw(now, dt)) more = true;
  }
  if (more) schedule();
  else last = 0;
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(loop);
}

export function wake() {
  if (!document.hidden && !prefersReducedMotion() && tasks.size > 0) schedule();
}

function onMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  pointer.vx = event.clientX - pointer.x;
  pointer.vy = event.clientY - pointer.y;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.inside = true;
  wake();
}
const onLeave = () => { pointer.inside = false; pointer.vx = pointer.vy = 0; wake(); };
const onVisibility = () => { last = 0; if (!document.hidden) wake(); };

export function register(task: Task) {
  tasks.add(task);
  if (!listening && !prefersReducedMotion()) {
    listening = true;
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
  }
  wake();
  return () => {
    tasks.delete(task);
    if (tasks.size === 0 && listening) {
      listening = false;
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
