"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import gsap from "gsap";
import { CategoryKey, IslandKey, Locale, Province } from "@/types/culture";
import { ALL_PROVINCES, ISLAND_REGIONS } from "@/data/provinces";
import { BatikOcean } from "./BatikOcean";
import { ProvinceTile3D } from "./ProvinceTile3D";
import { Atmosphere3D } from "./Atmosphere3D";
import { PinisiShips3D } from "./PinisiShips3D";
import { StoryTrail3D } from "./StoryTrail3D";
import { StoryTour } from "@/data/storyTours";

const ARCHIPELAGO_CAMERA_POS: [number, number, number] = [0.2, 16.8, 20.8];
const ARCHIPELAGO_TARGET: [number, number, number] = [0.2, 0.2, 0.4];
const MIN_DISTANCE = 3.2;
const MAX_DISTANCE = 34;

export interface ZoomSignal {
  dir: "in" | "out";
  seq: number;
}

interface CameraRigProps {
  selectedProvince: Province | null;
  activeIsland: IslandKey | "all";
  isMenuOpen: boolean;
  zoomSignal: ZoomSignal | null;
  playIntro: boolean;
  reducedMotion: boolean;
  onIntroFinished: () => void;
}

function CameraRig({
  selectedProvince,
  activeIsland,
  isMenuOpen,
  zoomSignal,
  playIntro,
  reducedMotion,
  onIntroFinished,
}: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const activeTweensRef = useRef<gsap.core.Tween[]>([]);
  const introPlayedRef = useRef(false);
  const userInteractingRef = useRef(false);
  const zoomDirVec = useMemo(() => new THREE.Vector3(), []);

  const killTweens = () => {
    activeTweensRef.current.forEach((tw) => tw.kill());
    activeTweensRef.current = [];
  };

  // First-visit cinematic fly-in across the archipelago
  useEffect(() => {
    if (!playIntro || introPlayedRef.current || reducedMotion) {
      if (playIntro && !introPlayedRef.current) {
        introPlayedRef.current = true;
        onIntroFinished();
      }
      return;
    }
    introPlayedRef.current = true;
    camera.position.set(-14, 24, 29);
    const tw = gsap.to(camera.position, {
      x: ARCHIPELAGO_CAMERA_POS[0],
      y: ARCHIPELAGO_CAMERA_POS[1],
      z: ARCHIPELAGO_CAMERA_POS[2],
      duration: 2.0,
      ease: "power3.inOut",
      onComplete: () => onIntroFinished(),
    });
    activeTweensRef.current = [tw];
    return () => killTweens();
  }, [playIntro, reducedMotion, camera, onIntroFinished]);

  // Smooth camera transition to selected province, island region, or full archipelago
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    killTweens();

    let targetPos: [number, number, number] = ARCHIPELAGO_CAMERA_POS;
    let lookTarget: [number, number, number] = ARCHIPELAGO_TARGET;

    if (selectedProvince) {
      targetPos = selectedProvince.cameraOffset;
      lookTarget = [
        selectedProvince.center3D[0],
        0.35,
        selectedProvince.center3D[1],
      ];
    } else if (activeIsland !== "all") {
      const region = ISLAND_REGIONS.find((r) => r.key === activeIsland);
      if (region) {
        targetPos = region.cameraPos;
        lookTarget = region.cameraTarget;
      }
    }

    if (reducedMotion) {
      camera.position.set(...targetPos);
      controls.target.set(...lookTarget);
      controls.update();
      return;
    }

    const posTween = gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 1.2,
      ease: "power3.inOut",
    });
    const targetTween = gsap.to(controls.target, {
      x: lookTarget[0],
      y: lookTarget[1],
      z: lookTarget[2],
      duration: 1.2,
      ease: "power3.inOut",
      onUpdate: () => controls.update(),
    });

    activeTweensRef.current = [posTween, targetTween];
    return () => killTweens();
  }, [selectedProvince, activeIsland, camera, reducedMotion]);

  // Imperative zoom in / out buttons
  useEffect(() => {
    if (!zoomSignal || !controlsRef.current) return;
    const controls = controlsRef.current;
    killTweens();

    zoomDirVec.subVectors(camera.position, controls.target);
    const currentDist = zoomDirVec.length();
    const factor = zoomSignal.dir === "in" ? 0.76 : 1.3;
    const nextDist = THREE.MathUtils.clamp(
      currentDist * factor,
      MIN_DISTANCE + 0.2,
      MAX_DISTANCE - 0.5
    );
    zoomDirVec.normalize().multiplyScalar(nextDist);
    const nextPos = zoomDirVec.add(controls.target);

    if (reducedMotion) {
      camera.position.copy(nextPos);
      controls.update();
      return;
    }

    const tw = gsap.to(camera.position, {
      x: nextPos.x,
      y: nextPos.y,
      z: nextPos.z,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: () => controls.update(),
    });
    activeTweensRef.current = [tw];
  }, [zoomSignal, camera, reducedMotion, zoomDirVec]);

  // Gentle ambient camera drift while Welcome Menu is open (yields immediately to user drag or tween)
  useFrame((state, delta) => {
    if (
      !isMenuOpen ||
      reducedMotion ||
      selectedProvince ||
      userInteractingRef.current ||
      activeTweensRef.current.some((tw) => tw.isActive())
    ) {
      return;
    }
    const t = state.clock.elapsedTime;
    const driftX = ARCHIPELAGO_CAMERA_POS[0] + Math.sin(t * 0.22) * 2.2;
    const driftZ = ARCHIPELAGO_CAMERA_POS[2] + Math.cos(t * 0.16) * 0.9;
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      driftX,
      Math.min(1, delta * 1.4)
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      driftZ,
      Math.min(1, delta * 1.4)
    );
    controlsRef.current?.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={MIN_DISTANCE}
      maxDistance={MAX_DISTANCE}
      maxPolarAngle={Math.PI / 2.2}
      minPolarAngle={0.25}
      target={ARCHIPELAGO_TARGET}
      onStart={() => {
        userInteractingRef.current = true;
        killTweens();
      }}
      onEnd={() => {
        userInteractingRef.current = false;
      }}
    />
  );
}

