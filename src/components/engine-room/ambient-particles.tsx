"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";

function seededValue(index: number, seed: number) {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function AmbientParticles({ count = 110 }: { count?: number }) {
  const points = useRef<Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      values[index * 3] = (seededValue(index, 1) - 0.5) * 20;
      values[index * 3 + 1] = seededValue(index, 2) * 8 - 1;
      values[index * 3 + 2] = seededValue(index, 3) * -66 + 8;
    }

    return values;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.008;
      points.current.position.y = Math.sin(Date.now() * 0.00012) * 0.12;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8A93A0"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </points>
  );
}
