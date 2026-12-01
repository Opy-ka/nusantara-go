"use client";

import React from "react";
import {
  getGableRoofGeometry,
  getHipRoofGeometry,
  getSaddleRoofGeometry,
} from "./houseGeometry";
import {
  CrossedFinial,
  FrontStair,
  HouseModelProps,
  StiltGrid,
  WindowRow,
} from "./houseParts";

/** Sulawesi Utara: Walewangko Minahasa (Symmetrical Twin Front Staircases) */
export function WalewangkoMinahasa({ isNight }: HouseModelProps) {
  const gable = getGableRoofGeometry(1.52, 2.04, 0.72, false);
  return (
    <group>
      <StiltGrid xs={[-0.86, 0, 0.86]} zs={[-0.56, 0.04, 0.56]} height={0.46} color="#4A2E1C" />
      {/* Wide platform + open front porch */}
      <mesh position={[0, 0.49, 0.08]} castShadow>
        <boxGeometry args={[2.0, 0.08, 1.38]} />
        <meshStandardMaterial color="#8F613B" roughness={0.82} />
      </mesh>
      {/* Cream Minahasa clapboard body */}
      <mesh position={[0, 0.84, -0.1]} castShadow>
        <boxGeometry args={[1.82, 0.62, 0.94]} />
        <meshStandardMaterial color="#EFE6D5" roughness={0.78} />
      </mesh>
      {/* Front porch balustrade */}
      <mesh position={[0, 0.66, 0.74]}>
        <boxGeometry args={[1.94, 0.14, 0.04]} />
        <meshStandardMaterial color="#6D4428" roughness={0.8} />
      </mesh>
      <WindowRow count={4} spanX={1.25} y={0.86} z={0.38} isNight={isNight} frameColor="#236E48" />
      {/* Signature twin symmetrical front staircases left & right */}
      <FrontStair position={[-0.64, 0.04, 0.96]} steps={5} height={0.46} width={0.34} depth={0.36} color="#7C5031" />
      <FrontStair position={[0.64, 0.04, 0.96]} steps={5} height={0.46} width={0.34} depth={0.36} color="#7C5031" />
      <mesh geometry={gable} position={[0, 1.14, 0.02]} castShadow>
        <meshStandardMaterial color="#7C3422" roughness={0.84} />
      </mesh>
    </group>
  );
}

/** Gorontalo: Dulohupa / Bantayo Pobo'ide (Two-Tier Swept Hip Roof + Twin Front Stairs) */
export function DulohupaGorontalo({ isNight }: HouseModelProps) {
  const lowerTier = getHipRoofGeometry(2.28, 1.66, 1.24, 0.46, true);
  const upperTier = getHipRoofGeometry(1.42, 1.02, 0.76, 0.42, true);
  return (
    <group>
      <StiltGrid xs={[-0.92, -0.32, 0.32, 0.92]} zs={[-0.54, 0.54]} height={0.44} color="#583622" />
      <mesh position={[0, 0.47, 0.06]} castShadow>
        <boxGeometry args={[2.12, 0.09, 1.4]} />
        <meshStandardMaterial color="#B5844C" roughness={0.8} />
      </mesh>
      {/* White timber hall with Gorontalo royal gold & emerald accents */}
      <mesh position={[0, 0.8, -0.06]} castShadow>
        <boxGeometry args={[1.9, 0.56, 0.98]} />
        <meshStandardMaterial color="#F5EFE4" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.04, 0.44]}>
        <boxGeometry args={[1.94, 0.07, 0.03]} />
        <meshStandardMaterial color="#D49B35" roughness={0.45} />
      </mesh>
      <WindowRow count={4} spanX={1.32} y={0.82} z={0.44} isNight={isNight} frameColor="#236E48" />
      {/* Twin symmetrical front stairs */}
      <FrontStair position={[-0.66, 0.04, 0.92]} steps={5} height={0.44} width={0.34} depth={0.34} color="#8D5D36" />
      <FrontStair position={[0.66, 0.04, 0.92]} steps={5} height={0.44} width={0.34} depth={0.34} color="#8D5D36" />
      {/* Two-tier hipped roof */}
      <mesh geometry={lowerTier} position={[0, 1.07, 0]} castShadow>
        <meshStandardMaterial color="#6D3322" roughness={0.82} />
      </mesh>
      <mesh geometry={upperTier} position={[0, 1.44, 0]} castShadow>
        <meshStandardMaterial color="#8A3E26" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Sulawesi Tengah: Rumah Tambi Lore (Steep A-Frame Prism + Crossed Pebaula Horns) */
