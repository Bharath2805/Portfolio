"use client";

import { Grid, ScrollControls, useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useMemo, type RefObject } from "react";
import { Vector3 } from "three";
import { machines } from "../../../content/portfolio";
import { usePortfolioStore } from "@/store/portfolio-store";
import { AmbientParticles } from "@/components/engine-room/ambient-particles";
import { Conduit } from "@/components/engine-room/conduit";
import { ConsoleUnit } from "@/components/engine-room/console-unit";
import { MachineUnit } from "@/components/engine-room/machine-unit";
import { consolePosition, machinePositions } from "@/components/engine-room/scene-layout";

type EngineSceneProps = {
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  postprocessing: boolean;
  htmlPortal: RefObject<HTMLElement>;
};

export function EngineScene({
  selectedSlug,
  onSelect,
  postprocessing,
  htmlPortal,
}: EngineSceneProps) {
  const booted = usePortfolioStore((state) => state.booted);
  const focusedSlug = usePortfolioStore((state) => state.focusedSlug);

  return (
    <>
      <color attach="background" args={["#0E1216"]} />
      <fog attach="fog" args={["#0E1216", 13, 48]} />
      <ambientLight intensity={0.35} color="#8A93A0" />
      <hemisphereLight args={["#3FE0C5", "#0E1216", 0.32]} />
      <pointLight position={[0, 5, 4]} intensity={9} distance={18} color="#F2A93B" />

      <ScrollControls pages={8.5} damping={0.16} distance={1}>
        <CameraRig selectedSlug={selectedSlug} />
      </ScrollControls>

      <Grid
        position={[0, -0.62, -26]}
        args={[24, 72]}
        cellSize={1}
        cellThickness={0.35}
        cellColor="#29343E"
        sectionSize={7}
        sectionThickness={0.7}
        sectionColor="#3A4754"
        fadeDistance={42}
        fadeStrength={1}
        infiniteGrid={false}
      />
      <ConsoleUnit position={consolePosition} booted={booted} htmlPortal={htmlPortal} />

      {machines.map((machine, index) => {
        const focused = (selectedSlug ?? focusedSlug) === machine.slug;
        return (
          <MachineUnit
            machine={machine}
            index={index}
            position={machinePositions[index]}
            focused={focused}
            booted={booted}
            onSelect={() => onSelect(machine.slug)}
            htmlPortal={htmlPortal}
            key={machine.slug}
          />
        );
      })}

      {machines.map((machine, index) => (
        <Conduit
          start={consolePosition}
          end={machinePositions[index]}
          label={`Console → ${machine.name}`}
          index={index}
          active={(selectedSlug ?? focusedSlug) === machine.slug}
          booted={booted}
          htmlPortal={htmlPortal}
          key={machine.slug}
        />
      ))}
      <AmbientParticles count={postprocessing ? 120 : 60} />

      {postprocessing ? (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.8} luminanceThreshold={0.72} luminanceSmoothing={0.22} mipmapBlur />
          <Vignette eskil={false} offset={0.2} darkness={0.65} />
        </EffectComposer>
      ) : null}
    </>
  );
}

function CameraRig({ selectedSlug }: { selectedSlug: string | null }) {
  const scroll = useScroll();
  const { camera } = useThree();
  const target = useMemo(() => new Vector3(), []);
  const lookTarget = useMemo(() => new Vector3(), []);

  useFrame((_, delta) => {
    const offset = scroll.offset;
    const selectedIndex = selectedSlug
      ? machines.findIndex((machine) => machine.slug === selectedSlug)
      : -1;
    const selectedPosition = selectedIndex >= 0 ? machinePositions[selectedIndex] : null;
    const z = selectedPosition ? selectedPosition[2] + 10.5 : 13 - offset * 66;
    const x = selectedPosition ? selectedPosition[0] * 0.34 : Math.sin(offset * Math.PI * 5) * 0.55;
    const y = selectedPosition ? 3.35 : 3.35 + Math.sin(offset * Math.PI * 2) * 0.24;

    target.set(x, y, z);
    camera.position.lerp(target, 1 - Math.exp(-delta * 4.5));
    lookTarget.set(x * 0.3, 0.8, z - 9);
    camera.lookAt(lookTarget);

    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    machinePositions.forEach((position, index) => {
      const distance = Math.abs(camera.position.z - (position[2] + 10.5));
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    const slug = selectedSlug ?? machines[nearestIndex].slug;
    const current = usePortfolioStore.getState().focusedSlug;
    if (current !== slug) {
      usePortfolioStore.getState().focusMachine(slug);
    }
  });

  return null;
}
