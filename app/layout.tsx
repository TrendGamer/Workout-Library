import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./navbar";
export const metadata: Metadata = { title: "FitLog | Workout Library", description: "A focused workout library and training companion." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}</body></html>;
}
