"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import {
  createExtrudedPrismGeometry,
  getBellDomeGeometry,
  getCandiBentarHalfGeometry,
  getGableRoofGeometry,
  getHipRoofGeometry,
  getLumbungRoofGeometry,
} from "./houseGeometry";
import {
  CrossedFinial,
  FrontStair,
  HouseModelProps,
  StiltGrid,
  WindowRow,
} from "./houseParts";

/** Banten: Rumah Sulah Nyanda (Baduy) */
export function RumahSulahNyanda({ isNight }: HouseModelProps) {
  // Asymmetric backward-reclining ("Sulah Nyanda") roof profile along Z
  const sulahRoof = useMemo(() => {
    const pts = [
      new THREE.Vector2(-0.98, -0.14),
      new THREE.Vector2(0.84, 0.04),
      new THREE.Vector2(0.18, 0.72),
    ];
    const g = createExtrudedPrismGeometry(pts, 2.05);
    g.rotateY(-Math.PI / 2);
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group>
      <StiltGrid
        xs={[-0.74, 0, 0.74]}
        zs={[-0.48, 0.48]}
        height={0.34}
        color="#5C4430"
        stonePad
      />
      <mesh position={[0, 0.37, 0.05]} castShadow>
        <boxGeometry args={[1.82, 0.08, 1.24]} />
        <meshStandardMaterial color="#8B6F4B" roughness={0.9} />
      </mesh>
      {/* Woven bamboo Bilik walls */}
      <mesh position={[0, 0.72, -0.05]} castShadow>
        <boxGeometry args={[1.7, 0.64, 0.94]} />
        <meshStandardMaterial color="#D8C299" roughness={0.92} />
      </mesh>
      {/* Narrow Golodog bamboo front stair */}
      <FrontStair position={[0.42, 0.04, 0.74]} steps={3} height={0.34} width={0.34} depth={0.28} color="#9C7A4D" />
      <mesh position={[0.42, 0.68, 0.43]}>
        <boxGeometry args={[0.28, 0.42, 0.03]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#2D2118"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.4 : 0}
        />
      </mesh>
      <mesh geometry={sulahRoof} position={[0, 1.02, -0.02]} castShadow>
        <meshStandardMaterial color="#3E2F23" roughness={0.94} />
      </mesh>
    </group>
  );
}

/** DKI Jakarta: Rumah Kebaya Betawi (Langkan Verandah + Gigi Balang Trim) */
export function RumahKebaya({ isNight }: HouseModelProps) {
  const mainGable = getGableRoofGeometry(1.16, 2.15, 0.66, false);
  const porchApron = getHipRoofGeometry(2.22, 0.85, 2.08, 0.3, true);
  return (
    <group>
      {/* Elevated tiled floor podium */}
      <mesh position={[0, 0.12, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[2.22, 0.18, 1.82]} />
        <meshStandardMaterial color="#A85C3A" roughness={0.78} />
      </mesh>
      {/* Front stairs onto spacious Betawi verandah */}
      <FrontStair position={[0, 0.04, 1.08]} steps={2} height={0.18} width={0.62} depth={0.22} color="#C7B89E" />
      {/* Main white/cream house rear half */}
      <mesh position={[0, 0.6, -0.26]} castShadow>
        <boxGeometry args={[1.98, 0.8, 0.96]} />
        <meshStandardMaterial color="#F2EAE0" roughness={0.82} />
      </mesh>
      {/* Green Betawi shuttered windows & door */}
      <WindowRow count={4} spanX={1.36} y={0.62} z={0.23} isNight={isNight} winW={0.18} winH={0.34} frameColor="#236E48" />
      {/* Open Verandah Columns */}
      {[-0.92, -0.32, 0.32, 0.92].map((x) => (
        <mesh key={x} position={[x, 0.58, 0.92]} castShadow>
          <boxGeometry args={[0.07, 0.76, 0.07]} />
          <meshStandardMaterial color="#F7F2E8" roughness={0.65} />
        </mesh>
      ))}
      {/* Signature Yellow-Green Pagar Langkan wooden railing */}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.34, 0.92]}>
          <boxGeometry args={[0.6, 0.24, 0.04]} />
          <meshStandardMaterial color="#E5B143" roughness={0.65} />
        </mesh>
      ))}
      {/* Main terracotta Kebaya gable + swept porch apron */}
      <mesh geometry={mainGable} position={[0, 1.0, -0.24]} castShadow>
        <meshStandardMaterial color="#9E4226" roughness={0.82} />
      </mesh>
      <mesh geometry={porchApron} position={[0, 0.84, 0.62]} castShadow>
        <meshStandardMaterial color="#B34F2E" roughness={0.82} />
      </mesh>
      {/* Gigi Balang jagged golden fascia along front eave */}
      {Array.from({ length: 11 }).map((_, i) => (
        <mesh key={i} position={[-1.0 + i * 0.2, 0.83, 1.05]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.08, 0.1, 3]} />
          <meshStandardMaterial color="#F2BC52" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

/** Jawa Barat: Imah Julang Ngapak + Capit Hurang */
export function ImahJulangNgapak({ isNight }: HouseModelProps) {
  // Custom spread-wing Julang Ngapak roof profile spanning Z
  const spreadWings = useMemo(() => {
    const pts = [
      new THREE.Vector2(-1.12, -0.1),
      new THREE.Vector2(-0.56, 0.16),
      new THREE.Vector2(0, 0.74),
      new THREE.Vector2(0.56, 0.16),
      new THREE.Vector2(1.12, -0.1),
      new THREE.Vector2(0, 0.62),
    ];
    const g = createExtrudedPrismGeometry(pts, 2.1);
    g.rotateY(Math.PI / 2);
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group>
      <StiltGrid xs={[-0.82, 0, 0.82]} zs={[-0.48, 0.48]} height={0.28} color="#4D3220" stonePad />
      <mesh position={[0, 0.62, 0]} castShadow>
        <boxGeometry args={[1.82, 0.64, 1.06]} />
        <meshStandardMaterial color="#E5D5BA" roughness={0.88} />
      </mesh>
      {/* Horizontal dark timber wainscot */}
      <mesh position={[0, 0.42, 0.01]}>
        <boxGeometry args={[1.84, 0.24, 1.08]} />
        <meshStandardMaterial color="#6D4428" roughness={0.85} />
      </mesh>
      <WindowRow count={3} spanX={1.15} y={0.68} z={0.55} isNight={isNight} frameColor="#5C3A21" />
      <FrontStair position={[0, 0.04, 0.72]} steps={3} height={0.28} width={0.42} depth={0.28} color="#7C5132" />
      {/* Wide spread-wing roof */}
      <mesh geometry={spreadWings} position={[0, 0.94, 0]} castShadow>
        <meshStandardMaterial color="#8F3F26" roughness={0.82} />
      </mesh>
      {/* Crossed Capit Hurang horns at left/right ridge tips */}
      <CrossedFinial position={[-1.02, 1.66, 0]} rotationY={Math.PI / 2} color="#3D2B22" />
      <CrossedFinial position={[1.02, 1.66, 0]} rotationY={Math.PI / 2} color="#3D2B22" />
    </group>
  );
}

/** Jawa Tengah: Rumah Joglo Kudus (4 Saka Guru + 2-Tier Brunjung/Penanggap Hip Roof) */
export function RumahJoglo({ isNight }: HouseModelProps) {
  const penanggap = getHipRoofGeometry(2.35, 2.08, 1.28, 0.36, true);
  const brunjung = getHipRoofGeometry(1.18, 1.04, 0.38, 0.74, true);
  return (
    <group>
      {/* Stone Batur podium */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.16, 0.16, 1.88]} />
        <meshStandardMaterial color="#9E9384" roughness={0.88} />
      </mesh>
      <FrontStair position={[0, 0.04, 1.04]} steps={2} height={0.16} width={0.56} depth={0.22} color="#A89C8D" />
      {/* Outer teak colonnade */}
      <StiltGrid xs={[-0.95, 0, 0.95]} zs={[-0.8, 0.8]} baseY={0.2} height={0.68} radius={0.036} color="#5C3A21" />
      {/* 4 Sacred central Saka Guru pillars */}
      <StiltGrid xs={[-0.36, 0.36]} zs={[-0.34, 0.34]} baseY={0.2} height={0.94} radius={0.055} color="#4A2B16" />
      {/* Rear carved teak Dalem enclosure */}
      <mesh position={[0, 0.56, -0.35]} castShadow>
        <boxGeometry args={[1.65, 0.68, 0.65]} />
        <meshStandardMaterial color="#6D3F22" roughness={0.8} />
      </mesh>
      <WindowRow count={3} spanX={1.0} y={0.58} z={-0.01} isNight={isNight} />
      {/* Warm central lantern glowing under Tumpang Sari */}
      <mesh position={[0, 0.82, 0.1]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial
          color="#F2BC52"
          emissive="#F2BC52"
          emissiveIntensity={isNight ? 2.1 : 0.35}
        />
      </mesh>
      {/* 2-Tier Joglo Roof: Penanggap + soaring Brunjung */}
      <mesh geometry={penanggap} position={[0, 0.86, 0]} castShadow>
        <meshStandardMaterial color="#A84C2C" roughness={0.82} />
      </mesh>
      <mesh geometry={brunjung} position={[0, 1.12, 0]} castShadow>
        <meshStandardMaterial color="#87351D" roughness={0.8} />
      </mesh>
      {/* Ridge Wuwungan crown */}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[0.42, 0.07, 0.07]} />
        <meshStandardMaterial color="#D49B35" roughness={0.45} />
      </mesh>
    </group>
  );
}

/** DI Yogyakarta: Bangsal Kencono Keraton (Green & Gold Prada Pillars + Joglo Sinom) */
export function BangsalKencono({ isNight }: HouseModelProps) {
  const penanggap = getHipRoofGeometry(2.42, 2.14, 1.32, 0.34, true);
  const brunjung = getHipRoofGeometry(1.16, 1.06, 0.34, 0.72, true);
  return (
    <group>
      {/* Stepped royal marble podium */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.28, 0.12, 2.02]} />
        <meshStandardMaterial color="#DCD5C6" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.1, 1.76]} />
        <meshStandardMaterial color="#EDE7DA" roughness={0.55} />
      </mesh>
      {/* Iconic Keraton Emerald-Green & Gold Prada pillars */}
      <StiltGrid xs={[-0.86, -0.3, 0.3, 0.86]} zs={[-0.72, 0.72]} baseY={0.25} height={0.68} radius={0.036} color="#1F4F38" />
      <StiltGrid xs={[-0.36, 0.36]} zs={[-0.32, 0.32]} baseY={0.25} height={0.94} radius={0.052} color="#18402C" />
      {/* Gilded gold column capitals */}
      {[-0.36, 0.36].map((x) =>
        [-0.32, 0.32].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.88, z]}>
            <cylinderGeometry args={[0.07, 0.07, 0.08, 8]} />
            <meshStandardMaterial color="#E5B143" metalness={0.55} roughness={0.28} />
          </mesh>
        ))
      )}
      {/* Crimson & Gold inner Tumpang Sari glow */}
      <mesh position={[0, 0.96, 0]}>
        <boxGeometry args={[0.78, 0.1, 0.7]} />
        <meshStandardMaterial color="#8F281E" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial
          color="#FFD479"
          emissive="#F2BC52"
          emissiveIntensity={isNight ? 2.2 : 0.4}
        />
      </mesh>
      <mesh geometry={penanggap} position={[0, 0.91, 0]} castShadow>
        <meshStandardMaterial color="#6D3424" roughness={0.8} />
      </mesh>
      <mesh geometry={brunjung} position={[0, 1.16, 0]} castShadow>
        <meshStandardMaterial color="#58261A" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.93, 0]}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial color="#E5B143" metalness={0.65} roughness={0.24} />
      </mesh>
    </group>
  );
}

