import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return <main id="main-content" className="container simple-page"><div className="section-label"><span /> 404</div>
    <h1>PAGE NOT FOUND</h1><p>That page or workout could not be found.</p>
    <Link className="cta" href="/"><ArrowLeft size={18} /> BACK TO WORKOUTS</Link>
  </main>;
}

