"use client";
export default function WorkoutError({ reset }: { error: Error; reset: () => void }) {
  return <main id="main-content" className="container detail-page"><div className="pending" role="alert">
    <span>Could not load this workout.</span><button className="retry" onClick={reset}>Try again</button>
  </div></main>;
}

