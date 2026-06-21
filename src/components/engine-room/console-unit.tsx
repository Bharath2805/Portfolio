"use client";

import { Html, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useState, type RefObject } from "react";
import { profile } from "../../../content/portfolio";
import type { Vector3Tuple } from "three";

export function ConsoleUnit({
  position,
  booted,
  htmlPortal,
}: {
  position: Vector3Tuple;
  booted: boolean;
  htmlPortal: RefObject<HTMLElement>;
}) {
  const fullText = useMemo(() => `${profile.name}\n${profile.title}\nSignal graph: ready`, []);
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    if (booted) {
      return;
    }

    let cursor = 0;
    const timer = window.setInterval(() => {
      cursor += 1;
      setVisibleText(fullText.slice(0, cursor));
      if (cursor >= fullText.length) {
        window.clearInterval(timer);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [booted, fullText]);

  return (
    <group position={position}>
      <RoundedBox args={[4.4, 0.38, 2.8]} radius={0.12} smoothness={3}>
        <meshStandardMaterial color="#161C22" metalness={0.64} roughness={0.34} />
      </RoundedBox>
      <RoundedBox
        args={[3.8, 2.2, 0.32]}
        radius={0.1}
        smoothness={3}
        position={[0, 1.3, -0.55]}
        rotation={[-0.14, 0, 0]}
      >
        <meshStandardMaterial color="#1C242C" metalness={0.5} roughness={0.38} />
      </RoundedBox>
      <mesh position={[0, 1.32, -0.35]} rotation={[-0.14, 0, 0]}>
        <planeGeometry args={[3.35, 1.66]} />
        <meshStandardMaterial
          color="#071411"
          emissive="#3FE0C5"
          emissiveIntensity={0.32}
          toneMapped={false}
        />
      </mesh>
      <Html
        position={[0, 1.34, -0.18]}
        rotation={[-0.14, 0, 0]}
        transform
        distanceFactor={2.1}
        center
        portal={htmlPortal}
      >
        <div className="console-screen">
          <span>BK / AUTOMATION ENGINE</span>
          <pre>
            {booted ? fullText : visibleText}
            <i aria-hidden="true" />
          </pre>
        </div>
      </Html>
      {[-1.55, -0.55, 0.55, 1.55].map((x, index) => (
        <group key={x} position={[x, 0.28, 0.35]}>
          <mesh>
            <cylinderGeometry args={[0.15, 0.15, 0.08, 18]} />
            <meshStandardMaterial
              color={index === 1 ? "#F2A93B" : "#3A4754"}
              emissive={index === 1 ? "#F2A93B" : "#000000"}
              emissiveIntensity={booted && index === 1 ? 1.5 : 0}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[-1.7, -0.68, 0]}>
        <boxGeometry args={[0.28, 1.2, 2.2]} />
        <meshStandardMaterial color="#10151A" metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[1.7, -0.68, 0]}>
        <boxGeometry args={[0.28, 1.2, 2.2]} />
        <meshStandardMaterial color="#10151A" metalness={0.4} roughness={0.7} />
      </mesh>
    </group>
  );
}
