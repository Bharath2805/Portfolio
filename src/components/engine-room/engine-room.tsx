"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { machines } from "../../../content/portfolio";
import { EngineErrorBoundary } from "@/components/engine-room/engine-error-boundary";
import { EngineScene } from "@/components/engine-room/engine-scene";
import { MachinePanel } from "@/components/engine-room/machine-panel";
import { usePortfolioStore } from "@/store/portfolio-store";

export function EngineRoom() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const htmlPortal = useRef<HTMLDivElement>(null!);
  const booted = usePortfolioStore((state) => state.booted);
  const focusedSlug = usePortfolioStore((state) => state.focusedSlug);
  const reducedMotion = usePortfolioStore((state) => state.reducedMotion);
  const setBooted = usePortfolioStore((state) => state.setBooted);
  const focusMachine = usePortfolioStore((state) => state.focusMachine);
  const clearFocus = usePortfolioStore((state) => state.clearFocus);

  useEffect(() => {
    if (reducedMotion) {
      setBooted(true);
      return;
    }

    setBooted(false);
    const timer = window.setTimeout(() => setBooted(true), 2350);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, setBooted]);

  const selectedMachine = machines.find((machine) => machine.slug === selectedSlug) ?? null;

  const selectMachine = (slug: string) => {
    focusMachine(slug);
    setSelectedSlug(slug);
  };

  return (
    <EngineErrorBoundary>
      <main id="main-content" className="engine-room">
        <div className="engine-hud" aria-hidden="true">
          <span>Scroll to trace the system</span>
          <span>
            <i /> Signal online
          </span>
        </div>

        {!booted ? (
          <div className="boot-overlay" role="status" aria-live="polite">
            <div className="boot-mark">
              <span />
              <span />
              <span />
            </div>
            <p>Initializing integration graph</p>
            <div className="boot-track">
              <span />
            </div>
          </div>
        ) : null}

        <div
          className="engine-canvas"
          aria-label="Interactive 3D automation engine room"
          role="region"
        >
          <Canvas
            camera={{ position: [0, 3.35, 13], fov: 49, near: 0.1, far: 120 }}
            dpr={[1, 1.75]}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: "high-performance",
            }}
          >
            <Suspense fallback={null}>
              <EngineScene
                selectedSlug={selectedSlug}
                onSelect={selectMachine}
                postprocessing={!reducedMotion}
                htmlPortal={htmlPortal}
              />
            </Suspense>
          </Canvas>
        </div>
        <div className="engine-html-layer" ref={htmlPortal} />

        <nav className="machine-navigator" aria-label="Engine room machines">
          {machines.map((machine, index) => (
            <button
              className="focus-ring"
              data-active={(selectedSlug ?? focusedSlug) === machine.slug}
              data-research={machine.status === "research"}
              key={machine.slug}
              type="button"
              onClick={() => selectMachine(machine.slug)}
              title={machine.name}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </nav>

        <MachinePanel
          machine={selectedMachine}
          onClose={() => {
            setSelectedSlug(null);
            clearFocus();
          }}
        />
      </main>
    </EngineErrorBoundary>
  );
}
