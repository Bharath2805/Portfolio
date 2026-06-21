"use client";

import { Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import { Color, Group, MeshStandardMaterial, MathUtils, type Vector3Tuple } from "three";
import type { Machine } from "../../../content/portfolio";

type MachineUnitProps = {
  machine: Machine;
  index: number;
  position: Vector3Tuple;
  focused: boolean;
  booted: boolean;
  onSelect: () => void;
  htmlPortal: RefObject<HTMLElement>;
};

const idleColor = new Color("#3A4754");
const poweredColor = new Color("#F2A93B");

export function MachineUnit({
  machine,
  index,
  position,
  focused,
  booted,
  onSelect,
  htmlPortal,
}: MachineUnitProps) {
  const group = useRef<Group>(null);
  const bodyMaterial = useRef<MeshStandardMaterial>(null);
  const accentMaterial = useRef<MeshStandardMaterial>(null);
  const isResearch = machine.status === "research";

  useFrame((state, delta) => {
    const bootDelay = index * 0.1;
    const powered = booted && focused && !isResearch;
    const targetIntensity = powered ? 1.65 : booted ? 0.12 : 0;
    const targetColor = powered ? poweredColor : idleColor;

    if (bodyMaterial.current) {
      bodyMaterial.current.color.lerp(targetColor, delta * 4);
      bodyMaterial.current.emissive.lerp(targetColor, delta * 4);
      bodyMaterial.current.emissiveIntensity = MathUtils.lerp(
        bodyMaterial.current.emissiveIntensity,
        targetIntensity,
        Math.min(1, delta * 5),
      );
    }

    if (accentMaterial.current) {
      accentMaterial.current.emissiveIntensity = MathUtils.lerp(
        accentMaterial.current.emissiveIntensity,
        powered ? 2.2 : 0.05,
        Math.min(1, delta * 6),
      );
    }

    if (group.current) {
      const activation = booted ? 1 : Math.max(0, state.clock.elapsedTime - bootDelay);
      group.current.scale.y = MathUtils.lerp(
        group.current.scale.y,
        Math.min(1, 0.78 + activation * 0.22),
        Math.min(1, delta * 4),
      );
      group.current.position.y =
        position[1] + (isResearch ? 0 : Math.sin(state.clock.elapsedTime * 0.55 + index) * 0.035);
    }
  });

  return (
    <group
      ref={group}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerEnter={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerLeave={() => {
        document.body.style.cursor = "default";
      }}
    >
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.5, 0.45, 2.5]} />
        <meshStandardMaterial color="#11171C" metalness={0.55} roughness={0.55} />
      </mesh>

      {isResearch ? (
        <ResearchAssembly materialRef={bodyMaterial} />
      ) : (
        <>
          <RoundedBox args={[2.65, 2.5, 1.8]} radius={0.16} smoothness={3} position={[0, 1.08, 0]}>
            <meshStandardMaterial
              ref={bodyMaterial}
              color="#3A4754"
              emissive="#3A4754"
              emissiveIntensity={0.1}
              metalness={0.66}
              roughness={0.36}
            />
          </RoundedBox>
          <mesh position={[0, 1.2, 0.94]}>
            <boxGeometry args={[1.9, 0.74, 0.08]} />
            <meshStandardMaterial color="#10161A" metalness={0.4} roughness={0.6} />
          </mesh>
          <mesh position={[0, 1.2, 1]}>
            <planeGeometry args={[1.58, 0.45]} />
            <meshStandardMaterial
              ref={accentMaterial}
              color="#071411"
              emissive="#3FE0C5"
              emissiveIntensity={0.08}
              toneMapped={false}
            />
          </mesh>
          {[-0.68, 0, 0.68].map((x, lightIndex) => (
            <mesh key={x} position={[x, 2.05, 0.95]}>
              <sphereGeometry args={[0.095, 14, 14]} />
              <meshStandardMaterial
                color={lightIndex === 1 && focused ? "#F2A93B" : "#3FE0C5"}
                emissive={lightIndex === 1 && focused ? "#F2A93B" : "#3FE0C5"}
                emissiveIntensity={booted ? (focused ? 2.6 : 0.75) : 0}
                toneMapped={false}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.5, 0.98]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.33, 0.33, 0.12, 24]} />
            <meshStandardMaterial color="#252F38" metalness={0.74} roughness={0.28} />
          </mesh>
        </>
      )}

      <Html position={[0, 3.25, 0]} center distanceFactor={10} portal={htmlPortal}>
        <button
          className="machine-label focus-ring"
          data-focused={focused}
          data-research={isResearch}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelect();
          }}
        >
          <span>M-{String(index + 1).padStart(2, "0")}</span>
          <strong>{machine.name}</strong>
          <i>{isResearch ? "Sealed" : focused ? "Powered" : "Idle"}</i>
        </button>
      </Html>
    </group>
  );
}

function ResearchAssembly({
  materialRef,
}: {
  materialRef: React.RefObject<MeshStandardMaterial | null>;
}) {
  return (
    <group position={[0, 1, 0]}>
      {[-1.15, 1.15].map((x) =>
        [-0.72, 0.72].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0, z]}>
            <boxGeometry args={[0.09, 2.5, 0.09]} />
            <meshStandardMaterial color="#3A4754" metalness={0.5} roughness={0.6} />
          </mesh>
        )),
      )}
      {[-1.1, 0, 1.1].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[2.45, 0.08, 1.55]} />
          <meshStandardMaterial color="#3A4754" metalness={0.5} roughness={0.6} />
        </mesh>
      ))}
      <RoundedBox args={[1.75, 1.55, 1.15]} radius={0.08} smoothness={2}>
        <meshStandardMaterial
          ref={materialRef}
          color="#252E36"
          emissive="#3A4754"
          emissiveIntensity={0.08}
          metalness={0.5}
          roughness={0.48}
          wireframe
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.62]}>
        <boxGeometry args={[1.28, 0.42, 0.05]} />
        <meshStandardMaterial color="#11171C" metalness={0.35} roughness={0.7} />
      </mesh>
    </group>
  );
}
