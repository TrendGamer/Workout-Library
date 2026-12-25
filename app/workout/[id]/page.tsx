import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, CalendarPlus, ClipboardList } from "lucide-react";
import { getWorkouts } from "../../../lib/workouts";

export default async function WorkoutDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const workouts = await getWorkouts();
  const workout = workouts.find((item) => item.id === Number(id));
  if (!workout) notFound();

  const specs = [
    ["Equipment", workout.equipment],
    ["Difficulty", workout.difficulty],
    ["Sets", workout.sets],
    ["Reps", workout.reps],
    ["Duration", `${workout.duration} min`],
    ["Calories", `${workout.caloriesBurned} kcal`],
    ["Rating", workout.rating],
  ];
  return <main className="container detail-page">
    <Link className="back-link" href="/#library"><ArrowLeft size={17} /> Back to library</Link>
    <div className="detail-layout">
      <div className="detail-visual">
        {/* Workout illustration supplied by the API. */}
        <img src={workout.image} alt={`${workout.name} illustration`} />
      </div>
      <article className="detail-info">
        <div className="tags">{workout.muscleGroups.map((group) => <span key={group}>{group}</span>)}</div>
        <h1>{workout.name}</h1>
        <p className="detail-description">{workout.description}</p>
        <section className="spec-panel" aria-labelledby="spec-title">
          <h2 id="spec-title">KEY SPECS</h2>
          <dl>{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section className="instructions" aria-labelledby="instructions-title">
          <h2 id="instructions-title"><ClipboardList size={20} /> INSTRUCTIONS</h2>
          <ol>{workout.instructions.map((step, index) => <li key={index}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol>
        </section>
        <div className="detail-actions">
          <button className="cta" disabled><CalendarPlus size={18} /> Add to today's plan</button>
          <button className="secondary-action" disabled><Bookmark size={18} /> Save for later</button>
        </div>
        <p className="action-note">Plan and save actions will be enabled in the next update.</p>
      </article>
    </div>
  </main>;
}
