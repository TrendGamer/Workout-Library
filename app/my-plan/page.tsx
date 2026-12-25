import Link from "next/link";
export default function MyPlan() {
  return <main className="container simple-page"><div className="section-label"><span /> TRAINING LOG</div><h1>MY PLAN</h1><p>Cap of five lifts for today. Finish them, then load more.</p><div className="pending">Plan tracking is coming in a future update.</div><Link className="cta" href="/">BACK TO WORKOUTS</Link></main>;
}