/** Jawa Timur: Rumah Osing Banyuwangi (Tikel Balung 3-Ridge Roof) */
export function RumahOsing({ isNight }: HouseModelProps) {
  const mainGable = getGableRoofGeometry(1.18, 1.96, 0.68, false);
  const frontGable = getGableRoofGeometry(0.66, 1.88, 0.34, false);
  const backEave = getGableRoofGeometry(0.55, 1.86, 0.28, false);
  return (
    <group>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.04, 0.16, 1.72]} />
        <meshStandardMaterial color="#9E8F7E" roughness={0.86} />
      </mesh>
      {/* Carved teak front + woven bamboo walls */}
      <mesh position={[0, 0.56, -0.04]} castShadow>
        <boxGeometry args={[1.76, 0.72, 1.05]} />
        <meshStandardMaterial color="#633D24" roughness={0.82} />
      </mesh>
      {/* Open Ampok verandah pillars */}
      <StiltGrid xs={[-0.84, 0, 0.84]} zs={[0.74]} baseY={0.2} height={0.64} radius={0.036} color="#4A2B18" />
      <WindowRow count={3} spanX={1.1} y={0.58} z={0.49} isNight={isNight} />
      {/* Characteristic Tikel Balung multi-gable roof */}
      <mesh geometry={mainGable} position={[0, 0.91, -0.02]} castShadow>
        <meshStandardMaterial color="#9C4327" roughness={0.82} />
      </mesh>
      <mesh geometry={frontGable} position={[0, 0.82, 0.54]} castShadow>
        <meshStandardMaterial color="#AD4E2E" roughness={0.82} />
      </mesh>
      <mesh geometry={backEave} position={[0, 0.82, -0.58]} castShadow>
        <meshStandardMaterial color="#8A3921" roughness={0.84} />
      </mesh>
    </group>
  );
}

