"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, type RefObject } from "react";
import {
  CatmullRomCurve3,
  Mesh,
  MeshStandardMaterial,
  TubeGeometry,
  Vector3,
  type Vector3Tuple,
} from "three";

type ConduitProps = {
  start: Vector3Tuple;
  end: Vector3Tuple;
  label: string;
  index: number;
  active: boolean;
  booted: boolean;
  htmlPortal: RefObject<HTMLElement>;
};

export function Conduit({ start, end, label, index, active, booted, htmlPortal }: ConduitProps) {
  const [hovered, setHovered] = useState(false);
  const flowRefs = useRef<Array<Mesh | null>>([]);
  const material = useRef<MeshStandardMaterial>(null);

  const curve = useMemo(() => {
    const from = new Vector3(...start);
    const to = new Vector3(...end);
    const direction = to.clone().sub(from);
    const lateral = index % 2 === 0 ? -1.3 : 1.3;

    return new CatmullRomCurve3([
      from,
      from.clone().add(new Vector3(lateral, 0.65, direction.z * 0.22)),
      from.clone().add(new Vector3(lateral * 1.35, 0.25, direction.z * 0.58)),
      to.clone().add(new Vector3(0, 0.45, 0)),
    ]);
  }, [end, index, start]);

  const tube = useMemo(() => new TubeGeometry(curve, 48, 0.035, 8, false), [curve]);
  const labelPosition = useMemo(() => curve.getPoint(0.62), [curve]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (material.current) {
      material.current.emissiveIntensity = active ? 1.2 : 0.2;
      material.current.opacity = booted ? (active ? 0.9 : 0.46) : 0.08;
    }

    flowRefs.current.forEach((mesh, particleIndex) => {
      if (!mesh) return;
      const offset = (time * 0.12 + particleIndex / 4 + index * 0.08) % 1;
      const point = curve.getPoint(offset);
      mesh.position.copy(point);
      mesh.visible = booted;
      const pulse = active ? 0.085 : 0.055;
      mesh.scale.setScalar(pulse / 0.06);
    });
  });

  return (
    <group>
      <mesh
        geometry={tube}
        onPointerEnter={(event) => {
          event.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "help";
        }}
        onPointerLeave={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <meshStandardMaterial
          ref={material}
          color="#3A4754"
          emissive="#3FE0C5"
          emissiveIntensity={0.25}
          metalness={0.3}
          roughness={0.55}
          transparent
          opacity={0.45}
        />
      </mesh>

      {[0, 1, 2, 3].map((particleIndex) => (
        <mesh
          key={particleIndex}
          ref={(mesh) => {
            flowRefs.current[particleIndex] = mesh;
          }}
        >
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshBasicMaterial color="#3FE0C5" toneMapped={false} />
        </mesh>
      ))}

      {hovered && (
        <Html position={labelPosition} center distanceFactor={9} portal={htmlPortal}>
          <div className="conduit-label">{label}</div>
        </Html>
      )}
    </group>
  );
}
