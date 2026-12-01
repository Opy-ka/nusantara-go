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

/** Aceh: Rumoh Aceh */
export function RumohAceh({ isNight, detail = "high" }: HouseModelProps) {
  const roof = getGableRoofGeometry(1.42, 2.24, 0.78, false);
  return (
    <group>
      <StiltGrid
        xs={[-0.88, -0.3, 0.3, 0.88]}
        zs={[-0.52, 0, 0.52]}
        height={0.54}
        color="#3D2618"
        stonePad={detail === "high"}
      />
      {/* Under-floor crossbeams */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[2.02, 0.08, 1.24]} />
        <meshStandardMaterial color="#4A2E1D" roughness={0.85} />
      </mesh>
      {/* Main body + recessed Seuramoe porch */}
      <mesh position={[0, 0.88, -0.08]} castShadow>
        <boxGeometry args={[1.92, 0.56, 0.96]} />
        <meshStandardMaterial color="#583420" roughness={0.82} />
      </mesh>
      {/* Carved golden-ochre Acehnese fascia band */}
      <mesh position={[0, 1.13, 0.41]}>
        <boxGeometry args={[1.94, 0.08, 0.03]} />
        <meshStandardMaterial color="#D49B35" roughness={0.55} />
      </mesh>
      <WindowRow
        count={4}
        spanX={1.32}
        y={0.9}
        z={0.41}
        isNight={isNight}
        winW={0.14}
        winH={0.22}
      />
      <FrontStair position={[0, 0.04, 0.74]} steps={5} height={0.52} width={0.42} depth={0.44} color="#5C3A21" />
      {/* Steep dark Rumbia gable */}
      <mesh geometry={roof} position={[0, 1.15, -0.02]} castShadow>
        <meshStandardMaterial color="#2E2621" roughness={0.92} />
      </mesh>
      {/* Ornamental triangular gable screens left/right */}
      {[-1.1, 1.1].map((x) => (
        <mesh key={x} position={[x, 1.38, -0.02]} rotation={[0, 0, x < 0 ? 0.14 : -0.14]}>
          <coneGeometry args={[0.38, 0.44, 3]} />
          <meshStandardMaterial color="#C89B49" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/** Sumatera Utara: Rumah Bolon Batak */
export function RumahBolon({ isNight, detail = "high" }: HouseModelProps) {
  const saddle = getSaddleRoofGeometry({
    length: 2.08,
    width: 1.56,
    ridgeY: 0.78,
    eaveY: 0.0,
    endRise: 0.52,
    eaveFlare: 0.16,
    overhangEnds: 0.36,
    curvePower: 2.0,
  });

  return (
    <group>
      <StiltGrid
        xs={[-0.56, 0, 0.56]}
        zs={[-0.68, 0, 0.68]}
        height={0.44}
        radius={0.055}
        color="#4B2F1D"
      />
      {/* Heavy horizontal crossbeams */}
      {[-0.68, 0.68].map((z) => (
        <mesh key={z} position={[0, 0.25, z]} castShadow>
          <boxGeometry args={[1.42, 0.08, 0.08]} />
          <meshStandardMaterial color="#3A2315" roughness={0.88} />
        </mesh>
      ))}
      {/* Outward-flared dark timber hull */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.92, 0.76, 0.52, 4]} />
        <meshStandardMaterial color="#5E3522" roughness={0.82} />
      </mesh>
      {/* Red-white-black Gorga Batak front band */}
      <mesh position={[0, 0.88, 0.72]}>
        <boxGeometry args={[1.08, 0.14, 0.04]} />
        <meshStandardMaterial color="#A82C22" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.75, 0.73]}>
        <boxGeometry args={[0.98, 0.05, 0.04]} />
        <meshStandardMaterial color="#F3EADF" roughness={0.65} />
      </mesh>
      {/* Front carved gable fill + doorway */}
      <mesh position={[0, 0.64, 0.74]}>
        <boxGeometry args={[0.26, 0.34, 0.04]} />
        <meshStandardMaterial
          color={isNight ? "#FFD479" : "#221610"}
          emissive={isNight ? "#F2BC52" : "#000000"}
          emissiveIntensity={isNight ? 1.4 : 0}
        />
      </mesh>
      {detail === "high" && (
        <FrontStair position={[0, 0.04, 0.9]} steps={4} height={0.44} width={0.32} depth={0.32} color="#5B3924" />
      )}
      {/* Painted Batak gable attic wall under saddle roof */}
      <mesh geometry={getGableRoofGeometry(1.34, 1.48, 0.72, true)} position={[0, 0.96, 0]} castShadow>
        <meshStandardMaterial color="#8F2E22" roughness={0.8} />
      </mesh>
      {/* Soaring concave Batak saddle roof */}
      <mesh geometry={saddle} position={[0, 0.96, 0.04]} castShadow>
        <meshStandardMaterial color="#2D2520" roughness={0.92} />
      </mesh>
      {/* Front golden buffalo-horn crest */}
      <CrossedFinial position={[0, 2.24, 1.38]} rotationY={Math.PI / 2} scale={1.1} color="#F2E4C8" />
    </group>
  );
}

/** Sumatera Barat: Rumah Gadang Pandai Sikek (6-Gonjong + Rangkiang) */
export function RumahGadang({ isNight, detail = "high" }: HouseModelProps) {
  const mainBay = getSaddleRoofGeometry({
    length: 1.08,
    width: 0.72,
    ridgeY: 0.56,
    eaveY: 0.0,
    endRise: 0.56,
    eaveFlare: 0.18,
    overhangEnds: 0.24,
    curvePower: 2.1,
  });
  const outerBay = getSaddleRoofGeometry({
    length: 1.08,
    width: 0.66,
    ridgeY: 0.64,
    eaveY: 0.0,
    endRise: 0.68,
    eaveFlare: 0.2,
    overhangEnds: 0.28,
    curvePower: 2.0,
  });
  const frontPorchBay = getSaddleRoofGeometry({
    length: 0.65,
    width: 0.5,
    ridgeY: 0.34,
    eaveY: 0.0,
    endRise: 0.32,
    overhangEnds: 0.14,
  });

  return (
    <group>
      <StiltGrid
        xs={[-0.95, -0.32, 0.32, 0.95]}
        zs={[-0.44, 0.44]}
        height={0.38}
        color="#4B2C1B"
      />
      {/* Maroon-gold carved Minang body */}
      <mesh position={[0, 0.68, 0]} castShadow>
        <boxGeometry args={[2.22, 0.56, 0.96]} />
        <meshStandardMaterial color="#7C261D" roughness={0.78} />
      </mesh>
      {/* Golden Ukiran Minang band */}
      <mesh position={[0, 0.93, 0.49]}>
        <boxGeometry args={[2.24, 0.06, 0.03]} />
        <meshStandardMaterial color="#E5B143" roughness={0.45} metalness={0.25} />
      </mesh>
      <WindowRow count={5} spanX={1.65} y={0.7} z={0.49} isNight={isNight} winW={0.14} winH={0.22} />

      {/* Entrance pavilion + front steps */}
      <mesh position={[0, 0.62, 0.56]} castShadow>
        <boxGeometry args={[0.48, 0.44, 0.34]} />
        <meshStandardMaterial color="#8F3124" roughness={0.78} />
      </mesh>
      <mesh geometry={frontPorchBay} position={[0, 0.84, 0.58]} castShadow>
        <meshStandardMaterial color="#363230" roughness={0.85} metalness={0.12} />
      </mesh>
      <FrontStair position={[0, 0.04, 0.86]} steps={4} height={0.36} width={0.34} depth={0.3} color="#6E462A" />

      {/* Inner Minang maroon-gold attic core beneath Gonjong roofs */}
      <mesh geometry={getGableRoofGeometry(0.92, 2.2, 0.5, false)} position={[0, 0.95, 0]} castShadow>
        <meshStandardMaterial color="#7C261D" roughness={0.8} />
      </mesh>
      {/* Inner & Outer soaring Gonjong horn bays aligned along X (spanning Z, horns pointing +X / -X) */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <mesh geometry={outerBay} position={[0, 0.95, -0.78]} castShadow>
          <meshStandardMaterial color="#2D2B2C" roughness={0.82} metalness={0.15} />
        </mesh>
        <mesh geometry={mainBay} position={[0, 0.95, -0.26]} castShadow>
          <meshStandardMaterial color="#353233" roughness={0.82} metalness={0.15} />
        </mesh>
        <mesh geometry={mainBay} position={[0, 0.95, 0.26]} castShadow>
          <meshStandardMaterial color="#353233" roughness={0.82} metalness={0.15} />
        </mesh>
        <mesh geometry={outerBay} position={[0, 0.95, 0.78]} castShadow>
          <meshStandardMaterial color="#2D2B2C" roughness={0.82} metalness={0.15} />
        </mesh>
      </group>

      {/* Miniature Rangkiang rice barn in High detail mode */}
      {detail === "high" && (
        <group position={[1.38, 0, 0.42]} scale={0.42}>
          <StiltGrid xs={[-0.3, 0.3]} zs={[-0.3, 0.3]} height={0.55} color="#4B2C1B" />
          <mesh position={[0, 0.88, 0]} castShadow>
            <boxGeometry args={[0.78, 0.62, 0.78]} />
            <meshStandardMaterial color="#873523" roughness={0.82} />
          </mesh>
          <mesh geometry={outerBay} position={[0, 1.18, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <meshStandardMaterial color="#2F2C2D" roughness={0.85} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/** Riau: Balai Selaso Jatuh Kembar */
export function SelasoJatuhKembar({ isNight }: HouseModelProps) {
  const mainRoof = getGableRoofGeometry(1.18, 1.9, 0.62, false);
  const wingRoof = getGableRoofGeometry(0.42, 2.05, 0.2, false);
  return (
    <group>
      <StiltGrid xs={[-0.86, 0, 0.86]} zs={[-0.64, 0.64]} height={0.34} color="#5C3A21" />
      {/* Twin lowered selasar verandah wings */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[2.08, 0.1, 1.56]} />
        <meshStandardMaterial color="#D9A844" roughness={0.75} />
      </mesh>
      {/* Yellow-gold Malay balustrades */}
      {[-0.75, 0.75].map((z) => (
        <mesh key={z} position={[0, 0.52, z]}>
          <boxGeometry args={[2.04, 0.14, 0.04]} />
          <meshStandardMaterial color="#F2BC52" roughness={0.65} />
        </mesh>
      ))}
      {/* Main raised hall */}
      <mesh position={[0, 0.76, 0]} castShadow>
        <boxGeometry args={[1.76, 0.62, 1.02]} />
        <meshStandardMaterial color="#DFBA67" roughness={0.78} />
      </mesh>
      <WindowRow count={4} spanX={1.25} y={0.76} z={0.52} isNight={isNight} frameColor="#2B6B52" />
      <FrontStair position={[0, 0.04, 0.92]} steps={4} height={0.36} width={0.42} depth={0.34} color="#96633B" />
      {/* Main gable & lowered twin selasar roofs */}
      <mesh geometry={mainRoof} position={[0, 1.06, 0]} castShadow>
        <meshStandardMaterial color="#8A3923" roughness={0.85} />
      </mesh>
      <mesh geometry={wingRoof} position={[0, 0.94, 0.64]} castShadow>
        <meshStandardMaterial color="#9B462B" roughness={0.86} />
      </mesh>
      <mesh geometry={wingRoof} position={[0, 0.94, -0.64]} castShadow>
        <meshStandardMaterial color="#9B462B" roughness={0.86} />
      </mesh>
      {/* Crossed Selembayung golden finials */}
      <CrossedFinial position={[-0.96, 1.66, 0]} rotationY={Math.PI / 2} color="#F2BC52" />
      <CrossedFinial position={[0.96, 1.66, 0]} rotationY={Math.PI / 2} color="#F2BC52" />
    </group>
  );
}

/** Kepulauan Riau: Rumah Belah Bubung */
export function RumahBelahBubung({ isNight }: HouseModelProps) {
  const roofLeft = getGableRoofGeometry(1.24, 0.88, 0.56, false);
  const roofRight = getGableRoofGeometry(1.24, 0.88, 0.56, false);
  return (
    <group>
      <StiltGrid xs={[-0.78, 0, 0.78]} zs={[-0.5, 0.5]} height={0.42} color="#533824" />
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.9, 0.1, 1.3]} />
        <meshStandardMaterial color="#9E7349" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.78, -0.05]} castShadow>
        <boxGeometry args={[1.66, 0.58, 0.98]} />
        <meshStandardMaterial color="#2D755C" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.05, 0.45]}>
        <boxGeometry args={[1.68, 0.06, 0.03]} />
        <meshStandardMaterial color="#F2BC52" roughness={0.5} />
      </mesh>
      <WindowRow count={3} spanX={1.1} y={0.78} z={0.45} isNight={isNight} frameColor="#F5EFE4" />
      <FrontStair position={[0, 0.04, 0.76]} steps={4} height={0.42} width={0.38} depth={0.34} color="#8D613A" />
      {/* Split-ridge ("Belah Bubung") dual pitched roof leaving breathing center vent */}
      <mesh geometry={roofLeft} position={[-0.43, 1.07, -0.02]} castShadow>
        <meshStandardMaterial color="#6D3723" roughness={0.86} />
      </mesh>
      <mesh geometry={roofRight} position={[0.43, 1.07, -0.02]} castShadow>
        <meshStandardMaterial color="#6D3723" roughness={0.86} />
      </mesh>
      <CrossedFinial position={[0, 1.62, 0.56]} color="#F2BC52" />
    </group>
  );
}

/** Jambi: Rumah Panggung Kajang Leko */
export function RumahKajangLeko({ isNight }: HouseModelProps) {
  const kajangRoof = getSaddleRoofGeometry({
    length: 2.15,
    width: 1.48,
    ridgeY: 0.66,
    eaveY: 0.0,
    endRise: 0.44,
    eaveFlare: 0.12,
    overhangEnds: 0.28,
    curvePower: 2.2,
  });
  return (
    <group>
      <StiltGrid xs={[-0.86, -0.28, 0.28, 0.86]} zs={[-0.5, 0.5]} height={0.48} color="#4F311D" />
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.95, 0.09, 1.24]} />
        <meshStandardMaterial color="#7C4D2D" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.84, 0]} castShadow>
        <boxGeometry args={[1.82, 0.6, 1.04]} />
        <meshStandardMaterial color="#C89352" roughness={0.78} />
      </mesh>
      <WindowRow count={4} spanX={1.25} y={0.84} z={0.53} isNight={isNight} frameColor="#F5EFE4" />
      <FrontStair position={[0, 0.04, 0.74]} steps={5} height={0.46} width={0.4} depth={0.36} color="#8D5832" />
      {/* Kajang boat-prow roof oriented left-to-right */}
      <mesh geometry={kajangRoof} position={[0, 1.12, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <meshStandardMaterial color="#4D3428" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.78, 0]} castShadow>
        <boxGeometry args={[2.12, 0.05, 0.05]} />
        <meshStandardMaterial color="#D49B35" roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Sumatera Selatan: Rumah Limas Palembang (5-Tier Kekijing + Tanduk Simbar) */
export function RumahLimas({ isNight }: HouseModelProps) {
  const hipRoof = getHipRoofGeometry(2.1, 1.6, 1.05, 0.82, true);
  return (
    <group>
      <StiltGrid xs={[-0.92, -0.3, 0.3, 0.92]} zs={[-0.64, 0, 0.64]} height={0.44} color="#4A2A1A" />
      {/* Stepped 5-tier Kekijing terraces */}
      {[
        { z: 0.72, y: 0.42, h: 0.1, d: 0.28 },
        { z: 0.5, y: 0.48, h: 0.1, d: 0.26 },
        { z: 0.28, y: 0.54, h: 0.12, d: 0.26 },
      ].map((t, i) => (
        <mesh key={i} position={[0, t.y, t.z]} castShadow receiveShadow>
          <boxGeometry args={[2.05, t.h, t.d]} />
          <meshStandardMaterial color="#9E6236" roughness={0.8} />
        </mesh>
      ))}
      {/* Red-and-gold Palembang wooden body */}
      <mesh position={[0, 0.88, -0.14]} castShadow>
        <boxGeometry args={[1.98, 0.62, 1.15]} />
        <meshStandardMaterial color="#9E3122" roughness={0.76} />
      </mesh>
      <mesh position={[0, 1.16, 0.44]}>
        <boxGeometry args={[2.0, 0.07, 0.03]} />
        <meshStandardMaterial color="#E5B143" roughness={0.45} metalness={0.25} />
      </mesh>
      <WindowRow count={4} spanX={1.38} y={0.9} z={0.45} isNight={isNight} frameColor="#E5B143" />
      {/* Twin Palembang side-front stairs */}
      <FrontStair position={[-0.58, 0.04, 0.96]} steps={4} height={0.38} width={0.34} depth={0.32} color="#8D5632" />
      <FrontStair position={[0.58, 0.04, 0.96]} steps={4} height={0.38} width={0.34} depth={0.32} color="#8D5632" />
      {/* Layered Limas hip roof */}
      <mesh geometry={hipRoof} position={[0, 1.18, -0.02]} castShadow>
        <meshStandardMaterial color="#8F3C23" roughness={0.82} />
      </mesh>
      {/* Twin golden Tanduk Simbar horn finials at Limas ridge */}
      <CrossedFinial position={[-0.5, 2.04, -0.02]} rotationY={Math.PI / 2} scale={1.15} color="#E5B143" />
      <CrossedFinial position={[0.5, 2.04, -0.02]} rotationY={Math.PI / 2} scale={1.15} color="#E5B143" />
    </group>
  );
}

/** Kep. Bangka Belitung: Gebong Memarong & Rumah Panggung */
export function RumahGebongMemarong({ isNight }: HouseModelProps) {
  const gable = getGableRoofGeometry(1.56, 2.06, 0.78, false);
  return (
    <group>
      <StiltGrid xs={[-0.78, 0, 0.78]} zs={[-0.52, 0.52]} height={0.42} color="#583C26" />
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[1.82, 0.1, 1.24]} />
        <meshStandardMaterial color="#845A3B" roughness={0.86} />
      </mesh>
      {/* Rustic timber/bark cabin */}
      <mesh position={[0, 0.78, -0.04]} castShadow>
        <boxGeometry args={[1.64, 0.58, 1.0]} />
        <meshStandardMaterial color="#9E734B" roughness={0.88} />
      </mesh>
      <WindowRow count={3} spanX={1.06} y={0.8} z={0.47} isNight={isNight} frameColor="#3D2618" />
      <FrontStair position={[0, 0.04, 0.74]} steps={4} height={0.4} width={0.36} depth={0.32} color="#7A5235" />
      <mesh geometry={gable} position={[0, 1.07, -0.02]} castShadow>
        <meshStandardMaterial color="#594633" roughness={0.94} />
      </mesh>
    </group>
  );
}