/** Bali: Bale Daja & Foreground Split Gate Candi Bentar */
export function BaleDajaCandiBentar({ isNight, detail = "high" }: HouseModelProps) {
  const halfGate = getCandiBentarHalfGeometry(0.46, 1.24, 0.28);
  const baleRoof = getHipRoofGeometry(1.75, 1.28, 0.65, 0.68, true);
  return (
    <group>
      {/* Foreground Candi Bentar split gate */}
      <group position={[0, 0.05, 0.82]}>
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <boxGeometry args={[1.65, 0.12, 0.44]} />
          <meshStandardMaterial color="#C8BCAA" roughness={0.86} />
        </mesh>
        {/* Left & Right sheer split brick towers */}
        <mesh geometry={halfGate} position={[-0.24, 0.12, 0]} rotation={[0, Math.PI, 0]} castShadow>
          <meshStandardMaterial color="#B54D32" roughness={0.82} />
        </mesh>
        <mesh geometry={halfGate} position={[0.24, 0.12, 0]} castShadow>
          <meshStandardMaterial color="#B54D32" roughness={0.82} />
        </mesh>
      </group>

      {/* Rear Balinese Bale Daja pavilion */}
      <group position={[0, 0.05, -0.34]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.28, 1.15]} />
          <meshStandardMaterial color="#BA5236" roughness={0.84} />
        </mesh>
        <StiltGrid xs={[-0.68, 0, 0.68]} zs={[-0.44, 0.44]} baseY={0.28} height={0.58} radius={0.04} color="#8A2A1E" />
        {/* Carved gilded rear Bale wall */}
        <mesh position={[0, 0.56, -0.32]} castShadow>
          <boxGeometry args={[1.38, 0.56, 0.22]} />
          <meshStandardMaterial color="#9E3122" roughness={0.78} />
        </mesh>
        <mesh geometry={baleRoof} position={[0, 0.85, 0]} castShadow>
          <meshStandardMaterial color="#2D2621" roughness={0.92} />
        </mesh>
        <mesh position={[0, 1.56, 0]}>
          <octahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial
            color="#E5B143"
            metalness={0.6}
            roughness={0.25}
            emissive="#F2BC52"
            emissiveIntensity={isNight ? 1.4 : 0.2}
          />
        </mesh>
      </group>
      {detail === "high" && (
        <FrontStair position={[0, 0.04, 1.06]} steps={3} height={0.18} width={0.44} depth={0.22} color="#B8AC99" />
      )}
    </group>
  );
}

