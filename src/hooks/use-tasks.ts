"use client";

import { useSyncExternalStore } from "react";
import { taskStore } from "@/lib/task-store";

/** Subscribe to the shared task store. Returns the loading snapshot during SSR. */
export function useTasks() {
  return useSyncExternalStore(taskStore.subscribe, taskStore.getSnapshot, taskStore.getServerSnapshot);
}
