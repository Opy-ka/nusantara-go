"use client";

import React from "react";
import { getBellDomeGeometry, getGableRoofGeometry, getHipRoofGeometry } from "./houseGeometry";
import { FrontStair, HouseModelProps, StiltGrid, WindowRow } from "./houseParts";

/** Maluku: Rumah Baileo (Open Wall-less Stilt Council Hall + Batu Pamali) */
export function RumahBaileo({ isNight }: HouseModelProps) {
  const roof = getHipRoofGeometry(2.38, 1.56, 1.18, 0.78, true);
  return (
    <group>
      <StiltGrid xs={[-0.95, -0.32, 0.32, 0.95]} zs={[-0.54, 0.54]} height={0.42} color="#4A2D1B" />
      {/* Raised timber floor platform */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.16, 0.09, 1.32]} />
        <meshStandardMaterial color="#8F5E38" roughness={0.82} />
      </mesh>
      {/* Low wall-less perimeter parapet rails in Maluku red & white */}
      {[
        [0, 0.58, 0.62, 2.08, 0.14, 0.05],
        [0, 0.58, -0.62, 2.08, 0.14, 0.05],
        [-1.04, 0.58, 0, 0.05, 0.14, 1.2],
        [1.04, 0.58, 0, 0.05, 0.14, 1.2],
      ].map(([x, y, z, w, h, d], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#A82E24" : "#F2EAE0"} roughness={0.75} />
        </mesh>
      ))}
      {/* Open-air perimeter columns holding the roof */}
      <StiltGrid xs={[-0.95, -0.32, 0.32, 0.95]} zs={[-0.54, 0.54]} baseY={0.49} height={0.56} radius={0.036} color="#5C3A21" />
      {/* Hanging warm lantern inside open Baileo */}
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial
          color="#F2BC52"
          emissive="#F2BC52"
          emissiveIntensity={isNight ? 2.1 : 0.3}
        />
      </mesh>
      {/* Batu Pamali flat sacred offering stone at front */}
      <mesh position={[0.62, 0.09, 0.92]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.1, 8]} />
        <meshStandardMaterial color="#8A8277" roughness={0.92} />
      </mesh>
      <FrontStair position={[-0.36, 0.04, 0.84]} steps={4} height={0.42} width={0.42} depth={0.34} color="#7C5031" />
      <mesh geometry={roof} position={[0, 1.04, 0]} castShadow>
        <meshStandardMaterial color="#594632" roughness={0.92} />
      </mesh>
    </group>
  );
}

/** Maluku Utara: Rumah Sasadu Sahu (Low-Swept Boat-Shaped Octagonal Hall) */
export function RumahSasadu({ isNight }: HouseModelProps) {
  const sasaduRoof = getHipRoofGeometry(2.44, 1.44, 1.28, 0.82, true);
  return (
    <group>
      {/* Low octagonal stone platform */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.12, 0.14, 1.18]} />
        <meshStandardMaterial color="#968E81" roughness={0.9} />
      </mesh>
      {/* Perimeter timber posts */}
      <StiltGrid xs={[-0.86, -0.28, 0.28, 0.86]} zs={[-0.46, 0.46]} baseY={0.18} height={0.48} radius={0.036} color="#583622" />
      {/* Ceremonial red-white woven fabric frieze under eaves */}
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[1.92, 0.07, 1.04]} />
        <meshStandardMaterial color="#B82C22" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[1.9, 0.04, 1.02]} />
        <meshStandardMaterial color="#F5EFE4" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshStandardMaterial
          color="#F2BC52"
          emissive="#F2BC52"
          emissiveIntensity={isNight ? 2.0 : 0.3}
        />
      </mesh>
      {/* Deep low-sweeping Sago-thatch roof */}
      <mesh geometry={sasaduRoof} position={[0, 0.64, 0]} castShadow>
        <meshStandardMaterial color="#5E4831" roughness={0.94} />
      </mesh>
    </group>
  );
}

