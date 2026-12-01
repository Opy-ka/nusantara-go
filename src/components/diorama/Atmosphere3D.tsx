"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Atmosphere3DProps {
  isNight: boolean;
  reducedMotion: boolean;
}

export function Atmosphere3D({ isNight, reducedMotion }: Atmosphere3DProps) {
  const firefliesRef = useRef<THREE.InstancedMesh>(null);
  const starsRef = useRef<THREE.InstancedMesh>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Spread fireflies / golden dust evenly from Sumatra (-15) to Papua (+15)
  const fireflySeeds = useMemo(() => {
    const count = 64;
    return Array.from({ length: count }, (_, i) => ({
      x: (((i * 11.7) % 31) - 15.5),
      y: 0.7 + ((i * 1.9) % 2.6),
      z: (((i * 4.3) % 10) - 5.0),
      speed: 0.38 + (i % 5) * 0.16,
      phase: i * 1.13,
    }));
  }, []);

  // Subtle high starfield visible in Night mode
  const starSeeds = useMemo(() => {
    const count = 90;
    return Array.from({ length: count }, (_, i) => ({
      x: (((i * 17.3) % 66) - 33),
      y: 10.5 + ((i * 2.7) % 8.5),
      z: (((i * 13.1) % 36) - 22),
      scale: 0.04 + (i % 3) * 0.02,
    }));
  }, []);

  const cloudPositions = useMemo<[number, number, number, number][]>(
    () => [
      [-11.5, 4.6, -3.8, 1.25],
      [-4.2, 5.1, -5.2, 1.1],
      [3.8, 4.7, -4.1, 1.35],
      [10.8, 4.4, 1.4, 1.05],
      [-7.2, 4.8, 3.8, 0.95],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (firefliesRef.current) {
      fireflySeeds.forEach((f, i) => {
        const yOffset = reducedMotion ? 0 : Math.sin(t * f.speed + f.phase) * 0.25;
        const xOffset = reducedMotion ? 0 : Math.cos(t * f.speed * 0.6 + f.phase) * 0.22;
        const scale = isNight ? 0.068 : 0.028;
        dummy.position.set(f.x + xOffset, f.y + yOffset, f.z);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        firefliesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      firefliesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (starsRef.current && isNight) {
      starSeeds.forEach((s, i) => {
        const twinkle = reducedMotion
          ? 1
          : 0.75 + 0.25 * Math.sin(t * 1.5 + i);
        dummy.position.set(s.x, s.y, s.z);
        dummy.scale.setScalar(s.scale * twinkle);
        dummy.updateMatrix();
        starsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      starsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (cloudsRef.current && !reducedMotion) {
      cloudsRef.current.children.forEach((cloud, idx) => {
        cloud.position.x += delta * (0.07 + idx * 0.014);
        if (cloud.position.x > 18) cloud.position.x = -18;
      });
    }
  });

  return (
    <>
      <color attach="background" args={[isNight ? "#0B131B" : "#DFECEA"]} />
      <fog attach="fog" args={[isNight ? "#0B131B" : "#DFECEA", 32, 78]} />

      {/* Warm Nusantara Daylight vs Moonlit Lantern Night */}
      <ambientLight intensity={isNight ? 0.34 : 0.74} color={isNight ? "#8AA6C4" : "#FFF6E6"} />
      <hemisphereLight
        args={[
          isNight ? "#223A52" : "#FFF8EC",
          isNight ? "#14100E" : "#6D543D",
          isNight ? 0.48 : 0.76,
        ]}
      />
      <directionalLight
        castShadow
        position={isNight ? [-8, 14, -6] : [10, 16, 10]}
        intensity={isNight ? 0.9 : 2.15}
        color={isNight ? "#A7C4E2" : "#FFE7C2"}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
      />

      {/* Balanced warm lantern fill lights across West, Center, and East Indonesia at night */}
      {isNight && (
        <>
          <pointLight position={[-10, 3.4, 0]} intensity={13} distance={18} color="#F2BC52" />
          <pointLight position={[-1, 3.4, 1.5]} intensity={14} distance={18} color="#F2BC52" />
          <pointLight position={[11, 3.4, 0]} intensity={13} distance={18} color="#F2BC52" />
        </>
      )}

      {/* Instanced fireflies / golden dust */}
      <instancedMesh
        ref={firefliesRef}
        args={[undefined, undefined, fireflySeeds.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={isNight ? "#FFD479" : "#FFF7E0"}
          transparent
          opacity={isNight ? 0.88 : 0.35}
        />
      </instancedMesh>

      {/* Night sky starfield */}
      {isNight && (
        <instancedMesh
          ref={starsRef}
          args={[undefined, undefined, starSeeds.length]}
        >
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color="#F7F2E8" transparent opacity={0.75} />
        </instancedMesh>
      )}

      {/* Low-poly drifting clouds */}
      <group ref={cloudsRef}>
        {cloudPositions.map(([x, y, z, scale], i) => (
          <group key={i} position={[x, y, z]} scale={scale}>
            <mesh>
              <dodecahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial
                color={isNight ? "#263647" : "#FFFFFF"}
                roughness={0.95}
                transparent
                opacity={isNight ? 0.42 : 0.82}
              />
            </mesh>
            <mesh position={[0.65, -0.1, 0.1]}>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshStandardMaterial
                color={isNight ? "#263647" : "#FFFFFF"}
                roughness={0.95}
                transparent
                opacity={isNight ? 0.42 : 0.82}
              />
            </mesh>
            <mesh position={[-0.6, -0.14, -0.05]}>
              <dodecahedronGeometry args={[0.48, 0]} />
              <meshStandardMaterial
                color={isNight ? "#263647" : "#FFFFFF"}
                roughness={0.95}
                transparent
                opacity={isNight ? 0.42 : 0.82}
              />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}
