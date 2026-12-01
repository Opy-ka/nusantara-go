"use client";

import React from "react";
import { getGableRoofGeometry } from "./houseGeometry";
import {
  CrossedFinial,
  FrontStair,
  HouseModelProps,
  StiltGrid,
  WindowRow,
} from "./houseParts";

/** Kalimantan Barat: Rumah Radakng Pontianak (Longhouse + Open Pante Gallery) */
export function RumahRadakng({ isNight, detail = "high" }: HouseModelProps) {
  const longGable = getGableRoofGeometry(1.16, 2.74, 0.72, false);
  return (
    <group>
      <StiltGrid
        xs={[-1.12, -0.56, 0, 0.56, 1.12]}
        zs={[-0.45, 0.05, 0.52]}
        height={0.5}
        color="#3D2618"
      />
      {/* Long floor + wide open Pante front deck */}
      <mesh position={[0, 0.54, 0.06]} castShadow receiveShadow>
        <boxGeometry args={[2.58, 0.09, 1.24]} />
        <meshStandardMaterial color="#6D4428" roughness={0.85} />
      </mesh>
      {/* Front railing */}
      <mesh position={[0, 0.68, 0.65]}>
        <boxGeometry args={[2.54, 0.05, 0.04]} />
        <meshStandardMaterial color="#9E6236" roughness={0.8} />
      </mesh>
      {/* Red-and-ironwood Dayak main longhouse hall */}
      <mesh position={[0, 0.88, -0.1]} castShadow>
        <boxGeometry args={[2.46, 0.6, 0.86]} />
        <meshStandardMaterial color="#7C3422" roughness={0.8} />
      </mesh>
      {/* Golden-yellow carved fascia */}
      <mesh position={[0, 1.15, 0.34]}>
        <boxGeometry args={[2.48, 0.06, 0.03]} />
        <meshStandardMaterial color="#D49B35" roughness={0.5} />
      </mesh>
      <WindowRow count={5} spanX={1.9} y={0.88} z={0.34} isNight={isNight} winW={0.14} winH={0.22} />
      <FrontStair position={[0, 0.04, 0.84]} steps={5} height={0.5} width={0.4} depth={0.38} color="#583620" />
      <mesh geometry={longGable} position={[0, 1.17, -0.06]} castShadow>
        <meshStandardMaterial color="#382C26" roughness={0.9} />
      </mesh>
      {detail === "high" && (
        <>
          <CrossedFinial position={[-1.34, 1.88, -0.06]} rotationY={Math.PI / 2} color="#D49B35" />
          <CrossedFinial position={[1.34, 1.88, -0.06]} rotationY={Math.PI / 2} color="#D49B35" />
        </>
      )}
    </group>
  );
}

/** Kalimantan Tengah: Huma Betang Sei Pasah + Sandung */
export function HumaBetang({ isNight, detail = "high" }: HouseModelProps) {
  const roof = getGableRoofGeometry(1.18, 2.52, 0.78, false);
  return (
    <group>
      <StiltGrid
        xs={[-1.02, -0.35, 0.35, 1.02]}
        zs={[-0.44, 0.44]}
        height={0.56}
        color="#432A1B"
      />
      <mesh position={[0, 0.59, 0.05]} castShadow>
        <boxGeometry args={[2.36, 0.09, 1.24]} />
        <meshStandardMaterial color="#875836" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.92, -0.06]} castShadow>
        <boxGeometry args={[2.24, 0.58, 0.92]} />
        <meshStandardMaterial color="#C89E68" roughness={0.82} />
      </mesh>
      <WindowRow count={4} spanX={1.55} y={0.92} z={0.41} isNight={isNight} frameColor="#5C3620" />
      <FrontStair position={[-0.36, 0.04, 0.82]} steps={5} height={0.56} width={0.36} depth={0.38} color="#6D4428" />
      <mesh geometry={roof} position={[0, 1.2, -0.04]} castShadow>
        <meshStandardMaterial color="#3E3028" roughness={0.9} />
      </mesh>
      {/* Traditional Dayak Ngaju Sandung ossuary miniature */}
      {detail === "high" && (
        <group position={[1.28, 0.04, 0.56]}>
          <mesh position={[0, 0.38, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.05, 0.72, 6]} />
            <meshStandardMaterial color="#4A2E1B" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.78, 0]} castShadow>
            <boxGeometry args={[0.28, 0.2, 0.22]} />
            <meshStandardMaterial color="#A83A26" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.96, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.24, 0.2, 4]} />
            <meshStandardMaterial color="#3B2D24" roughness={0.9} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/** Kalimantan Selatan: Rumah Bubungan Tinggi Banjar (45-deg Tower + Anjung Wings + Sindang Langit) */
