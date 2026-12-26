"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Activity, Check, Clock3, Dumbbell, Flame, LoaderCircle, Star, X } from "lucide-react";
import { useTraining } from "../training-provider";
import type { Workout } from "../../lib/workouts";

export function PlanDashboard() {
  const { state, remove, toggleDone } = useTraining();
  const router = useRouter();
  const params = useSearchParams();
  const tab = params.get("tab") === "saved" ? "saved" : "plan";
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

  const findWorkout = (id: number) => workouts.find((workout) => workout.id === id);
  const planned = state.plan.map(findWorkout).filter((item): item is Workout => !!item);
  const listed = state[tab].map(findWorkout).filter((item): item is Workout => !!item);
  const metrics = [
    { label: "Exercises", value: planned.length, icon: Dumbbell },
    { label: "Minutes", value: planned.reduce((sum, item) => sum + item.duration, 0), icon: Clock3 },
    { label: "Calories", value: planned.reduce((sum, item) => sum + item.caloriesBurned, 0), icon: Flame },
  ];
  function selectTab(next: "plan" | "saved") {
    router.replace(next === "saved" ? "/my-plan?tab=saved" : "/my-plan", { scroll: false });
  }
  return <main id="main-content" className="container simple-page plan-page">
    <div className="section-label"><span /> TRAINING LOG</div>
    <h1>MY PLAN</h1>
    <p>Cap of five lifts for today. Finish them, then load more.</p>
    <div className="metric-grid">
      {metrics.map(({ label, value, icon: Icon }) => <div className="metric-card" key={label}>
        <span className="metric-icon"><Icon size={21} /></span><div><span>{label}</span><strong>{value}</strong></div>
      </div>)}
    </div>
    <div className="plan-tabs" aria-label="Workout lists">
      <button className={tab === "plan" ? "selected" : ""} aria-pressed={tab === "plan"} onClick={() => selectTab("plan")}>Today's Plan</button>
      <button className={tab === "saved" ? "selected" : ""} aria-pressed={tab === "saved"} onClick={() => selectTab("saved")}>Saved</button>
    </div>
    {status === "loading" ? <div className="pending" role="status"><LoaderCircle className="spin" size={22} /> Loading workouts…</div>
      : status === "error" ? <div className="pending" role="alert">Could not load workouts. <button className="retry" onClick={() => { setStatus("loading"); setAttempt(attempt + 1); }}>Retry</button></div>
      : listed.length === 0 ? <section className="empty-plan">
        <Activity size={28} /><h2>NOTHING HERE YET</h2>
        <p>Browse the library and add a lift to get today moving.</p>
        <Link className="cta" href="/">Go to workouts</Link>
      </section>
      : <div className="plan-list">{listed.map((workout) => {
        const done = tab === "plan" && state.done.includes(workout.id);
        return <article className="plan-item" key={workout.id}>
          <img src={workout.image} alt="" />
          <div className="plan-item-info"><h2>{workout.name} {done && <span className="done-label">Done</span>}</h2>
            <p>{workout.equipment}</p>
            <div className="card-stats"><span><Clock3 size={15} /> {workout.duration} min</span>
              <span><Flame size={15} /> {workout.caloriesBurned} kcal</span><span><Star size={15} /> {workout.rating}</span></div>
          </div>
          <div className="plan-item-actions">
            <Link className="secondary-action" href={`/workout/${workout.id}`}>View Details</Link>
            {tab === "plan" && <button className="secondary-action" onClick={() => toggleDone(workout.id)}><Check size={16} /> {done ? "Mark pending" : "Mark as Done"}</button>}
            <button className="remove-workout" aria-label={`Remove ${workout.name}`} onClick={() => remove(workout.id, tab)}><X size={18} /></button>
          </div>
        </article>;
      })}</div>}
  </main>;
}

