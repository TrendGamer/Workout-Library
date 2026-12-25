import Image from "next/image";
import { ArrowDownRight, MoveDown } from "lucide-react";
export default function Home() {
  return <main className="container">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><span /> WORKOUT LIBRARY</div>
        <h1 id="hero-title">TRAIN WITH INTENT.<br /><em>LOG EVERY SET.</em></h1>
        <p>FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today's plan, and watch the week's work add up.</p>
        <a className="cta" href="#library">BROWSE WORKOUTS <MoveDown size={19} strokeWidth={2.6} /></a>
      </div>
      <div className="hero-art"><Image src="/training-plates.svg" alt="Illustration of a loaded barbell on a dark training floor" fill priority unoptimized /></div>
    </section>
    <section id="library" className="library" aria-labelledby="library-title">
      <div className="section-label"><span /> TRAINING COLLECTION</div>
      <h2 id="library-title">THE LIBRARY</h2>
      <p>Twelve lifts covering every major muscle group.</p>
      <div className="pending"><ArrowDownRight size={22} /><span>Workout collection coming in the next update.</span></div>
    </section>
  </main>;
}