export function RumahBubunganTinggi({ isNight }: HouseModelProps) {
  // Dramatic steep towering central gable ridge running along Z (front-to-back)
  const spireGable = getGableRoofGeometry(1.0, 1.38, 1.08, true);
  // Flanking left/right Anjung wing gables
  const anjungGable = getGableRoofGeometry(0.76, 0.62, 0.42, false);
  // Forward-sloping Sindang Langit verandah canopy
  const frontPorchRoof = getGableRoofGeometry(0.96, 1.12, 0.4, true);

  return (
    <group>
      <StiltGrid xs={[-0.9, -0.35, 0.35, 0.9]} zs={[-0.45, 0.45]} height={0.38} color="#4A2E1C" />
      {/* Base floor & open Banjar front verandah */}
      <mesh position={[0, 0.41, 0.06]} castShadow>
        <boxGeometry args={[1.18, 0.09, 1.56]} />
        <meshStandardMaterial color="#9E6E46" roughness={0.82} />
      </mesh>
      {/* Yellow-Green carved Banjar porch balustrade */}
      <mesh position={[0, 0.56, 0.82]}>
        <boxGeometry args={[1.14, 0.16, 0.04]} />
        <meshStandardMaterial color="#E5B143" roughness={0.6} />
      </mesh>
      <FrontStair position={[0, 0.04, 1.0]} steps={4} height={0.38} width={0.44} depth={0.34} color="#8D5D36" />

      {/* Central main Banjar hall */}
      <mesh position={[0, 0.78, -0.08]} castShadow>
        <boxGeometry args={[0.92, 0.66, 1.24]} />
        <meshStandardMaterial color="#F2E4C8" roughness={0.8} />
      </mesh>
      {/* Flanking left & right Anjung wings */}
      {[-0.78, 0.78].map((x) => (
        <group key={x} position={[x, 0, -0.14]}>
          <mesh position={[0, 0.7, 0]} castShadow>
            <boxGeometry args={[0.64, 0.5, 0.68]} />
            <meshStandardMaterial color="#E6D2AD" roughness={0.82} />
          </mesh>
          <mesh geometry={anjungGable} position={[0, 0.94, 0]} castShadow>
            <meshStandardMaterial color="#46352B" roughness={0.88} />
          </mesh>
        </group>
      ))}
      {/* Green Banjar doors/windows */}
      <WindowRow count={2} spanX={0.44} y={0.78} z={0.55} isNight={isNight} winW={0.16} winH={0.28} frameColor="#236E48" />
      {/* Forward-sloping Sindang Langit veranda roof */}
      <mesh geometry={frontPorchRoof} position={[0, 0.92, 0.45]} castShadow>
        <meshStandardMaterial color="#584133" roughness={0.88} />
      </mesh>
      {/* Ultra-steep towering Bubungan Tinggi gable spire */}
      <mesh geometry={spireGable} position={[0, 1.1, -0.06]} castShadow>
        <meshStandardMaterial color="#342923" roughness={0.88} />
      </mesh>
      {/* Crossed Layang-Layang finials at apex */}
      <CrossedFinial position={[0, 2.18, 0.6]} scale={1.05} color="#F2BC52" />
      <CrossedFinial position={[0, 2.18, -0.72]} scale={1.05} color="#F2BC52" />
    </group>
  );
}