/** Bengkulu: Rumah Bubungan Lima */
export function RumahBubunganLima({ isNight }: HouseModelProps) {
  const roof = getHipRoofGeometry(2.05, 1.65, 0.92, 0.88, true);
  return (
    <group>
      <StiltGrid xs={[-0.84, 0, 0.84]} zs={[-0.56, 0.56]} height={0.46} color="#4A2E1D" />
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[1.95, 0.1, 1.4]} />
        <meshStandardMaterial color="#7C4E2E" roughness={0.84} />
      </mesh>
      {/* Cream-walled timber body */}
      <mesh position={[0, 0.84, -0.06]} castShadow>
        <boxGeometry args={[1.76, 0.62, 1.06]} />
        <meshStandardMaterial color="#E6D5B8" roughness={0.82} />
      </mesh>
      {/* Covered front Berendo verandah rail */}
      <mesh position={[0, 0.62, 0.66]}>
        <boxGeometry args={[1.88, 0.18, 0.05]} />
        <meshStandardMaterial color="#6D3F24" roughness={0.8} />
      </mesh>
      <WindowRow count={4} spanX={1.2} y={0.86} z={0.48} isNight={isNight} frameColor="#5C341D" />
      <FrontStair position={[0, 0.04, 0.84]} steps={5} height={0.44} width={0.4} depth={0.36} color="#7C4E2E" />
      {/* Steep 5-ridged Bengkulu hip roof */}
      <mesh geometry={roof} position={[0, 1.15, 0.02]} castShadow>
        <meshStandardMaterial color="#3D2C24" roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.06, 0.02]}>
        <boxGeometry args={[0.96, 0.06, 0.06]} />
        <meshStandardMaterial color="#D49B35" roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Lampung: Nuwo Sesat + Payung Agung Finial */