/** Nusa Tenggara Barat: Bale Lumbung Sasak (Desa Sade Horseshoe Arch) */
export function BaleLumbungNTB({ isNight }: HouseModelProps) {
  const lumbungArch = getLumbungRoofGeometry(1.52, 1.44, 1.38);
  return (
    <group>
      {/* Stone ground pad & shaded lower bamboo deck */}
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[1.35, 0.06, 1.32]} />
        <meshStandardMaterial color="#A89476" roughness={0.9} />
      </mesh>
      {/* 4 sturdy timber pillars with signature round rat-guard discs */}
      {[-0.44, 0.44].map((x) =>
        [-0.42, 0.42].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0.08, z]}>
            <mesh position={[0, 0.34, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.06, 0.68, 8]} />
              <meshStandardMaterial color="#4D311E" roughness={0.86} />
            </mesh>
            {/* Jelepeng rat-guard wooden disc */}
            <mesh position={[0, 0.56, 0]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.04, 14]} />
              <meshStandardMaterial color="#7C5031" roughness={0.82} />
            </mesh>
          </group>
        ))
      )}
      {/* Lower shaded seating platform (Berugaq) */}
      <mesh position={[0, 0.26, 0]} castShadow>
        <boxGeometry args={[1.08, 0.08, 1.04]} />
        <meshStandardMaterial color="#9E744B" roughness={0.88} />
      </mesh>
      {/* Parabolic arched alang-alang thatch granary roof */}
      <mesh geometry={lumbungArch} position={[0, 0.68, 0]} castShadow>
        <meshStandardMaterial color="#8A6E44" roughness={0.94} />
      </mesh>
      {/* Recessed front timber loft face & tiny granary hatch */}
      <mesh position={[0, 1.08, 0.68]}>
        <boxGeometry args={[0.64, 0.56, 0.06]} />
        <meshStandardMaterial color="#4A2E1B" roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.12, 0.72]}>
        <boxGeometry args={[0.24, 0.28, 0.04]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#231710"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.4 : 0}
        />
      </mesh>
      <FrontStair position={[0, 0.28, 0.78]} steps={4} height={0.44} width={0.26} depth={0.22} color="#7A5233" />
    </group>
  );
}