export function RumahTambiLore({ isNight }: HouseModelProps) {
  const aFrameRoof = getGableRoofGeometry(1.56, 1.92, 1.38, true);
  return (
    <group>
      <StiltGrid xs={[-0.64, 0.64]} zs={[-0.78, 0, 0.78]} height={0.28} color="#4A2E1B" />
      {/* Low timber deck */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.46, 0.08, 1.82]} />
        <meshStandardMaterial color="#7C5132" roughness={0.86} />
      </mesh>
      {/* Recessed wooden entrance wall at +Z front */}
      <mesh position={[0, 0.66, 0.74]} castShadow>
        <boxGeometry args={[0.92, 0.66, 0.16]} />
        <meshStandardMaterial color="#5C3A21" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.58, 0.83]}>
        <boxGeometry args={[0.28, 0.44, 0.04]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#221610"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      <FrontStair position={[0, 0.04, 1.04]} steps={3} height={0.28} width={0.34} depth={0.26} color="#6D4428" />
      {/* Steep dark ijuk A-frame roof descending to floor level */}
      <mesh geometry={aFrameRoof} position={[0, 0.33, 0]} castShadow>
        <meshStandardMaterial color="#2D2520" roughness={0.93} />
      </mesh>
      {/* Crossed Pebaula horns along sharp apex */}
      <CrossedFinial position={[0, 1.71, 0.86]} scale={1.1} color="#D49B35" />
      <CrossedFinial position={[0, 1.71, -0.86]} scale={1.1} color="#D49B35" />
    </group>
  );
}

