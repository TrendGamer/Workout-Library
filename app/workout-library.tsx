"use client";
import { useEffect, useState } from "react";
import { LoaderCircle, RefreshCw } from "lucide-react";
import type { Workout } from "../lib/workouts";
import { WorkoutCard } from "./workout-card";

export function WorkoutLibrary() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/workouts", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json() as Promise<Workout[]>;
      })
      .then((data) => { setWorkouts(data); setStatus("ready"); })
      .catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [attempt]);

  if (status === "loading") return <div className="pending" role="status"><LoaderCircle className="spin" size={22} /> Loading workouts…</div>;
  if (status === "error") return <div className="pending" role="alert">
    <span>Could not load workouts.</span>
    <button className="retry" onClick={() => { setStatus("loading"); setAttempt(attempt + 1); }}><RefreshCw size={16} /> Retry</button>
  </div>;
  return <div className="workout-grid">{workouts.map((workout) => <WorkoutCard key={workout.id} workout={workout} />)}</div>;
}

