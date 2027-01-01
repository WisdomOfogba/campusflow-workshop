"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export type TaskFormState = { mode: "add"; courseId: string | null } | { mode: "edit"; taskId: string } | null;

type UiContextValue = {
  selectedTaskId: string | null;
  openTask: (taskId: string) => void;
  closeTask: () => void;
  taskForm: TaskFormState;
  openAddTask: (courseId?: string | null) => void;
  openEditTask: (taskId: string) => void;
  closeTaskForm: () => void;
  confirmDeleteTaskId: string | null;
  requestDelete: (taskId: string) => void;
  cancelDelete: () => void;
  announce: (message: string) => void;
  /** The element that should regain focus when the details view closes. */
  openerRef: RefObject<HTMLElement | null>;
};

const UiContext = createContext<UiContextValue | null>(null);

export function useUi(): UiContextValue {
  const value = useContext(UiContext);
  if (!value) throw new Error("useUi must be used inside <UiProvider>.");
  return value;
}

export function UiProvider({
  children,
  onRouteChange,
}: {
  children: ReactNode;
  onRouteChange?: (path: string) => void;
}) {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [taskForm, setTaskForm] = useState<TaskFormState>(null);
  const [confirmDeleteTaskId, setConfirmDeleteTaskId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const openerRef = useRef<HTMLElement | null>(null);
  const announceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((message: string) => {
    if (announceTimer.current) clearTimeout(announceTimer.current);
    // Clear first so repeating the same message (e.g. two deletions) is still announced.
    setAnnouncement("");
    announceTimer.current = setTimeout(() => setAnnouncement(message), 60);
  }, []);

  useEffect(() => {
    return () => {
      if (announceTimer.current) clearTimeout(announceTimer.current);
    };
  }, []);

  const openTask = useCallback((taskId: string) => {
    const active = document.activeElement;
    openerRef.current = active instanceof HTMLElement ? active : null;
    setSelectedTaskId(taskId);
  }, []);

  const closeTask = useCallback(() => {
    setSelectedTaskId(null);
    setConfirmDeleteTaskId(null);
  }, []);

  const openAddTask = useCallback((courseId: string | null = null) => {
    const active = document.activeElement;
    openerRef.current = active instanceof HTMLElement ? active : null;
    setTaskForm({ mode: "add", courseId });
  }, []);

  const openEditTask = useCallback((taskId: string) => {
    setTaskForm({ mode: "edit", taskId });
  }, []);

  const closeTaskForm = useCallback(() => setTaskForm(null), []);
  const requestDelete = useCallback((taskId: string) => setConfirmDeleteTaskId(taskId), []);
  const cancelDelete = useCallback(() => setConfirmDeleteTaskId(null), []);

  useEffect(() => {
    if (!onRouteChange) return;
    const handle = () => onRouteChange(window.location.pathname);
    window.addEventListener("popstate", handle);
    return () => window.removeEventListener("popstate", handle);
  }, [onRouteChange]);

  const value = useMemo<UiContextValue>(
    () => ({
      selectedTaskId,
      openTask,
      closeTask,
      taskForm,
      openAddTask,
      openEditTask,
      closeTaskForm,
      confirmDeleteTaskId,
      requestDelete,
      cancelDelete,
      announce,
      openerRef,
    }),
    [
      selectedTaskId,
      openTask,
      closeTask,
      taskForm,
      openAddTask,
      openEditTask,
      closeTaskForm,
      confirmDeleteTaskId,
      requestDelete,
      cancelDelete,
      announce,
    ],
  );

  return (
    <UiContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </UiContext.Provider>
  );
}