/** Papua: Rumah Kariwari Tobati-Enggros (8-Sided Steep Octagonal Tower) */
export function RumahKariwari({ isNight, detail = "high" }: HouseModelProps) {
  const spire = getBellDomeGeometry(1.12, 1.62, 0.72, 8);
  return (
    <group>
      <StiltGrid xs={[-0.66, 0, 0.66]} zs={[-0.66, 0, 0.66]} height={0.46} radius={0.045} color="#4A2E1B" />
      {/* Octagonal open raised platform */}
      <mesh position={[0, 0.49, 0]} castShadow>
        <cylinderGeometry args={[1.02, 1.04, 0.09, 8]} />
        <meshStandardMaterial color="#875836" roughness={0.86} />
      </mesh>
      {/* Inner octagonal timber shrine drum */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.74, 0.78, 0.4, 8]} />
        <meshStandardMaterial color="#6D4428" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.68, 0.74]}>
        <boxGeometry args={[0.28, 0.32, 0.04]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#221610"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      {detail === "high" && (
        <FrontStair position={[0, 0.04, 1.02]} steps={5} height={0.46} width={0.34} depth={0.34} color="#7C5031" />
      )}
      {/* Sharp 8-sided soaring Kariwari tower */}
      <mesh geometry={spire} position={[0, 0.72, 0]} castShadow>
        <meshStandardMaterial color="#463426" roughness={0.94} />
      </mesh>
      <mesh position={[0, 2.38, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.22, 8]} />
        <meshStandardMaterial color="#D49B35" roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Papua Barat: Mod Aki Aksa / Rumah Kaki Seribu (Dense Forest of 35 Stilts) */
export function ModAkiAksa({ isNight }: HouseModelProps) {
  const gable = getGableRoofGeometry(1.38, 2.12, 0.64, false);
  return (
    <group>
      {/* Signature dense "Thousand-Leg" 7x5 grid of 35 slender timber stilts */}
      <StiltGrid
        xs={[-0.84, -0.56, -0.28, 0, 0.28, 0.56, 0.84]}
        zs={[-0.44, -0.22, 0, 0.22, 0.44]}
        height={0.68}
        radius={0.024}
        color="#4F3422"
      />
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[1.94, 0.08, 1.12]} />
        <meshStandardMaterial color="#7C5438" roughness={0.88} />
      </mesh>
      {/* Natural bark & timber lodge */}
      <mesh position={[0, 1.04, -0.02]} castShadow>
        <boxGeometry args={[1.76, 0.56, 0.94]} />
        <meshStandardMaterial color="#8F6342" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.0, 0.46]}>
        <boxGeometry args={[0.26, 0.42, 0.03]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#241913"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      <FrontStair position={[0, 0.04, 0.76]} steps={6} height={0.68} width={0.34} depth={0.44} color="#6D472D" />
      <mesh geometry={gable} position={[0, 1.31, -0.02]} castShadow>
        <meshStandardMaterial color="#584432" roughness={0.94} />
      </mesh>
    </group>
  );
}

/** Papua Barat Daya: Rumah Kambik & Coastal Village Stilt House (Arborek/Moi) */
export function RumahKambikPesisir({ isNight, detail = "high" }: HouseModelProps) {
  const gable = getGableRoofGeometry(1.42, 1.98, 0.68, false);
  return (
    <group>
      <StiltGrid xs={[-0.78, 0, 0.78]} zs={[-0.5, 0.5]} height={0.44} radius={0.045} color="#4A2E1B" />
      <mesh position={[0, 0.47, 0.08]} castShadow>
        <boxGeometry args={[1.86, 0.08, 1.32]} />
        <meshStandardMaterial color="#9E744B" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.8, -0.08]} castShadow>
        <boxGeometry args={[1.66, 0.58, 0.92]} />
        <meshStandardMaterial color="#C8A270" roughness={0.88} />
      </mesh>
      <WindowRow count={3} spanX={1.06} y={0.8} z={0.39} isNight={isNight} frameColor="#5C3A21" />
      <FrontStair position={[-0.36, 0.04, 0.86]} steps={4} height={0.44} width={0.36} depth={0.32} color="#7C5132" />
      <mesh geometry={gable} position={[0, 1.08, -0.06]} castShadow>
        <meshStandardMaterial color="#4D3D2D" roughness={0.94} />
      </mesh>
      {/* Coastal carved wooden canoe (Perahu) in front */}
      {detail === "high" && (
        <mesh position={[0.65, 0.1, 0.94]} rotation={[0, -0.3, 0]} castShadow>
          <boxGeometry args={[0.92, 0.1, 0.22]} />
          <meshStandardMaterial color="#6D3F24" roughness={0.84} />
        </mesh>
      )}
    </group>
  );
}

/** Papua Tengah: Rumah Honai (Single Tall Golden Mushroom Thatch Dome) */
export function RumahHonaiTengah({ isNight }: HouseModelProps) {
  const dome = getBellDomeGeometry(1.12, 0.96, 1.48, 22);
  return (
    <group>
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 0.98, 0.84, 18]} />
        <meshStandardMaterial color="#7C4E2E" roughness={0.88} />
      </mesh>
      {/* Low arched Honai doorway */}
      <mesh position={[0, 0.32, 0.94]}>
        <boxGeometry args={[0.38, 0.48, 0.08]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#21150F"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.65 : 0}
        />
      </mesh>
      <mesh geometry={dome} position={[0, 0.78, 0]} castShadow>
        <meshStandardMaterial color="#C89E52" roughness={0.95} />
      </mesh>
      {/* Top tied grass knot finial */}
      <mesh position={[0, 1.78, 0]}>
        <coneGeometry args={[0.12, 0.24, 10]} />
        <meshStandardMaterial color="#9E7835" roughness={0.92} />
      </mesh>
    </group>
  );
}

