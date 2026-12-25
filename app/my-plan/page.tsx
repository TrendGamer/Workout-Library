import { Suspense } from "react";
import { PlanDashboard } from "./plan-dashboard";
export default function MyPlan() {
  return <Suspense fallback={<main className="container simple-page"><div className="pending" role="status">Loading workouts…</div></main>}>
    <PlanDashboard />
  </Suspense>;
}
