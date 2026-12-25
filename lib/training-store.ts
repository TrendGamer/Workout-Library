export type TrainingState = { plan: number[]; saved: number[]; done: number[] };
const key = "fitlog-training-v1";
const empty: TrainingState = { plan: [], saved: [], done: [] };
const emptySnapshot = JSON.stringify(empty);

export function getServerSnapshot() { return emptySnapshot; }
export function getSnapshot() {
  try { return localStorage.getItem(key) ?? emptySnapshot; }
  catch { return emptySnapshot; }
}
export function parseTraining(raw: string): TrainingState {
  try {
    const data = JSON.parse(raw);
    const ids = (value: unknown): number[] => Array.isArray(value)
      ? [...new Set(value.filter((id): id is number => Number.isInteger(id) && id > 0))] : [];
    const plan = ids(data.plan).slice(0, 5);
    return { plan, saved: ids(data.saved), done: ids(data.done).filter((id) => plan.includes(id)) };
  } catch { return { ...empty }; }
}
export function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("fitlog-change", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("fitlog-change", listener);
  };
}
export function updateTraining(change: (state: TrainingState) => TrainingState) {
  const next = change(parseTraining(getSnapshot()));
  localStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event("fitlog-change"));
}
