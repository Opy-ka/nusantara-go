"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import { ExternalLink, ImageOff } from "lucide-react";
import * as THREE from "three";
import { Hotspot3D, Locale, Province } from "@/types/culture";
import { UI_COPY, t } from "@/lib/i18n";
import { RUMAH_ADAT_PHOTOS } from "@/data/rumahAdatPhotos";
import { RumahAdat3D } from "@/components/houses/RumahAdat3D";

function ArchitecturalModel({
  province,
  isNight,
}: {
  province: Province;
  isNight: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.42, 0]}>
      {/* Handcrafted wooden diorama plinth */}
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <cylinderGeometry args={[1.95, 2.08, 0.2, 32]} />
        <meshStandardMaterial
          color={isNight ? "#2B211A" : "#C7B89E"}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[1.82, 1.86, 0.06, 32]} />
        <meshStandardMaterial
          color={isNight ? "#2D4233" : "#6F8A64"}
          roughness={0.9}
        />
      </mesh>

      {/* Bespoke province-accurate 3D Rumah Adat */}
      <RumahAdat3D slug={province.slug} isNight={isNight} detail="high" />
    </group>
  );
}

interface HouseViewer3DProps {
  province: Province;
  locale: Locale;
  isNight: boolean;
}

export function HouseViewer3D({ province, locale, isNight }: HouseViewer3DProps) {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot3D | null>(
    province.houseHotspots?.[0] ?? null
  );
  const [portalNode, setPortalNode] = useState<HTMLDivElement | null>(null);

  const houseItem = province.items.find((i) => i.category === "rumah-adat");
  const photoRef = RUMAH_ADAT_PHOTOS[province.slug];

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-5 py-3.5">
        <div>
          <h2 className="font-serif text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
            {t(UI_COPY.houseViewerTitle, locale)}
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            {t(UI_COPY.houseViewerHint, locale)}
          </p>
        </div>
        <span className="rounded-full bg-[var(--bg-surface-strong)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
          {houseItem?.name[locale] ?? province.landmarkName[locale]}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative h-[340px] w-full lg:col-span-8 lg:h-[420px]">
          <Canvas
            shadows="percentage"
            dpr={[1, 2]}
            camera={{ position: [4.15, 2.75, 4.75], fov: 40 }}
          >
            <color attach="background" args={[isNight ? "#161210" : "#EAE2D2"]} />
            <hemisphereLight
              args={[
                isNight ? "#4A5C76" : "#FFF8EA",
                isNight ? "#1E1610" : "#6D5B47",
                isNight ? 0.45 : 0.72,
              ]}
            />
            <directionalLight
              castShadow
              position={[4.5, 6.5, 4.5]}
              intensity={isNight ? 0.95 : 2.15}
              color={isNight ? "#B8CCE0" : "#FFF1D6"}
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight
              position={[-4, 3, -3]}
              intensity={isNight ? 0.45 : 0.65}
              color={isNight ? "#6086A8" : "#DFECF5"}
            />
            {isNight && (
              <pointLight position={[0, 1.35, 1.55]} intensity={5.5} color="#F2BC52" />
            )}

            <ArchitecturalModel province={province} isNight={isNight} />

            {portalNode !== null &&
              province.houseHotspots?.map((hs, idx) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <Html
                    key={hs.id}
                    portal={{ current: portalNode }}
                    position={[hs.position[0], hs.position[1] - 0.42, hs.position[2]]}
                    center
                  >
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(hs)}
                      aria-label={hs.title[locale]}
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B35] ${
                        isSelected
                          ? "scale-115 bg-[#C4532D] text-[#F7F2E8] ring-2 ring-[#F2BC52]"
                          : "bg-[#231A14]/90 text-[#F2BC52] hover:scale-110"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  </Html>
                );
              })}

            <ContactShadows
              position={[0, -0.52, 0]}
              opacity={0.45}
              scale={7.2}
              blur={2.2}
              far={3}
              frames={1}
            />
            <OrbitControls
              makeDefault
              enablePan={false}
              minDistance={2.4}
              maxDistance={6.8}
              maxPolarAngle={Math.PI / 2.04}
            />
          </Canvas>
          <div
            ref={setPortalNode}
            className="pointer-events-none absolute inset-0 overflow-hidden [&>div]:pointer-events-auto"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-5 lg:col-span-4 lg:border-l lg:border-t-0">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {province.houseHotspots?.map((hs, idx) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => setActiveHotspot(hs)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeHotspot?.id === hs.id
                      ? "bg-[var(--accent)] text-[#F7F2E8]"
                      : "bg-[var(--bg-surface-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {idx + 1}. {hs.title[locale]}
                </button>
              ))}
            </div>

            {activeHotspot && (
              <div className="pt-1">
                <h3 className="font-serif text-base font-semibold text-[var(--ink-primary)]">
                  {activeHotspot.title[locale]}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activeHotspot.description[locale]}
                </p>
              </div>
            )}
          </div>

          {/* Verified Real-World Reference Photo Card */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold tracking-wide text-[var(--ink-muted)] uppercase">
              <span>
                {locale === "id" ? "Foto Referensi Asli" : "Real Reference Photo"}
              </span>
              {photoRef?.license && (
                <span className="rounded bg-[var(--bg-surface-strong)] px-1.5 py-0.5 text-[10px] font-medium normal-case text-[var(--ink-secondary)]">
                  {photoRef.license}
                </span>
              )}
            </div>

            {photoRef?.thumbUrl ? (
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoRef.thumbUrl}
                  alt={houseItem?.name[locale] ?? province.landmarkName[locale]}
                  loading="lazy"
                  className="h-16 w-24 shrink-0 rounded-lg border border-[var(--border-subtle)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-medium text-[var(--ink-primary)]">
                    {houseItem?.name[locale] ?? province.name[locale]}
                  </div>
                  <div className="truncate text-[11px] text-[var(--ink-muted)]">
                    {photoRef.author}
                  </div>
                  {photoRef.commonsUrl && (
                    <a
                      href={photoRef.commonsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent)] hover:underline"
                    >
                      <span>Wikimedia Commons</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 py-1 text-xs text-[var(--ink-muted)]">
                <ImageOff className="h-4 w-4 shrink-0" />
                <span>
                  {photoRef?.reviewNote ??
                    (locale === "id"
                      ? "Foto referensi terbuka belum tersedia di Wikimedia Commons."
                      : "Open-license reference photo pending manual curation.")}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