/** Papua Pegunungan: Kompleks Silimo & Honai Baliem (Twin Pilik/Ebei + Fence) */
export function RumahHonaiPegunungan({ isNight, detail = "high" }: HouseModelProps) {
  const mainDome = getBellDomeGeometry(0.96, 0.96, 1.38, 20);
  const sideDome = getBellDomeGeometry(0.62, 0.64, 1.4, 16);
  return (
    <group>
      {/* Curved wooden Silimo palisade fence arc in high detail */}
      {detail === "high" &&
        [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((x, idx) => (
          <mesh key={idx} position={[x, 0.28, -0.95 + Math.abs(x) * 0.22]} castShadow>
            <boxGeometry args={[0.14, 0.48, 0.06]} />
            <meshStandardMaterial color="#6D4428" roughness={0.9} />
          </mesh>
        ))}
      {/* Main Pilik Honai */}
      <group position={[-0.36, 0, 0.08]}>
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.78, 0.84, 0.72, 16]} />
          <meshStandardMaterial color="#6D4428" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.28, 0.8]}>
          <boxGeometry args={[0.32, 0.42, 0.06]} />
          <meshStandardMaterial
            color={isNight ? "#FFD479" : "#21150F"}
            emissive={isNight ? "#F2BC52" : "#000000"}
            emissiveIntensity={isNight ? 1.6 : 0}
          />
        </mesh>
        <mesh geometry={mainDome} position={[0, 0.68, 0]} castShadow>
          <meshStandardMaterial color="#8F7347" roughness={0.95} />
        </mesh>
      </group>
      {/* Companion Ebei Women's Honai */}
      <group position={[0.78, 0, 0.14]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.54, 0.48, 14]} />
          <meshStandardMaterial color="#6D4428" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.22, 0.52]}>
          <boxGeometry args={[0.22, 0.3, 0.05]} />
          <meshStandardMaterial
            color={isNight ? "#FFD479" : "#21150F"}
            emissive={isNight ? "#F2BC52" : "#000000"}
            emissiveIntensity={isNight ? 1.4 : 0}
          />
        </mesh>
        <mesh geometry={sideDome} position={[0, 0.46, 0]} castShadow>
          <meshStandardMaterial color="#9C7F50" roughness={0.95} />
        </mesh>
      </group>
    </group>
  );
}

/** Papua Selatan: Rumah Jew Asmat (Elevated Longhouse + Bisj Pole Carvings) */
export function RumahJewAsmat({ isNight, detail = "high" }: HouseModelProps) {
  const jewRoof = getGableRoofGeometry(1.22, 2.48, 0.76, false);
  return (
    <group>
      <StiltGrid xs={[-1.02, -0.5, 0, 0.5, 1.02]} zs={[-0.44, 0, 0.44]} height={0.48} radius={0.038} color="#442B1A" />
      <mesh position={[0, 0.51, 0]} castShadow>
        <boxGeometry args={[2.32, 0.08, 1.08]} />
        <meshStandardMaterial color="#7C5031" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.84, 0]} castShadow>
        <boxGeometry args={[2.18, 0.58, 0.88]} />
        <meshStandardMaterial color="#6D4428" roughness={0.9} />
      </mesh>
      {/* Open Asmat ceremonial doorway */}
      <mesh position={[0, 0.82, 0.45]}>
        <boxGeometry args={[0.38, 0.46, 0.04]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#221610"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      <FrontStair position={[0, 0.04, 0.7]} steps={4} height={0.48} width={0.36} depth={0.38} color="#5C3A21" />
      <mesh geometry={jewRoof} position={[0, 1.12, 0]} castShadow>
        <meshStandardMaterial color="#3E3228" roughness={0.94} />
      </mesh>
      {/* Twin Red-and-White Carved Asmat Bisj Poles */}
      {detail === "high" &&
        [-1.18, 1.18].map((x) => (
          <group key={x} position={[x, 0.04, 0.64]}>
            <mesh position={[0, 0.5, 0]} castShadow>
              <cylinderGeometry args={[0.042, 0.055, 0.96, 8]} />
              <meshStandardMaterial color="#F2EAE0" roughness={0.82} />
            </mesh>
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.046, 0.046, 0.24, 8]} />
              <meshStandardMaterial color="#A82C22" roughness={0.78} />
            </mesh>
          </group>
        ))}
    </group>
  );
}
