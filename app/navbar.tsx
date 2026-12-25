"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell } from "lucide-react";
function Brand() {
  return <span className="brand"><span className="brand-mark"><Dumbbell size={23} strokeWidth={2.7} /></span><span>FIT<span className="accent">LOG</span></span></span>;
}
export function Navbar() {
  const path = usePathname();
  return <header className="site-header"><nav className="nav-inner" aria-label="Main navigation">
    <Link href="/" aria-label="FitLog home"><Brand /></Link>
    <div className="nav-links">
      <Link className={path === "/" ? "nav-link active" : "nav-link"} href="/" aria-current={path === "/" ? "page" : undefined}>Workout</Link>
      <Link className={path === "/my-plan" ? "nav-link active" : "nav-link"} href="/my-plan" aria-current={path === "/my-plan" ? "page" : undefined}>My Plan</Link>
    </div>
    <div className="badges"><Link className="badge plan" href="/my-plan">Plan <b>0</b></Link><Link className="badge saved" href="/my-plan?tab=saved">Saved <b>0</b></Link></div>
  </nav></header>;
}
