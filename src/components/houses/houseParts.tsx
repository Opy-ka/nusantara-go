"use client";

import React from "react";

export interface HouseModelProps {
  isNight: boolean;
  detail?: "high" | "mini";
}

export function StiltGrid({
  xs,
  zs,
  height,
  baseY = 0.04,
  radius = 0.045,
  color = "#4B301E",
  stonePad = false,
}: {
  xs: number[];
  zs: number[];
  height: number;
  baseY?: number;
  radius?: number;
  color?: string;
  stonePad?: boolean;
}) {
  return (
    <group>
      {xs.map((x) =>
        zs.map((z) => (
          <group key={`stilt-${x}-${z}`} position={[x, baseY, z]}>
            {stonePad && (
              <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[radius * 1.45, radius * 1.75, 0.06, 6]} />
                <meshStandardMaterial color="#8B8378" roughness={0.92} />
              </mesh>
            )}
            <mesh position={[0, height / 2, 0]} castShadow>
              <cylinderGeometry args={[radius, radius * 1.08, height, 8]} />
              <meshStandardMaterial color={color} roughness={0.86} />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

export function FrontStair({
  position,
  steps = 4,
  width = 0.36,
  height = 0.38,
  depth = 0.34,
  color = "#6E472B",
  rotationY = 0,
}: {
  position: [number, number, number];
  steps?: number;
  width?: number;
  height?: number;
  depth?: number;
  color?: string;
  rotationY?: number;
}) {
  const stepH = height / steps;
  const stepD = depth / steps;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {Array.from({ length: steps }).map((_, i) => {
        const y = (i + 0.5) * stepH;
        const z = depth / 2 - (i + 0.5) * stepD;
        return (
          <mesh key={`step-${i}`} position={[0, y, z]} castShadow receiveShadow>
            <boxGeometry args={[width, stepH * 0.9, stepD * 1.1]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
}

export function CrossedFinial({
  position,
  rotationY = 0,
  scale = 1,
  color = "#D49B35",
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  color?: string;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[-0.04, 0.08, 0]} rotation={[0, 0, -0.52]} castShadow>
        <boxGeometry args={[0.032, 0.24, 0.025]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh position={[0.04, 0.08, 0]} rotation={[0, 0, 0.52]} castShadow>
        <boxGeometry args={[0.032, 0.24, 0.025]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.2} />
      </mesh>
    </group>
  );
}

export function WindowRow({
  count,
  spanX,
  y,
  z,
  isNight,
  winW = 0.14,
  winH = 0.22,
  frameColor = "#4B2E1B",
}: {
  count: number;
  spanX: number;
  y: number;
  z: number;
  isNight: boolean;
  winW?: number;
  winH?: number;
  frameColor?: string;
}) {
  const step = count > 1 ? spanX / (count - 1) : 0;
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const x = count > 1 ? -spanX / 2 + i * step : 0;
        return (
          <group key={`win-${i}`} position={[x, y, z]}>
            <mesh>
              <boxGeometry args={[winW + 0.035, winH + 0.035, 0.02]} />
              <meshStandardMaterial color={frameColor} roughness={0.82} />
            </mesh>
            <mesh position={[0, 0, 0.012]}>
              <boxGeometry args={[winW, winH, 0.015]} />
              <meshStandardMaterial
                color={isNight ? "#FFD479" : "#241913"}
                emissive={isNight ? "#F2BC52" : "#000000"}
                emissiveIntensity={isNight ? 1.55 : 0}
                roughness={0.45}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
