"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import type { TaskGroupKey } from "@/lib/tasks";

/**
 * Remembers tasks ticked off on the current page so they can finish their animation
 * in place before the user navigates away. The map clears when the route is hidden.
 */
export function useKeptInPlace() {
  const [kept, setKept] = useState<Record<string, TaskGroupKey>>({});

  useLayoutEffect(() => {
    return () => setKept({});
  }, []);

  const keep = useCallback((taskId: string, group: TaskGroupKey) => {
    setKept((current) => (current[taskId] ? current : { ...current, [taskId]: group }));
  }, []);

  const release = useCallback((taskId: string) => {
    setKept((current) => {
      if (!(taskId in current)) return current;
      const next = { ...current };
      delete next[taskId];
      return next;
    });
  }, []);

  return { kept, keep, release };
}
