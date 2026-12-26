import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { TrainingProvider } from "./training-provider";
export const metadata: Metadata = { title: "FitLog | Workout Library", description: "A focused workout library and training companion." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><TrainingProvider><a className="skip-link" href="#main-content">Skip to content</a><Navbar />{children}<Footer /></TrainingProvider></body></html>;
}


