"use client";

import { useSyncExternalStore } from "react";

let nowMs = 0;
let interval: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function emit() {
  nowMs = Date.now();
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (nowMs === 0) nowMs = Date.now();
  if (interval === null) {
    interval = setInterval(emit, 30_000);
  }
  // The snapshot changed from the server value, so notify after subscribing.
  queueMicrotask(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && interval !== null) {
      clearInterval(interval);
      interval = null;
    }
  };
}

function getSnapshot(): number {
  return nowMs;
}

function getServerSnapshot(): number {
  return 0;
}

/** Current time in milliseconds, refreshed every 30 seconds. Returns 0 during SSR. */
export function useClockMs(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
