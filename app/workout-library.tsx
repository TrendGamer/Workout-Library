"use client";
import { useEffect, useState } from "react";
import { ChevronDown, LoaderCircle, RefreshCw } from "lucide-react";
import type { Workout } from "../lib/workouts";
import { WorkoutCard } from "./workout-card";

type SortOption = "duration" | "calories" | "rating";

export function WorkoutLibrary() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [sort, setSort] = useState<SortOption>("duration");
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

  const sorted = [...workouts].sort((a, b) => {
    const difference = sort === "duration" ? a.duration - b.duration
      : sort === "calories" ? b.caloriesBurned - a.caloriesBurned
      : b.rating - a.rating;
    return difference || a.id - b.id;
  });

  return <>
    <div className="library-toolbar">
      <label className="sort-control">
        <span>Sort By</span>
        <span className="sort-select">
          <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}>
            <option value="duration">Duration</option>
            <option value="calories">Calories</option>
            <option value="rating">Rating</option>
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </label>
    </div>
    {status === "loading" ? <div className="pending" role="status"><LoaderCircle className="spin" size={22} /> Loading workouts…</div>
      : status === "error" ? <div className="pending" role="alert">
        <span>Could not load workouts.</span>
        <button className="retry" onClick={() => { setStatus("loading"); setAttempt(attempt + 1); }}><RefreshCw size={16} /> Retry</button>
      </div>
      : <div className="workout-grid">{sorted.map((workout) => <WorkoutCard key={workout.id} workout={workout} />)}</div>}
  </>;
}
