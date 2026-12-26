import Image from "next/image";
import { MoveDown } from "lucide-react";
import { WorkoutLibrary } from "./workout-library";
export default function Home() {
  return <main id="main-content" className="container">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><span /> WORKOUT LIBRARY</div>
        <h1 id="hero-title">TRAIN WITH INTENT.<br /><em>LOG EVERY SET.</em></h1>
        <p>FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today's plan, and watch the week's work add up.</p>
        <a className="cta" href="#library">BROWSE WORKOUTS <MoveDown size={19} strokeWidth={2.6} /></a>
      </div>
      <div className="hero-art"><Image src="/banner.png" alt="Anatomical illustration of an athlete using a gym machine" sizes="(max-width: 760px) 100vw, 46vw" fill priority unoptimized /></div>
    </section>
    <section id="library" className="library" aria-labelledby="library-title">
      <div className="section-label"><span /> TRAINING COLLECTION</div>
      <h2 id="library-title">THE LIBRARY</h2>
      <p>Twelve lifts covering every major muscle group.</p>
      <WorkoutLibrary />
    </section>
  </main>;
}



