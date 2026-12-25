"use client";
import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { CheckCircle2, X } from "lucide-react";
import { getServerSnapshot, getSnapshot, parseTraining, subscribe, updateTraining, type TrainingState } from "../lib/training-store";

type TrainingContext = {
  state: TrainingState;
  addPlan: (id: number) => void;
  save: (id: number) => void;
  remove: (id: number, list: "plan" | "saved") => void;
  toggleDone: (id: number) => void;
};
const Context = createContext<TrainingContext | null>(null);
export function useTraining() {
  const value = useContext(Context);
  if (!value) throw new Error("Training provider is missing");
  return value;
}
export function TrainingProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const state = useMemo(() => parseTraining(raw), [raw]);
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);
  function notify(message: string) { setToast({ message, id: Date.now() }); }
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function change(fn: (s: TrainingState) => TrainingState, message: string) {
    try { updateTraining(fn); notify(message); }
    catch { notify("Could not save changes on this device."); }
  }
  function addPlan(id: number) {
    const current = parseTraining(getSnapshot());
    if (current.plan.includes(id)) { notify("Already in today's plan."); return; }
    if (current.plan.length >= 5) { notify("Today's plan is limited to five lifts."); return; }
    change((s) => ({ ...s, plan: [...s.plan, id] }), "Added to today's plan.");
  }
  function save(id: number) {
    if (parseTraining(getSnapshot()).saved.includes(id)) { notify("Already saved for later."); return; }
    change((s) => ({ ...s, saved: [...s.saved, id] }), "Saved for later.");
  }
  function remove(id: number, list: "plan" | "saved") {
    change((s) => ({ ...s, [list]: s[list].filter((item) => item !== id),
      done: list === "plan" ? s.done.filter((item) => item !== id) : s.done }), "Workout removed.");
  }
  function toggleDone(id: number) {
    const done = parseTraining(getSnapshot()).done.includes(id);
    change((s) => s.plan.includes(id) ? { ...s, done: done ? s.done.filter((item) => item !== id) : [...s.done, id] } : s,
      done ? "Workout marked as pending." : "Workout marked as done.");
  }
  return <Context.Provider value={{ state, addPlan, save, remove, toggleDone }}>
    {children}
    {toast && <div className="toast" role="status"><CheckCircle2 size={19} /><span>{toast.message}</span>
      <button aria-label="Dismiss notification" onClick={() => setToast(null)}><X size={16} /></button></div>}
  </Context.Provider>;
}