interface DioramaCanvasProps {
  locale: Locale;
  isNight: boolean;
  activeIsland: IslandKey | "all";
  activeCategory: CategoryKey | "all";
  activeTour?: StoryTour | null;
  isMenuOpen?: boolean;
  zoomSignal?: ZoomSignal | null;
  selectedProvince: Province | null;
  stamps: Record<string, unknown>;
  playIntro: boolean;
  onIntroFinished: () => void;
  onSelectProvince: (province: Province | null) => void;
  onHoverProvince: (slug: string | null) => void;
}

export function DioramaCanvas({
  locale,
  isNight,
  activeIsland,
  activeCategory,
  activeTour = null,
  isMenuOpen = false,
  zoomSignal = null,
  selectedProvince,
  stamps,
  playIntro,
  onIntroFinished,
  onSelectProvince,
  onHoverProvince,
}: DioramaCanvasProps) {
  const [dpr, setDpr] = useState<number | [number, number]>([1, 2]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [portalNode, setPortalNode] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <Canvas
        shadows="percentage"
        dpr={dpr}
        camera={{
          position: ARCHIPELAGO_CAMERA_POS,
          fov: 42,
          near: 0.1,
          far: 150,
        }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onPointerMissed={() => onSelectProvince(null)}
      >
        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr([1, 2])}
          flipflops={3}
          onFallback={() => setDpr(1)}
        />
        <Atmosphere3D isNight={isNight} reducedMotion={reducedMotion} />
        <BatikOcean isNight={isNight} reducedMotion={reducedMotion} />
        <PinisiShips3D isNight={isNight} reducedMotion={reducedMotion} />
        <StoryTrail3D tour={activeTour} />

        {/* All 38 Active Provinces of Indonesia */}
        {ALL_PROVINCES.map((province) => {
          const isSelected = selectedProvince?.slug === province.slug;
          const isDimmed = selectedProvince !== null && !isSelected;
          const showLabel = selectedProvince === null;

          return (
            <ProvinceTile3D
              key={province.slug}
              province={province}
              locale={locale}
              activeCategory={activeCategory}
              isSelected={isSelected}
              isDimmed={isDimmed}
              showLabel={showLabel}
              hasStamp={Boolean(stamps[province.slug])}
              isNight={isNight}
              reducedMotion={reducedMotion}
              portalNode={portalNode}
              onSelect={(p) => onSelectProvince(p)}
              onHoverChange={onHoverProvince}
            />
          );
        })}

        <CameraRig
          selectedProvince={selectedProvince}
          activeIsland={activeIsland}
          isMenuOpen={isMenuOpen}
          zoomSignal={zoomSignal}
          playIntro={playIntro}
          reducedMotion={reducedMotion}
          onIntroFinished={onIntroFinished}
        />
      </Canvas>

      {/* State-tracked portal node guarantees non-null mount for drei <Html> and stays below Drawer (z-30) */}
      <div
        ref={setPortalNode}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      />

      {playIntro && !reducedMotion && !isMenuOpen && (
        <button
          type="button"
          onClick={onIntroFinished}
          className="absolute right-18 bottom-4 z-30 rounded-full border border-white/20 bg-[#1B1410]/85 px-4 py-2 text-xs font-medium text-[#F7F2E8] shadow-[var(--shadow-float)] backdrop-blur-md transition-colors hover:bg-[#1B1410]"
        >
          {locale === "id" ? "Lewati intro" : "Skip intro"}
        </button>
      )}
    </div>
  );
}
