"use client";

import React from "react";
import { HouseModelProps } from "./houseParts";
import {
  NuwoSesat,
  RumahBelahBubung,
  RumahBolon,
  RumahBubunganLima,
  RumahGadang,
  RumahGebongMemarong,
  RumahKajangLeko,
  RumahLimas,
  RumohAceh,
  SelasoJatuhKembar,
} from "./SumatraHouses3D";
import {
  BaleDajaCandiBentar,
  BaleLumbungNTB,
  BangsalKencono,
  ImahJulangNgapak,
  MbaruNiangNTT,
  RumahJoglo,
  RumahKebaya,
  RumahOsing,
  RumahSulahNyanda,
} from "./JawaBaliNusaHouses3D";
import {
  HumaBetang,
  RumahBaloyMayo,
  RumahBubunganTinggi,
  RumahLamin,
  RumahRadakng,
} from "./KalimantanHouses3D";
import {
  DulohupaGorontalo,
  IstanaMaligeButon,
  RumahBoyangMandar,
  RumahTambiLore,
  TongkonanToraja,
  WalewangkoMinahasa,
} from "./SulawesiHouses3D";
import {
  ModAkiAksa,
  RumahBaileo,
  RumahHonaiPegunungan,
  RumahHonaiTengah,
  RumahJewAsmat,
  RumahKambikPesisir,
  RumahKariwari,
  RumahSasadu,
} from "./MalukuPapuaHouses3D";

const HOUSE_MODEL_MAP: Record<string, React.ComponentType<HouseModelProps>> = {
  // Sumatra (10)
  aceh: RumohAceh,
  "sumatera-utara": RumahBolon,
  "sumatera-barat": RumahGadang,
  riau: SelasoJatuhKembar,
  "kepulauan-riau": RumahBelahBubung,
  jambi: RumahKajangLeko,
  "sumatera-selatan": RumahLimas,
  "kepulauan-bangka-belitung": RumahGebongMemarong,
  bengkulu: RumahBubunganLima,
  lampung: NuwoSesat,
  // Jawa, Bali & Nusa Tenggara (9)
  banten: RumahSulahNyanda,
  "dki-jakarta": RumahKebaya,
  "jawa-barat": ImahJulangNgapak,
  "jawa-tengah": RumahJoglo,
  "di-yogyakarta": BangsalKencono,
  "jawa-timur": RumahOsing,
  bali: BaleDajaCandiBentar,
  "nusa-tenggara-barat": BaleLumbungNTB,
  "nusa-tenggara-timur": MbaruNiangNTT,
  // Kalimantan (5)
  "kalimantan-barat": RumahRadakng,
  "kalimantan-tengah": HumaBetang,
  "kalimantan-selatan": RumahBubunganTinggi,
  "kalimantan-timur": RumahLamin,
  "kalimantan-utara": RumahBaloyMayo,
  // Sulawesi (6)
  "sulawesi-utara": WalewangkoMinahasa,
  gorontalo: DulohupaGorontalo,
  "sulawesi-tengah": RumahTambiLore,
  "sulawesi-barat": RumahBoyangMandar,
  "sulawesi-selatan": TongkonanToraja,
  "sulawesi-tenggara": IstanaMaligeButon,
  // Maluku & Papua (8)
  maluku: RumahBaileo,
  "maluku-utara": RumahSasadu,
  papua: RumahKariwari,
  "papua-barat": ModAkiAksa,
  "papua-barat-daya": RumahKambikPesisir,
  "papua-tengah": RumahHonaiTengah,
  "papua-pegunungan": RumahHonaiPegunungan,
  "papua-selatan": RumahJewAsmat,
};

export interface RumahAdat3DProps extends HouseModelProps {
  slug: string;
}

export function RumahAdat3D({
  slug,
  isNight,
  detail = "high",
}: RumahAdat3DProps) {
  const ModelComponent = HOUSE_MODEL_MAP[slug] ?? RumahJoglo;
  return <ModelComponent isNight={isNight} detail={detail} />;
}
