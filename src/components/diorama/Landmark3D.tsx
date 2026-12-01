"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LandmarkType } from "@/types/culture";
import { RumahAdat3D } from "@/components/houses/RumahAdat3D";

const MONUMENT_TYPES = new Set<LandmarkType>([
  "monas",
  "angklung",
  "borobudur",
  "tugu",
  "reog",
]);

interface Landmark3DProps {
  slug: string;
  type: LandmarkType;
  position: [number, number, number];
  isHovered: boolean;
  isNight: boolean;
  reducedMotion: boolean;
}

export function Landmark3D({
  slug,
  type,
  position,
  isHovered,
  isNight,
  reducedMotion,
}: Landmark3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const baseY = position[1];
    const floatY = reducedMotion ? 0 : Math.sin(t * 1.7 + position[0]) * 0.045;
    const hoverLift = isHovered ? 0.2 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      baseY + floatY + hoverLift,
      Math.min(1, delta * 7)
    );
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * (isHovered ? 0.85 : 0.24);
    }
  });

  const lanternEmissive = isNight ? "#F2BC52" : "#000000";
  const lanternIntensity = isNight ? 1.4 : 0;

  return (
    <group ref={groupRef} position={position} scale={0.34}>
      {/* Bespoke province-accurate 3D Rumah Adat on map tiles (except 5 iconic Java non-house monuments) */}
      {!MONUMENT_TYPES.has(type) && (
        <group scale={0.62}>
          <RumahAdat3D slug={slug} isNight={isNight} detail="mini" />
        </group>
      )}

      {/* Monas */}
      {type === "monas" && (
        <group>
          <mesh position={[0, 0.25, 0]} castShadow>
            <boxGeometry args={[1.2, 0.4, 1.2]} />
            <meshStandardMaterial color="#EAE3D2" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.25, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.24, 1.65, 4]} />
            <meshStandardMaterial color="#F7F3EA" roughness={0.35} />
          </mesh>
          <mesh position={[0, 2.25, 0]} castShadow>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial
              color="#F2BC52"
              metalness={0.65}
              roughness={0.22}
              emissive="#F2BC52"
              emissiveIntensity={isNight ? 1.8 : 0.35}
            />
          </mesh>
        </group>
      )}

      {/* Angklung */}
      {type === "angklung" && (
        <group>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[1.25, 0.14, 0.22]} />
            <meshStandardMaterial color="#C89B54" roughness={0.75} />
          </mesh>
          <mesh position={[-0.2, 0.85, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.12, 1.25, 10]} />
            <meshStandardMaterial color="#E2C07D" roughness={0.65} />
          </mesh>
          <mesh position={[0.2, 0.65, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.9, 10]} />
            <meshStandardMaterial color="#E7CA8E" roughness={0.65} />
          </mesh>
          <mesh position={[0, 1.48, 0]} castShadow>
            <boxGeometry args={[1.28, 0.12, 0.16]} />
            <meshStandardMaterial color="#A16A2E" />
          </mesh>
        </group>
      )}

      {/* Borobudur */}
      {type === "borobudur" && (
        <group>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[1.65, 0.26, 1.65]} />
            <meshStandardMaterial color="#6D665E" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[1.22, 0.26, 1.22]} />
            <meshStandardMaterial color="#7B736A" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.88, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.38, 0.56, 12]} />
            <meshStandardMaterial
              color="#958D83"
              emissive={lanternEmissive}
              emissiveIntensity={isNight ? 0.5 : 0}
            />
          </mesh>
          <mesh position={[0, 1.32, 0]} castShadow>
            <coneGeometry args={[0.1, 0.38, 8]} />
            <meshStandardMaterial color="#D49B35" metalness={0.45} roughness={0.3} />
          </mesh>
        </group>
      )}

      {/* Tugu Jogja */}
      {type === "tugu" && (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.92, 0.36, 0.92]} />
            <meshStandardMaterial color="#F2EDE1" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.95, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.28, 1.15, 8]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.72, 0]} castShadow>
            <coneGeometry args={[0.2, 0.55, 8]} />
            <meshStandardMaterial
              color="#E5B143"
              metalness={0.6}
              roughness={0.25}
              emissive="#F2BC52"
              emissiveIntensity={isNight ? 1.4 : 0.25}
            />
          </mesh>
        </group>
      )}

      {/* Majapahit Gate / Reog */}
      {type === "reog" && (
        <group>
          <mesh position={[-0.48, 0.55, 0]} castShadow>
            <boxGeometry args={[0.42, 1.05, 0.48]} />
            <meshStandardMaterial color="#B54B2E" roughness={0.82} />
          </mesh>
          <mesh position={[0.48, 0.55, 0]} castShadow>
            <boxGeometry args={[0.42, 1.05, 0.48]} />
            <meshStandardMaterial color="#B54B2E" roughness={0.82} />
          </mesh>
          <mesh position={[0, 1.12, 0]} castShadow>
            <torusGeometry args={[0.56, 0.09, 8, 16, Math.PI]} />
            <meshStandardMaterial
              color="#E8A938"
              metalness={0.55}
              roughness={0.28}
              emissive="#F2BC52"
              emissiveIntensity={isNight ? 1.4 : 0.3}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