/** Nusa Tenggara Timur: Mbaru Niang (Wae Rebo Tall Conical Thatch) */
export function MbaruNiangNTT({ isNight }: HouseModelProps) {
  const bellCone = getBellDomeGeometry(1.18, 1.88, 0.76, 20);
  return (
    <group>
      {/* Circular stone foundation */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.08, 1.14, 0.14, 20]} />
        <meshStandardMaterial color="#8D8579" roughness={0.92} />
      </mesh>
      {/* Timber cylindrical wall drum */}
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.88, 0.92, 0.36, 18]} />
        <meshStandardMaterial color="#583A25" roughness={0.88} />
      </mesh>
      {/* Entry doorway */}
      <mesh position={[0, 0.32, 0.9]}>
        <boxGeometry args={[0.26, 0.32, 0.06]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#221610"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.6 : 0}
        />
      </mesh>
      {/* Towering conical palm-fiber Mbaru Niang roof */}
      <mesh geometry={bellCone} position={[0, 0.44, 0]} castShadow>
        <meshStandardMaterial color="#403227" roughness={0.95} />
      </mesh>
      {/* Horizontal woven rattan binding rings */}
      {[0.72, 1.18, 1.62].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.96 - idx * 0.27, 0.02, 6, 24]} />
          <meshStandardMaterial color="#2A2018" roughness={0.9} />
        </mesh>
      ))}
      {/* Apex wooden Ngando finial */}
      <mesh position={[0, 2.38, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.035, 0.24, 8]} />
        <meshStandardMaterial color="#D49B35" roughness={0.5} />
      </mesh>
    </group>
  );
}