/** Sulawesi Barat: Rumah Boyang Mandar (Multi-Tier Tumbaq Layar Gable) */
export function RumahBoyangMandar({ isNight }: HouseModelProps) {
  const gable = getGableRoofGeometry(1.52, 2.08, 0.82, true);
  return (
    <group>
      <StiltGrid xs={[-0.64, 0.64]} zs={[-0.86, 0, 0.86]} height={0.5} color="#4A2D1B" />
      <mesh position={[0, 0.53, 0.06]} castShadow>
        <boxGeometry args={[1.48, 0.08, 2.0]} />
        <meshStandardMaterial color="#8F5E38" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.86, -0.06]} castShadow>
        <boxGeometry args={[1.38, 0.58, 1.62]} />
        <meshStandardMaterial color="#E6D2AD" roughness={0.82} />
      </mesh>
      <WindowRow count={2} spanX={0.62} y={0.86} z={0.76} isNight={isNight} frameColor="#6D4428" />
      <FrontStair position={[0, 0.04, 1.18]} steps={5} height={0.5} width={0.38} depth={0.38} color="#7C5031" />
      <mesh geometry={gable} position={[0, 1.14, 0.02]} castShadow>
        <meshStandardMaterial color="#4A362B" roughness={0.88} />
      </mesh>
      {/* Signature Mandar Tumbaq Layar stepped triangular gable panel facing front */}
      {[0, 1, 2].map((tier) => (
        <mesh key={tier} position={[0, 1.24 + tier * 0.22, 1.07 + tier * 0.015]}>
          <boxGeometry args={[1.18 - tier * 0.34, 0.14, 0.03]} />
          <meshStandardMaterial color={tier === 1 ? "#D49B35" : "#8A3524"} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** Sulawesi Selatan: Tongkonan Tana Toraja (Extreme Boat-Prow Roof + Tulak Somba + Buffalo Horns) */
export function TongkonanToraja({ isNight, detail = "high" }: HouseModelProps) {
  const prowRoof = getSaddleRoofGeometry({
    length: 1.72,
    width: 1.24,
    ridgeY: 0.68,
    eaveY: 0.0,
    endRise: 0.64,
    eaveFlare: 0.24,
    overhangEnds: 0.42,
    curvePower: 1.8,
  });
  const gableCore = getGableRoofGeometry(1.06, 1.56, 0.66, true);

  return (
    <group>
      <StiltGrid xs={[-0.44, 0.44]} zs={[-0.65, 0, 0.65]} height={0.44} color="#3D2618" />
      {/* Tall iconic front & rear Tulak Somba ridge-support columns */}
      <mesh position={[0, 0.9, 1.04]} castShadow>
        <cylinderGeometry args={[0.055, 0.065, 1.74, 8]} />
        <meshStandardMaterial color="#382216" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.9, -1.04]} castShadow>
        <cylinderGeometry args={[0.055, 0.065, 1.74, 8]} />
        <meshStandardMaterial color="#382216" roughness={0.86} />
      </mesh>

      {/* Miniature buffalo horn row climbing up front Tulak Somba */}
      {detail === "high" &&
        [0.44, 0.64, 0.84, 1.04].map((y, idx) => (
          <mesh key={idx} position={[0, y, 1.1]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.08, 0.018, 6, 10, Math.PI]} />
            <meshStandardMaterial color="#F2EAE0" roughness={0.5} />
          </mesh>
        ))}

      {/* Carved Torajan red-black-white-gold boat-hull body */}
      <mesh position={[0, 0.74, 0]} castShadow>
        <boxGeometry args={[1.02, 0.56, 1.56]} />
        <meshStandardMaterial color="#7C261D" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[1.05, 0.07, 1.58]} />
        <meshStandardMaterial color="#E5B143" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.05, 0.08, 1.58]} />
        <meshStandardMaterial color="#1E1815" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.74, 0.79]}>
        <boxGeometry args={[0.26, 0.28, 0.03]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#241913"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      {/* Solid painted Torajan gable attic under the boat roof */}
      <mesh geometry={gableCore} position={[0, 1.0, 0]} castShadow>
        <meshStandardMaterial color="#8A3222" roughness={0.82} />
      </mesh>

      {/* Soaring boat-prow Tongkonan roof */}
      <mesh geometry={prowRoof} position={[0, 1.0, 0]} castShadow>
        <meshStandardMaterial color="#362C26" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Sulawesi Tenggara: Istana Malige Buton (4-Story Cantilevered Wooden Stilt Palace) */
export function IstanaMaligeButon({ isNight }: HouseModelProps) {
  const crownRoof = getHipRoofGeometry(1.94, 1.48, 0.96, 0.62, true);
  return (
    <group>
      <StiltGrid xs={[-0.62, 0, 0.62]} zs={[-0.45, 0.45]} height={0.34} color="#4A2E1B" />
      {/* Story 1 */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.44, 0.3, 1.04]} />
        <meshStandardMaterial color="#7C4E2E" roughness={0.82} />
      </mesh>
      {/* Story 2 (cantilevered wider) */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <boxGeometry args={[1.64, 0.34, 1.2]} />
        <meshStandardMaterial color="#8F5C38" roughness={0.8} />
      </mesh>
      {/* Story 3 (cantilevered widest main hall) */}
      <mesh position={[0, 1.18, 0]} castShadow>
        <boxGeometry args={[1.82, 0.38, 1.34]} />
        <meshStandardMaterial color="#C89E68" roughness={0.78} />
      </mesh>
      <WindowRow count={4} spanX={1.24} y={0.82} z={0.61} isNight={isNight} winW={0.14} winH={0.18} />
      <WindowRow count={5} spanX={1.42} y={1.18} z={0.68} isNight={isNight} winW={0.14} winH={0.22} />
      <FrontStair position={[0, 0.04, 0.72]} steps={4} height={0.34} width={0.38} depth={0.32} color="#6D4428" />
      {/* Top palace hip roof + golden pineapple spire */}
      <mesh geometry={crownRoof} position={[0, 1.36, 0]} castShadow>
        <meshStandardMaterial color="#463328" roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.04, 0]}>
        <octahedronGeometry args={[0.08, 0]} />
        <meshStandardMaterial color="#E5B143" metalness={0.55} roughness={0.25} />
      </mesh>
    </group>
  );
}