export function NuwoSesat({ isNight }: HouseModelProps) {
  const roof = getHipRoofGeometry(2.34, 1.56, 1.18, 0.72, true);
  return (
    <group>
      <StiltGrid xs={[-0.98, -0.32, 0.32, 0.98]} zs={[-0.55, 0.55]} height={0.46} color="#583622" />
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[2.18, 0.1, 1.32]} />
        <meshStandardMaterial color="#E2CFB0" roughness={0.82} />
      </mesh>
      {/* Cream-white council walls + golden-yellow Lampung trim */}
      <mesh position={[0, 0.82, -0.04]} castShadow>
        <boxGeometry args={[2.0, 0.58, 1.05]} />
        <meshStandardMaterial color="#F2EAE0" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.08, 0.5]}>
        <boxGeometry args={[2.04, 0.07, 0.03]} />
        <meshStandardMaterial color="#D49B35" roughness={0.45} />
      </mesh>
      <WindowRow count={4} spanX={1.4} y={0.84} z={0.5} isNight={isNight} frameColor="#A63826" />
      <FrontStair position={[0, 0.04, 0.8]} steps={5} height={0.44} width={0.44} depth={0.34} color="#9E6E46" />
      <mesh geometry={roof} position={[0, 1.11, 0]} castShadow>
        <meshStandardMaterial color="#4A352A" roughness={0.86} />
      </mesh>
      {/* Iconic 3-tier golden Payung Agung umbrella spire */}
      <group position={[0, 1.84, 0]}>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.36, 8]} />
          <meshStandardMaterial color="#D49B35" metalness={0.55} roughness={0.28} />
        </mesh>
        {[0.08, 0.19, 0.29].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} castShadow>
            <coneGeometry args={[0.2 - idx * 0.045, 0.07, 12]} />
            <meshStandardMaterial
              color={idx === 0 ? "#F2EDE1" : idx === 1 ? "#F2BC52" : "#B83424"}
              roughness={0.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
