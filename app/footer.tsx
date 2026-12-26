import Link from "next/link";
import { Brand } from "./brand";
export function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Link href="/" aria-label="FitLog home"><Brand /></Link>
      <p>© 2026 FitLog — Workout Library. Train hard, log honest.</p>
    </div>
  </footer>;
}
