import Link from "next/link";
import { ArrowUpRight, Clock3, Flame, Star } from "lucide-react";
import type { Workout } from "../lib/workouts";

export function WorkoutCard({ workout }: { workout: Workout }) {
  return <Link className="workout-card" href={`/workout/${workout.id}`}>
    <div className="card-image">
      {/* API images are served by the workout provider. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={workout.image} alt="" loading="lazy" />
      <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
    </div>
    <div className="card-body">
      <div className="tags">{workout.muscleGroups.map((group) => <span key={group}>{group}</span>)}</div>
      <h3>{workout.name}</h3>
      <p className="equipment">{workout.equipment}</p>
      <div className="card-stats">
        <span><Clock3 size={16} /> {workout.duration} min</span>
        <span><Flame size={16} /> {workout.caloriesBurned} kcal</span>
        <span><Star size={16} /> {workout.rating}</span>
      </div>
    </div>
  </Link>;
}

