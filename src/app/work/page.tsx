import type { Metadata } from "next";
import { WorkShowcase } from "@/components/work-showcase";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Automation, AI, browser workflows, multi-agent systems, and practical machine learning projects.",
  openGraph: {
    title: "Work",
    description:
      "Automation, AI, browser workflows, multi-agent systems, and practical machine learning projects.",
  },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="page-shell interior-page">
      <header className="page-intro">
        <p className="eyebrow">Machine directory / 08 units</p>
        <h1>Work built to move.</h1>
        <p>
          Practical systems for the places where manual work, disconnected tools, and scattered
          information slow people down.
        </p>
      </header>
      <WorkShowcase />
    </main>
  );
}
