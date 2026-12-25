"use client";
import { Bookmark, CalendarPlus, Check } from "lucide-react";
import { useTraining } from "./training-provider";
export function WorkoutActions({ id }: { id: number }) {
  const { state, addPlan, save } = useTraining();
  const planned = state.plan.includes(id);
  const saved = state.saved.includes(id);
  const full = state.plan.length >= 5;
  return <div className="detail-actions">
    <button className="cta" onClick={() => addPlan(id)} disabled={planned || full}>
      {planned ? <Check size={18} /> : <CalendarPlus size={18} />}
      {planned ? "In today's plan" : full ? "Plan is full" : "Add to today's plan"}
    </button>
    <button className="secondary-action" onClick={() => save(id)} disabled={saved}>
      {saved ? <Check size={18} /> : <Bookmark size={18} />}{saved ? "Saved for later" : "Save for later"}
    </button>
  </div>;
}
