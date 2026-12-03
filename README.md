<div align="center">

<img src="./src/app/icon.svg" alt="Nusantara.go Kawung Compass Logo" width="76" height="76" />

# Nusantara.go

**Atlas Diorama 3D Interaktif Warisan Budaya 38 Provinsi Indonesia**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js_+_R3F-0.175-1B4D5C?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Provinces](https://img.shields.io/badge/Cakupan-38_Provinsi-C4532D?style=flat-square)](#daftar-38-provinsi--rumah-adat-3d)
[![Cultural Entries](https://img.shields.io/badge/Khazanah-342_Entri_Budaya-D49B35?style=flat-square)](#fitur-unggulan)
[![Bilingual](https://img.shields.io/badge/Bahasa-ID_%2F_EN-2D6A4F?style=flat-square)](#fitur-unggulan)

<p align="center">
  <a href="#tentang-proyek">Tentang Proyek</a> •
  <a href="#galeri-antarmuka--diorama-3d">Galeri Visual</a> •
  <a href="#fitur-unggulan">Fitur Unggulan</a> •
  <a href="#daftar-38-provinsi--rumah-adat-3d">38 Rumah Adat</a> •
  <a href="#menjalankan-secara-lokal">Instalasi</a>
</p>

<img src="./docs/screenshots/map-3d-indonesia.png" alt="Peta Diorama 3D Nusantara 38 Provinsi" width="100%" />

</div>

---

## Tentang Proyek

**Nusantara.go** adalah web interaktif edukasi budaya Indonesia bergaya *"Diorama Nusantara"* yang memetakan **seluruh 38 provinsi Indonesia** dari Sabang sampai Merauke di atas lempeng peta GeoJSON 3D nyata. Pengunjung dapat memutar kepulauan di atas laut bermotif batik *Kawung* & *Parang*, menelusuri **38 model Rumah Adat 3D prosedural** yang akurat terhadap foto aslinya, mengikuti tur kuratorial, bermain kuis tebak budaya 3D, hingga mengoleksi **38 stempel Paspor Budaya** unik bermotif batik/tenun daerah.

---

## Galeri Antarmuka & Diorama 3D

### 1. Menu Utama & Peta Diorama Kepulauan 3D

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/welcome-menu.png" alt="Menu Selamat Datang Nusantara.go" />
      <br />
      <strong>Menu Utama (Double-Bezel)</strong> — Pintu masuk menuju Peta 3D, Tur Jalur Budaya, Mini-Game Tebak Provinsi, Pustaka & Bunyi, serta Perbandingan Provinsi.
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/map-3d-indonesia.png" alt="Peta Diorama 3D Indonesia 38 Provinsi" />
      <br />
      <strong>Peta Kepulauan 3D (Siang / Malam)</strong> — Siluet GeoJSON asli 38 provinsi di atas shader laut batik, bilah kaca mengambang <code>⌘K</code>, dan miniatur Rumah Adat per wilayah.
    </td>
  </tr>
</table>

### 2. Diorama 38 Rumah Adat 3D & Foto Referensi Asli

Setiap halaman provinsi menampilkan model arsitektur 3D interaktif yang dirancang khusus mengikuti proporsi atap, tiang panggung, ornamen ukiran, serta tangga aslinya—lengkap dengan **Kartu Foto Referensi Asli** berlisensi terbuka dari Wikimedia Commons:

<table>
  <tr>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-rumah-gadang.png" alt="Rumah Gadang 3D — Sumatera Barat" />
      <br />
      <strong>Sumatera Barat</strong><br />
      <sub>Rumah Gadang (6 Gonjong + Rangkiang)</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-tongkonan.png" alt="Tongkonan 3D — Sulawesi Selatan" />
      <br />
      <strong>Sulawesi Selatan</strong><br />
      <sub>Tongkonan Toraja (Tulak Somba & Tanduk)</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-bubungan-tinggi.png" alt="Rumah Bubungan Tinggi 3D — Kalimantan Selatan" />
      <br />
      <strong>Kalimantan Selatan</strong><br />
      <sub>Bubungan Tinggi 45° & Sayap Anjung</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-bale-lumbung.png" alt="Bale Lumbung Sasak 3D — Nusa Tenggara Barat" />
      <br />
      <strong>Nusa Tenggara Barat</strong><br />
      <sub>Bale Lumbung Sasak & Piringan Jelepeng</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-bali-candi-bentar.png" alt="Bale Daja dan Gapura Candi Bentar 3D — Bali" />
      <br />
      <strong>Bali</strong><br />
      <sub>Gapura Candi Bentar & Bale Daja</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/screenshots/house-mod-aki-aksa.png" alt="Mod Aki Aksa Rumah Kaki Seribu 3D — Papua Barat" />
      <br />
      <strong>Papua Barat</strong><br />
      <sub>Mod Aki Aksa (35 Tiang Kaki Seribu)</sub>
    </td>
  </tr>
</table>

### 3. Pengalaman Responsif di Layar Mobile (`375px`)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/mobile-welcome.png" alt="Tampilan Mobile Menu Selamat Datang" width="260" />
      <br />
      <sub>Menu Utama Mobile (Terstruktur & Tanpa Overflow)</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/mobile-map.png" alt="Tampilan Mobile Peta Diorama 3D" width="260" />
      <br />
      <sub>Peta 3D Mobile (Header Kaca Mengambang & Kontrol Sentuh)</sub>
    </td>
  </tr>
</table>

---

## Fitur Unggulan

- **Peta Diorama 3D GeoJSON (38 Provinsi):** Seluruh 38 provinsi Indonesia (termasuk 4 provinsi pemekaran Papua) tampil sebagai lempeng poligon 3D di atas shader laut bermotif batik *Kawung* & *Parang*, lengkap dengan mode **Siang / Malam** (lampu hangat rumah + 90 bintang + kunang-kunang), kontrol zoom `+`/`-`/acak, kamera *fly-to* GSAP, serta **Peta 2D SVG Cadangan** yang aksesibel lewat keyboard.
- **38 Model Rumah Adat 3D Akurat + Foto Referensi:** Dibangun secara prosedural dengan `BufferGeometry` khusus (atap pelana cekung *saddle*, perisai 4 sisi *hip*, lengkung *lumbung*, undakan *Candi Bentar*, hingga menara oktagonal *Kariwari*) disertai pin *hotspot* interaktif dan pratinjau foto Wikimedia Commons berlisensi terbuka.
- **342 Entri Kebudayaan Dwibahasa (`ID` / `EN`):** Setiap halaman provinsi (*SSG* statis) memuat 9 kategori terstruktur: *Rumah Adat, Tarian, Pakaian Adat, Kuliner, Alat Musik, Bahasa Daerah, Senjata Tradisional, Upacara & Tradisi,* serta *Wisata Budaya*.
- **Tur Jalur Budaya (*Story Tours*):** Penjelajahan terpandu lintas provinsi di atas rute lengkung 3D bercahaya untuk rute *Jalur Rempah*, *Warisan UNESCO*, dan *Ragam Arsitektur Nusantara*.
- **Mini-Game Tebak Provinsi 3D (`CSPRNG`):** Tantangan interaktif menebak lokasi provinsi langsung di peta 3D dari **304 petunjuk budaya acak** berbasis pengacakan `crypto.getRandomValues` + *Fisher-Yates shuffle* tanpa pengulangan soal berturut-turut.
- **Paspor Budaya & 38 Stempel Batik/Tenun Unik:** Kumpulkan stempel SVG khas per provinsi melalui kuis di tiap halaman daerah, tersimpan otomatis di browser tanpa perlu login, lengkap dengan fitur **Ekspor / Impor Kode Cadangan**.
- **Bandingkan 2 Provinsi, Pencarian Instan `⌘K`, & Panggung Bunyi:** Bandingkan dua daerah secara berdampingan, cari lintas 38 provinsi dan 342 item lewat `Fuse.js` (`Ctrl+K` / `⌘K`), jelajahi Kalender 14 Festival Nusantara, dan putar sintesis nada pentatonis Web Audio (*Angklung, Gamelan, Gambang/Kolintang, Tifa/Kendang*).
- **Manifest Riset Media Terkurasi:** Dataset lengkap tautan foto terverifikasi HTTP 200, resolusi, fotografer, dan lisensi Creative Commons / Public Domain tersedia di [`docs/research/culture-media-manifest.json`](./docs/research/culture-media-manifest.json).

---

## Daftar 38 Provinsi & Rumah Adat 3D

<details>
<summary><strong>Lihat daftar lengkap seluruh 38 model Rumah Adat 3D per gugus kepulauan</strong></summary>

| Gugus Pulau | Provinsi & Arsitektur 3D Khusus |
| :--- | :--- |
| **Sumatra (10)** | **Aceh** (*Rumoh Aceh*) · **Sumatera Utara** (*Rumah Bolon*) · **Sumatera Barat** (*Rumah Gadang 6-Gonjong + Rangkiang*) · **Riau** (*Selaso Jatuh Kembar*) · **Kepulauan Riau** (*Rumah Belah Bubung*) · **Jambi** (*Kajang Leko*) · **Sumatera Selatan** (*Rumah Limas 5 Kekijing*) · **Kep. Bangka Belitung** (*Gebong Memarong*) · **Bengkulu** (*Bubungan Lima*) · **Lampung** (*Nuwo Sesat + Payung Agung*) |
| **Jawa (6)** | **Banten** (*Rumah Sulah Nyanda Baduy*) · **DKI Jakarta** (*Rumah Kebaya + Gigi Balang*) · **Jawa Barat** (*Imah Julang Ngapak*) · **Jawa Tengah** (*Rumah Joglo 4 Saka Guru*) · **DI Yogyakarta** (*Bangsal Kencono Prada Emas*) · **Jawa Timur** (*Rumah Osing Tikel Balung*) |
| **Bali & Nusa Tenggara (3)** | **Bali** (*Bale Daja & Gapura Candi Bentar*) · **Nusa Tenggara Barat** (*Bale Lumbung Sasak*) · **Nusa Tenggara Timur** (*Mbaru Niang Wae Rebo*) |
| **Kalimantan (5)** | **Kalimantan Barat** (*Rumah Radakng Pontianak*) · **Kalimantan Tengah** (*Huma Betang + Sandung*) · **Kalimantan Selatan** (*Rumah Bubungan Tinggi 45°*) · **Kalimantan Timur** (*Rumah Lamin + Totem Blontang*) · **Kalimantan Utara** (*Rumah Baloy Mayo*) |
| **Sulawesi (6)** | **Sulawesi Utara** (*Walewangko Tangga Kembar*) · **Gorontalo** (*Dulohupa / Bantayo Pobo'ide*) · **Sulawesi Tengah** (*Rumah Tambi Prisma Ijuk*) · **Sulawesi Barat** (*Rumah Boyang Tumbaq Layar*) · **Sulawesi Selatan** (*Tongkonan Toraja + Tulak Somba*) · **Sulawesi Tenggara** (*Istana Malige 4 Tingkat*) |
| **Maluku (2)** | **Maluku** (*Rumah Baileo + Batu Pamali*) · **Maluku Utara** (*Rumah Sasadu Sahu*) |
| **Papua (6)** | **Papua** (*Rumah Kariwari Oktagonal*) · **Papua Barat** (*Mod Aki Aksa / Kaki Seribu*) · **Papua Barat Daya** (*Rumah Kambik & Pesisir Raja Ampat*) · **Papua Tengah** (*Honai Emawa*) · **Papua Pegunungan** (*Kompleks Silimo & Honai Baliem*) · **Papua Selatan** (*Rumah Jew Asmat + Tiang Bisj*) |

</details>

---

## Tech Stack & Struktur Proyek

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework & Routing** | Next.js 15 (App Router, Static Site Generation 43 rute) + TypeScript 5.8 |
| **3D & Shader** | Three.js `0.175`, React Three Fiber, `@react-three/drei`, Custom GLSL Ocean Shader |
| **Animasi & Scroll** | GSAP + ScrollTrigger, Framer Motion, Lenis |
| **UI & Tipografi** | Tailwind CSS v4, Lucide Icons, Google Fonts (*Fraunces* & *Plus Jakarta Sans*) |
| **State, Search & Audio** | Zustand (`persist`), Fuse.js, Web Audio API Pentatonic Synthesizer |
| **CMS Blueprint** | Schema Sanity CMS siap pakai di `./sanity/schemas/` |

```text
nusantara-go/
├── docs/
│   ├── research/                # Manifest JSON terverifikasi (342 entri foto CC/PD)
│   └── screenshots/             # Tangkapan layar UI & diorama 3D untuk dokumentasi
├── sanity/schemas/              # Blueprint schema Sanity CMS
└── src/
    ├── app/                     # Next.js App Router (/, /provinsi/[slug], /icon.svg, /_not-found)
    ├── components/
    │   ├── diorama/             # Kanvas WebGL R3F, BatikOcean, Atmosphere3D, Landmark3D, Map2DFallback
    │   ├── houses/              # Generator geometri & 38 model Rumah Adat 3D per wilayah pulau
    │   ├── home/                # WelcomeMenu, ExploreHubModal, GeoGameOverlay, StoryTourOverlay, Compare
    │   ├── layout/              # NusantaraHeader (floating glass header & search ⌘K)
    │   ├── map/                 # ProvinceDrawer (Double-Bezel + stempel batik/tenun)
    │   ├── passport/            # QuizModal, PassportModal, 38 custom SVG ProvinceStampSvg
    │   └── province/            # HouseViewer3D (+ referensi foto) & ProvinceDetailClient
    ├── data/                    # 38 provinsi GeoJSON/budaya, storyTours, festivals, rumahAdatPhotos
    ├── lib/                     # Terjemahan ID/EN & synthesizer Web Audio pentatonis
    ├── store/                   # Zustand store persisten (Paspor Budaya, skor, preferensi)
    └── types/                   # Definisi tipe TypeScript lintas modul
```

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan `npm`.

```bash
# 1. Clone repositori
git clone https://github.com/Opy-ka/nusantara-go.git
cd nusantara-go

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk *production build* dan pratinjau lokal:

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Atribusi & Sumber Referensi

- Konten budaya dikurasi untuk tujuan edukasi mengacu pada katalog **Warisan Budaya Takbenda (Kemdikbudristek)** dan referensi regional Nusantara.
- Foto referensi asli pada fitur *Viewer Rumah Adat* bersumber dari **Wikimedia Commons** dengan lisensi terbuka (`CC0`, `CC BY`, `CC BY-SA`, `Public Domain`), lengkap dengan kredit fotografer dan tautan sumber di antarmuka maupun di [`docs/research/culture-media-manifest.json`](./docs/research/culture-media-manifest.json).
