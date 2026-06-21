"use client";

import dynamic from "next/dynamic";
import { FastHome } from "@/components/fast-home";
import { usePortfolioStore } from "@/store/portfolio-store";

const EngineRoom = dynamic(
  () => import("@/components/engine-room/engine-room").then((module) => module.EngineRoom),
  {
    ssr: false,
    loading: () => (
      <main id="main-content" className="engine-loading" aria-live="polite">
        <span className="loading-signal" aria-hidden="true" />
        Initializing engine room…
      </main>
    ),
  },
);

export function HomeExperience() {
  const mode = usePortfolioStore((state) => state.mode);

  return mode === "immersive" ? <EngineRoom /> : <FastHome />;
}
