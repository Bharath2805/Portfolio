"use client";

import { useEffect, useRef } from "react";
import { usePortfolioStore } from "@/store/portfolio-store";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function CapabilityGate() {
  const setMode = usePortfolioStore((state) => state.setMode);
  const setReducedMotion = usePortfolioStore((state) => state.setReducedMotion);
  const setCanImmerse = usePortfolioStore((state) => state.setCanImmerse);
  const initialized = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const update = () => {
      const nav = navigator as NavigatorWithMemory;
      const lowPower =
        (nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 4) ||
        (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4);
      const reducedMotion = motionQuery.matches;
      const canImmerse = !mobileQuery.matches && !reducedMotion && !lowPower && supportsWebGL();

      setReducedMotion(reducedMotion);
      setCanImmerse(canImmerse);
      if (!initialized.current) {
        setMode(canImmerse ? "immersive" : "fast");
        initialized.current = true;
      } else if (!canImmerse) {
        setMode("fast");
      }
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, [setCanImmerse, setMode, setReducedMotion]);

  return null;
}
