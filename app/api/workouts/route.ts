import { getWorkouts } from "../../../lib/workouts";

export async function GET() {
  try {
    return Response.json(await getWorkouts());
  } catch {
    return Response.json({ error: "Unable to load workouts." }, { status: 503 });
  }
}