/** Kalimantan Timur: Rumah Lamin Pampang (Dayak Kenyah Polychrome + Blontang Totems) */
export function RumahLamin({ isNight, detail = "high" }: HouseModelProps) {
  const laminRoof = getGableRoofGeometry(1.32, 2.52, 0.74, false);
  return (
    <group>
      <StiltGrid
        xs={[-1.08, -0.36, 0.36, 1.08]}
        zs={[-0.48, 0.48]}
        height={0.48}
        color="#3D2416"
      />
      <mesh position={[0, 0.51, 0.04]} castShadow>
        <boxGeometry args={[2.46, 0.09, 1.24]} />
        <meshStandardMaterial color="#5C3620" roughness={0.86} />
      </mesh>
      {/* Black-painted Kenyah hull with vivid Yellow, Red & White relief trims */}
      <mesh position={[0, 0.85, -0.04]} castShadow>
        <boxGeometry args={[2.32, 0.6, 0.98]} />
        <meshStandardMaterial color="#231D1A" roughness={0.84} />
      </mesh>
      {/* Tricolor Dayak Kenyah motifs strip */}
      <mesh position={[0, 1.11, 0.46]}>
        <boxGeometry args={[2.34, 0.08, 0.03]} />
        <meshStandardMaterial color="#E5B143" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.03, 0.46]}>
        <boxGeometry args={[2.34, 0.05, 0.03]} />
        <meshStandardMaterial color="#B82C22" roughness={0.55} />
      </mesh>
      <WindowRow count={4} spanX={1.68} y={0.82} z={0.46} isNight={isNight} frameColor="#F5EFE4" />
      <FrontStair position={[0, 0.04, 0.78]} steps={4} height={0.46} width={0.42} depth={0.36} color="#7C4E2E" />
      <mesh geometry={laminRoof} position={[0, 1.14, -0.02]} castShadow>
        <meshStandardMaterial color="#3A2D26" roughness={0.9} />
      </mesh>
      {/* Twin Carved Blontang Totem Poles at Entrance */}
      {detail === "high" &&
        [-0.44, 0.44].map((x) => (
          <group key={x} position={[x, 0.04, 0.88]}>
            <mesh position={[0, 0.46, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.055, 0.92, 8]} />
              <meshStandardMaterial color="#6D4026" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.94, 0]}>
              <sphereGeometry args={[0.065, 8, 8]} />
              <meshStandardMaterial color="#D49B35" roughness={0.6} />
            </mesh>
          </group>
        ))}
    </group>
  );
}

/** Kalimantan Utara: Rumah Baloy Mayo Adat Tidung */
export function RumahBaloyMayo({ isNight }: HouseModelProps) {
  const upperGable = getGableRoofGeometry(1.12, 1.96, 0.66, false);
  const lowerFrontGable = getGableRoofGeometry(0.84, 1.36, 0.44, false);
  return (
    <group>
      <StiltGrid xs={[-0.86, 0, 0.86]} zs={[-0.48, 0.48]} height={0.48} color="#3D2618" />
      <mesh position={[0, 0.51, 0.06]} castShadow>
        <boxGeometry args={[2.02, 0.09, 1.32]} />
        <meshStandardMaterial color="#7C4D2D" roughness={0.84} />
      </mesh>
      {/* Main Tidung timber hall with teal & yellow-gold ceremonial trim */}
      <mesh position={[0, 0.84, -0.08]} castShadow>
        <boxGeometry args={[1.82, 0.58, 0.96]} />
        <meshStandardMaterial color="#8F5530" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.1, 0.41]}>
        <boxGeometry args={[1.84, 0.06, 0.03]} />
        <meshStandardMaterial color="#2D755C" roughness={0.6} />
      </mesh>
      <WindowRow count={4} spanX={1.26} y={0.84} z={0.41} isNight={isNight} frameColor="#F2BC52" />
      <FrontStair position={[0, 0.04, 0.86]} steps={5} height={0.46} width={0.4} depth={0.36} color="#6E4427" />
      {/* Double-tiered Baloy Mayo roofs + golden ridge crests */}
      <mesh geometry={upperGable} position={[0, 1.12, -0.08]} castShadow>
        <meshStandardMaterial color="#463428" roughness={0.88} />
      </mesh>
      <mesh geometry={lowerFrontGable} position={[0, 0.94, 0.4]} castShadow>
        <meshStandardMaterial color="#584031" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.81, -0.08]}>
        <boxGeometry args={[1.98, 0.06, 0.05]} />
        <meshStandardMaterial color="#E5B143" roughness={0.45} />
      </mesh>
    </group>
  );
}
