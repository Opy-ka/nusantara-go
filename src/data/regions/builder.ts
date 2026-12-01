import {
  CultureItem,
  Hotspot3D,
  IslandKey,
  LandmarkType,
  LocalizedText,
  Province,
  QuizQuestion,
} from "@/types/culture";

/**
 * Helper to create a clean hexagonal/organic non-overlapping diorama tile
 * centered at [cx, cz] with given [rx, rz] radii and slight rotation so
 * zero polygons overlap or Z-fight across all 38 provinces.
 */
export function makeTilePolygon(
  cx: number,
  cz: number,
  rx: number,
  rz: number,
  tilt = 0
): [number, number][] {
  const pts: [number, number][] = [];
  const sides = 7;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + tilt;
    const jitter = i % 2 === 0 ? 1.0 : 0.88;
    const x = +(cx + Math.cos(angle) * rx * jitter).toFixed(2);
    const z = +(cz + Math.sin(angle) * rz * jitter).toFixed(2);
    pts.push([x, z]);
  }
  return pts;
}

export interface CompactProvinceSeed {
  slug: string;
  code: string;
  name: LocalizedText;
  capital: string;
  island: IslandKey;
  islandLabel: LocalizedText;
  greetingPhrase: string;
  greetingMeaning: LocalizedText;
  greetingLang: string;
  tagline: LocalizedText;
  description: LocalizedText;
  themeColor: string;
  landmarkType: LandmarkType;
  landmarkName: LocalizedText;
  center3D: [number, number];
  tileRadius?: [number, number];
  tileTilt?: number;
  house: [string, string, string, string]; // [nameId, nameEn, summaryId, summaryEn]
  dance: [string, string, string, string];
  attire: [string, string, string, string];
  food: [string, string, string, string];
  music: [string, string, string, string];
  language: [string, string, string, string];
  weapon: [string, string, string, string];
  ceremony: [string, string, string, string];
  destination: [string, string, string, string, string]; // + location
  sourceOrg: string;
}

const ARCHETYPE_HOTSPOTS: Record<LandmarkType, Hotspot3D[]> = {
  gadang: [
    {
      id: "gonjong",
      position: [0, 1.8, 0],
      title: { id: "Atap Gonjong Melengkung", en: "Curved Gonjong Roof" },
      description: {
        id: "Puncak atap melengkung tajam menyerupai tanduk kerbau dari ijuk atau seng berukir, tahan curah hujan tinggi Pegunungan Bukit Barisan.",
        en: "Soaring horn-shaped roof spires symbolizing buffalo horns, engineered to shed heavy Bukit Barisan highland rainfall.",
      },
    },
    {
      id: "ukiran-minang",
      position: [0.85, 0.82, 0.65],
      title: { id: "Dinding Ukiran Alam Takambang", en: "Carved Timber Facade" },
      description: {
        id: "Motif ukiran tumbuhan dan geometri penuh filosofi adat Minangkabau yang diukir pada papan kayu.",
        en: "Botanical and geometric wood carvings embodying Minangkabau ecological philosophy.",
      },
    },
  ],
  bolon: [
    {
      id: "atap-pelana",
      position: [0, 1.75, 0],
      title: { id: "Atap Pelana Melengkung", en: "Sweeping Saddle Roof" },
      description: {
        id: "Atap menjulang tajam di depan dan belakang dari ijuk tebal untuk meredam panas sekaligus menghalau angin danau.",
        en: "Steeply pitched saddle-back palm-fiber roof that insulates against highland chill and lake winds.",
      },
    },
    {
      id: "panggung-kayu",
      position: [0.8, 0.35, 0.7],
      title: { id: "Struktur Panggung Pasak", en: "Pegged Stilt Structure" },
      description: {
        id: "Dibangun dari balok kayu keras yang disambung pasak tanpa paku sehingga tangguh menghadapi guncangan gempa.",
        en: "Hardwood timber joinery fastened with wooden pegs for natural earthquake flexibility.",
      },
    },
  ],
  limas: [
    {
      id: "bertingkat",
      position: [0, 1.55, 0],
      title: { id: "Atap Limas & Ornamen Simbar", en: "Tiered Limas Roof" },
      description: {
        id: "Atap berbentuk limas dengan lantai bertingkat (kekijing) yang mencerminkan tata krama dan kehormatan tamu.",
        en: "Pyramidal roof paired with stepped floor levels reflecting traditional hospitality etiquette.",
      },
    },
    {
      id: "tiang-sungai",
      position: [0.75, 0.3, 0.65],
      title: { id: "Tiang Panggung Pesisir", en: "Riverfront Stilt Pilings" },
      description: {
        id: "Tiang kayu ulin atau tembesu yang tahan air melindungi hunian dari pasang surut sungai dan rawa pesisir.",
        en: "Water-resistant ironwood pilings elevate the home above tidal rivers and coastal wetlands.",
      },
    },
  ],
  pura: [
    {
      id: "candi-bentar",
      position: [0, 1.55, 0],
      title: { id: "Gerbang Candi Bentar / Meru", en: "Candi Bentar / Meru Spire" },
      description: {
        id: "Struktur simetris bertingkat yang melambangkan keharmonisan Tri Hita Karana antara manusia, alam, dan Sang Pencipta.",
        en: "Symmetrical tiered architecture embodying cosmic harmony between people, nature, and the sacred.",
      },
    },
    {
      id: "bale-terbuka",
      position: [0.85, 0.55, 0.7],
      title: { id: "Bale Terbuka Tropis", en: "Open Tropical Pavilion" },
      description: {
        id: "Paviliun berukir batu paras dan kayu yang memaksimalkan angin sepoi-sepoi tropis.",
        en: "Carved sandstone and timber pavilion designed for natural cross-ventilation.",
      },
    },
  ],
  mbaru: [
    {
      id: "kerucut-ijuk",
      position: [0, 1.75, 0],
      title: { id: "Atap Kerucut Mbaru Niang", en: "Conical Mbaru Niang Roof" },
      description: {
        id: "Atap kerucut menjulang hingga lima lantai dari daun lontar dan ijuk yang menyatukan seluruh keluarga besar di bawah satu naungan.",
        en: "Towering five-story conical thatch roof uniting extended families beneath one protective shelter.",
      },
    },
    {
      id: "panggung-bulat",
      position: [0.85, 0.35, 0.55],
      title: { id: "Denah Melingkar Tahan Angin", en: "Wind-Resilient Circular Plan" },
      description: {
        id: "Bentuk melingkar aerodinamis meredam hembusan angin kencang pegunungan Flores dan savana Nusa Tenggara.",
        en: "Aerodynamic circular geometry deflects fierce highland and savanna winds.",
      },
    },
  ],
  betang: [
    {
      id: "rumah-panjang",
      position: [0, 1.25, 0],
      title: { id: "Ruang Komunal Rumah Panjang", en: "Communal Longhouse Hall" },
      description: {
        id: "Rumah panjang dari kayu ulin tahan ratusan tahun yang menampung puluhan keluarga dalam semangat gotong royong.",
        en: "Ironwood longhouse enduring for centuries, sheltering dozens of families in communal harmony.",
      },
    },
    {
      id: "tiang-ulin",
      position: [0.95, 0.3, 0.55],
      title: { id: "Tiang Kayu Ulin Tinggi", en: "Tall Ironwood Stilts" },
      description: {
        id: "Kolong tinggi 2–4 meter menjaga keamanan dari luapan sungai besar Kalimantan dan satwa hutan.",
        en: "High stilts elevate living quarters safely above Borneo's seasonal river floods.",
      },
    },
  ],
  tongkonan: [
    {
      id: "atap-perahu",
      position: [0, 1.8, 0],
      title: { id: "Atap Melengkung Bak Perahu", en: "Boat-Shaped Sweeping Roof" },
      description: {
        id: "Bentuk atap melengkung dramatis menyerupai haluan perahu leluhur pelaut Nusantara yang menatap utara.",
        en: "Dramatic upward-curving roof recalling the prows of ancestral Austronesian voyaging ships.",
      },
    },
    {
      id: "ukiran-paq",
      position: [0.8, 0.72, 0.65],
      title: { id: "Panel Ukiran Warna Alam", en: "Natural-Pigment Carved Panels" },
      description: {
        id: "Ukiran kayu berwarna merah, hitam, putih, dan kuning oker yang merekam sejarah keluarga dan alam.",
        en: "Timber panels carved and pigmented in red, black, white, and ochre recording lineage and cosmos.",
      },
    },
  ],
  baileo: [
    {
      id: "balai-terbuka",
      position: [0, 1.35, 0],
      title: { id: "Balai Adat Tanpa Dinding", en: "Wall-less Ceremonial Hall" },
      description: {
        id: "Rumah adat Maluku yang terbuka di semua sisi sebagai lambang keterbukaan musyawarah (pela gandong) dan persaudaraan.",
        en: "Open-sided Moluccan council hall symbolizing transparency, kinship, and brotherhood.",
      },
    },
    {
      id: "tiang-kayu",
      position: [0.85, 0.45, 0.65],
      title: { id: "Tiang Kayu Meranti & Gaba-gaba", en: "Meranti Timber & Sago Framing" },
      description: {
        id: "Rangka kayu kepulauan rempah yang kokoh dan sejuk untuk pertemuan adat masyarakat negeri.",
        en: "Sturdy Spice Islands timber framing crafted for village assemblies.",
      },
    },
  ],
  honai: [
    {
      id: "kubah-jerami",
      position: [0, 1.48, 0],
      title: { id: "Atap Kubah Jerami Hangat", en: "Insulated Thatch Dome" },
      description: {
        id: "Atap kubah tebal dari rumput alang-alang berlapis yang memerangkap kehangatan perapian di udara dingin pegunungan Papua.",
        en: "Thick layered grass dome trapping hearth warmth against crisp Papuan mountain nights.",
      },
    },
    {
      id: "dinding-kayu",
      position: [0.75, 0.55, 0.65],
      title: { id: "Dinding Papan Melingkar", en: "Circular Timber Wall" },
      description: {
        id: "Dinding papan kayu rapat tanpa jendela besar dengan satu pintu rendah untuk menjaga suhu ruangan tetap hangat.",
        en: "Tightly fitted circular wood walls with a low doorway engineered for thermal retention.",
      },
    },
  ],
  baduy: [],
  monas: [],
  angklung: [],
  borobudur: [],
  tugu: [],
  reog: [],
};

const SLUG_HOTSPOT_OVERRIDES: Partial<Record<string, Hotspot3D[]>> = {
  aceh: [
    {
      id: "atap-rumbia",
      position: [0, 1.55, 0],
      title: { id: "Atap Rumbia & Kisi Tulak Angin", en: "Rumbia Gable & Wind Lattice" },
      description: {
        id: "Atap pelana rumbia curam dengan kisi-kisi segitiga di kedua ujung bubungan untuk mengalirkan angin pesisir dan meredam panas tropis.",
        en: "Steep palm-thatch gable fitted with triangular gable screens that channel sea breezes and vent tropical heat.",
      },
    },
    {
      id: "kolong-gempa",
      position: [0, 0.36, 0.7],
      title: { id: "Kolong Tinggi & Tameng Gempa", en: "Tall Stilt Grid & Quake Joints" },
      description: {
        id: "Tiang kayu bulat berjejer di atas batu sandi tanpa paku logam sehingga lentur menahan guncangan gempa bumi sekaligus terhindar dari banjir.",
        en: "Timber stilts seated on river-stone pads using pegged joints that flex safely during earthquakes and keep living quarters above floods.",
      },
    },
  ],
  riau: [
    {
      id: "selembayung",
      position: [0.96, 1.66, 0],
      title: { id: "Ornamen Puncak Selembayung", en: "Crossed Selembayung Finials" },
      description: {
        id: "Ukiran kayu bersilang di ujung bubungan atap yang melambangkan keselarasan, marwah budaya Melayu, dan doa keselamatan.",
        en: "Iconic crossed timber gable finials symbolizing cultural dignity, spiritual harmony, and protection.",
      },
    },
    {
      id: "selasar-kembar",
      position: [0, 0.56, 0.72],
      title: { id: "Selasar Bertingkat Kembar", en: "Twin Lowered Verandahs" },
      description: {
        id: "Dua selasar sisi yang lantainya lebih rendah daripada balai utama sebagai ruang musyawarah terbuka masyarakat adat.",
        en: "Twin lower verandah wings flanking the central hall for communal gatherings and traditional deliberations.",
      },
    },
  ],
  "kepulauan-riau": [
    {
      id: "atap-belah-bubung",
      position: [0, 1.55, 0],
      title: { id: "Atap Belah Bubung", en: "Split-Ridge Gable Roof" },
      description: {
        id: "Konstruksi dua bidang atap miring yang terbelah di bagian bubungan agar udara panas langsung naik dan menjaga rumah pesisir tetap sejuk.",
        en: "Dual pitched gable planes separated at the ridge to naturally vent warm coastal air.",
      },
    },
    {
      id: "panggung-melayu",
      position: [0, 0.52, 0.6],
      title: { id: "Panggung Pesisir & Tangga Adat", en: "Coastal Stilts & Front Porch" },
      description: {
        id: "Rumah panggung berbalut warna hijau-emas khas Melayu yang berdiri kokoh menghadapi pasang surut selat.",
        en: "Emerald-and-gold trimmed Malay stilt structure raised smoothly above coastal tides.",
      },
    },
  ],
  jambi: [
    {
      id: "bubungan-kajang",
      position: [0, 1.62, 0],
      title: { id: "Atap Bubungan Kajang Perahu", en: "Upturned Boat-Prow Roof" },
      description: {
        id: "Ujung atap melengkung ke atas menyerupai perahu terbalik (bubungan kajang) untuk memudahkan aliran air hujan lebat.",
        en: "Curved upturned gable ends resembling an inverted boat hull, shedding heavy equatorial rainfall.",
      },
    },
    {
      id: "pelamban",
      position: [0, 0.52, 0.68],
      title: { id: "Tangga & Ruang Pelamban", en: "Pelamban Porch & Timber Stilts" },
      description: {
        id: "Serambi depan beratap terpisah sebagai ruang tamu dan tempat berkumpul sebelum memasuki ruang utama.",
        en: "Front reception gallery and staircase welcoming guests before entering the main elevated hall.",
      },
    },
  ],
  "kepulauan-bangka-belitung": [
    {
      id: "atap-memarong",
      position: [0, 1.55, 0],
      title: { id: "Atap Rumbia Lebar Pesisir", en: "Overhanging Coastal Thatch Roof" },
      description: {
        id: "Atap pelana berujung lebar khas rumah panggung Bangka dan Kampung Adat Gebong Memarong yang meneduhi serambi dari terik pantai.",
        en: "Wide overhanging nipa thatch gable shielding the raised timber body from bright coastal sun and monsoons.",
      },
    },
    {
      id: "panggung-bangka",
      position: [0, 0.5, 0.6],
      title: { id: "Dinding Kayu & Panggung Melayu", en: "Timber Bark Walls & Stilt Deck" },
      description: {
        id: "Struktur rumah panggung kayu ringan dengan tangga depan dan jendela lebar guna menangkap angin laut kepulauan.",
        en: "Elevated coastal timber cabin with front steps and wide windows catching island sea breezes.",
      },
    },
  ],
  bengkulu: [
    {
      id: "bubungan-lima",
      position: [0, 1.75, 0],
      title: { id: "Atap Lima Bubungan", en: "Five-Ridged Hipped Roof" },
      description: {
        id: "Atap perisai lima bubungan khas Bengkulu dengan struktur sambungan pasak kayu lentur terhadap gempa tektonik pesisir barat.",
        en: "Distinctive steep five-ridged hipped roof joined with wooden pegs to resist west-coast earthquakes.",
      },
    },
    {
      id: "berendo",
      position: [0, 0.62, 0.68],
      title: { id: "Serambi Berendo", en: "Covered Berendo Verandah" },
      description: {
        id: "Serambi depan berpagar ukir tempat menerima tamu serta bermusyawarah sebelum masuk ke ruangan inti.",
        en: "Rail-lined elevated front terrace where guests are greeted before entering the main house.",
      },
    },
  ],
  lampung: [
    {
      id: "payung-agung",
      position: [0, 2.0, 0],
      title: { id: "Mahkota Payung Agung Tiga Tingkat", en: "Three-Tier Golden Parasol Crest" },
      description: {
        id: "Ornamen payung kebesaran tiga warna (putih, kuning emas, merah) di puncak atap sebagai penanda kewibawaan balai adat.",
        en: "Ceremonial three-tiered white, gold, and crimson parasol finial crowning the Lampung council hall.",
      },
    },
    {
      id: "balai-sesat",
      position: [0, 0.56, 0.66],
      title: { id: "Balai Musyawarah Nuwo Sesat", en: "Nuwo Sesat Gathering Hall" },
      description: {
        id: "Ruang panggung panjang terbuka berhias lis emas tempat para penyimbang adat bermufakat dalam tradisi Pepadun.",
        en: "Elevated gold-trimmed timber assembly hall where elders convene for Pepadun customary councils.",
      },
    },
  ],
  "nusa-tenggara-barat": [
    {
      id: "atap-lumbung",
      position: [0, 1.55, 0],
      title: { id: "Atap Lengkungan Alang-Alang", en: "Parabolic Alang-Alang Arch Roof" },
      description: {
        id: "Atap jerami melengkung bak tapal kuda yang langsung menyelimuti loteng penyimpanan gabah agar tetap kering dan sejuk.",
        en: "Iconic parabolic horseshoe-arched thatch roof enveloping the upper rice granary against monsoon rain.",
      },
    },
    {
      id: "tiang-jelepeng",
      position: [0.44, 0.62, 0.44],
      title: { id: "Tiang & Piringan Jelepeng", en: "Stilts & Jelepeng Rat-Guards" },
      description: {
        id: "Empat tiang kayu kokoh dilengkapi piringan kayu bundar di bagian atasnya untuk mencegah tikus memanjat ke lumbung padi.",
        en: "Four timber pillars fitted with circular wooden disc guards that block rodents from reaching stored grain.",
      },
    },
  ],
  "kalimantan-selatan": [
    {
      id: "bubungan-curam",
      position: [0, 1.9, 0.3],
      title: { id: "Bubungan Curam 45° & Layang-Layang", en: "45° Steep Spire & Ridge Crest" },
      description: {
        id: "Atap tengah menjulang tajam bersudut sekitar 45 derajat dengan hiasan silang Layang-Layang di puncaknya sebagai simbol Kesultanan Banjar.",
        en: "Dramatic 45-degree central gable spire crowned by crossed Layang-Layang finials of the Banjar Sultanate.",
      },
    },
    {
      id: "sayap-anjung",
      position: [0.78, 0.85, 0],
      title: { id: "Sayap Anjung & Sindang Langit", en: "Flanking Anjung & Porch Canopy" },
      description: {
        id: "Sayap Anjung di sisi kiri-kanan bangunan utama serta atap pelindung serambi depan berpagar kuning-hijau khas Banjar.",
        en: "Symmetrical left and right Anjung side wings paired with a forward-sloping veranda roof and carved balustrade.",
      },
    },
  ],
  "sulawesi-utara": [
    {
      id: "tangga-kembar",
      position: [-0.64, 0.35, 0.96],
      title: { id: "Tangga Kembar Simetris", en: "Symmetrical Twin Staircases" },
      description: {
        id: "Dua tangga berhadapan di sisi kiri dan kanan beranda depan yang konon melambangkan keseimbangan penerimaan tamu dan perlindungan rumah.",
        en: "Twin balanced front staircases on the left and right edges of the verandah symbolizing hospitality and harmony.",
      },
    },
    {
      id: "panggung-walewangko",
      position: [0, 0.9, 0.35],
      title: { id: "Panggung Kayu Walewangko", en: "Elevated Minahasa Timber Hall" },
      description: {
        id: "Dinding papan terang berjendela kisi yang berdiri di atas tiang kayu besi keras khas dataran tinggi Minahasa.",
        en: "Light clapboard walls with louvered windows resting atop sturdy Minahasa ironwood stilts.",
      },
    },
  ],
  gorontalo: [
    {
      id: "atap-dua-tingkat",
      position: [0, 1.55, 0],
      title: { id: "Atap Pelana Dua Tingkat", en: "Two-Tier Flared Gable Roof" },
      description: {
        id: "Atap bertingkat berhias lis putih-emas yang menjadi ciri arsitektur istana adat Dulohupa dan Bantayo Pobo'ide.",
        en: "Layered flaring hip-gable roof accented with white and royal gold trim typical of Gorontalo halls.",
      },
    },
    {
      id: "tangga-dulohupa",
      position: [0.66, 0.35, 0.92],
      title: { id: "Tangga Adat & Pilar Beranda", en: "Dual Ceremonial Stairs" },
      description: {
        id: "Tangga simetris pengapit serambi depan tempat pemangku adat bermusyawarah.",
        en: "Symmetrical stairs framing the pillared portico for traditional councils.",
      },
    },
  ],
  "sulawesi-tengah": [
    {
      id: "atap-prisma-tambi",
      position: [0, 1.15, 0],
      title: { id: "Atap Prisma Ijuk Curam", en: "Steep A-Frame Ijuk Roof" },
      description: {
        id: "Atap ijuk berbentuk prisma segitiga curam yang langsung berfungsi sekaligus sebagai atap dan dinding pelindung angin dingin dataran tinggi Lore.",
        en: "Steep triangular A-frame palm-fiber roof descending to floor height to insulate against cool Lore highland winds.",
      },
    },
    {
      id: "tanduk-pebaula",
      position: [0, 1.71, 0.86],
      title: { id: "Tanduk Pebaula di Bubungan", en: "Crossed Pebaula Horn Crest" },
      description: {
        id: "Ukiran tanduk kerbau bersilang di sepanjang puncak bubungan Tambi sebagai lambang kehormatan keluarga.",
        en: "Crossed wooden buffalo horns along the sharp apex marking family status and ancestral blessing.",
      },
    },
  ],
  "sulawesi-barat": [
    {
      id: "tumbaq-layar",
      position: [0, 1.55, 1.07],
      title: { id: "Layar Segitiga Tumbaq Layar", en: "Tiered Tumbaq Layar Gable" },
      description: {
        id: "Susunan bidang segitiga bertingkat pada ujung atap depan khas rumah Mandar sebagai penanda derajat sosial pemilik rumah.",
        en: "Multi-tiered triangular gable panels atop the front facade signifying noble heritage in Mandar tradition.",
      },
    },
    {
      id: "lego-lego",
      position: [0, 0.56, 0.9],
      title: { id: "Panggung & Serambi Lego-Lego", en: "Mandar Stilt & Verandah" },
      description: {
        id: "Serambi depan berpanggung kayu tinggi dengan tangga miring yang menghadap langsung ke arah pantai atau halaman.",
        en: "Elevated front verandah deck with angled timber steps overlooking the courtyard.",
      },
    },
  ],
  "sulawesi-tenggara": [
    {
      id: "tingkat-kantilever",
      position: [0, 1.18, 0.68],
      title: { id: "Struktur 4 Tingkat Kantilever", en: "4-Story Cantilevered Timber Palace" },
      description: {
        id: "Bangunan kayu empat lantai yang makin melebar ke atas mencerminkan tata ruang Kerajaan dan Kesultanan Buton.",
        en: "Four-tiered outward-stepping timber structure characteristic of Buton's historic Malige palace.",
      },
    },
    {
      id: "sambungan-pasak",
      position: [0, 0.4, 0.7],
      title: { id: "Sambungan Pasak Tanpa Paku", en: "Pegged Joinery Without Nails" },
      description: {
        id: "Seluruh tiang dan balok Istana Malige dirakit menggunakan teknik kaitan serta pasak kayu ulin tanpa sebatang paku besi pun.",
        en: "All structural beams and posts interlock purely via mortise-and-tenon wooden pegs with zero iron nails.",
      },
    },
  ],
  "maluku-utara": [
    {
      id: "atap-sasadu",
      position: [0, 1.18, 0],
      title: { id: "Atap Perahu Daun Sagu", en: "Boat-Hull Sago Leaf Roof" },
      description: {
        id: "Atap rendah menjuntai berbahan daun sagu yang melambangkan perahu besar persaudaraan Suku Sahu di Halmahera Barat.",
        en: "Low-sweeping boat-shaped sago-thatch roof symbolizing unity and harvest blessings among the Sahu people.",
      },
    },
    {
      id: "balai-oktagonal",
      position: [0, 0.56, 0.54],
      title: { id: "Balai Oktagonal & Kain Adat", en: "Open Octagonal Hall & Banners" },
      description: {
        id: "Ruang terbuka tanpa dinding dengan untaian hiasan kain merah-putih di sekeliling cucuran atap tempat pesta panen rakyat.",
        en: "Open pillar-supported gathering hall trimmed with red-and-white ceremonial banners under the eaves.",
      },
    },
  ],
  papua: [
    {
      id: "menara-kariwari",
      position: [0, 1.75, 0],
      title: { id: "Menara Oktagonal Segi Delapan", en: "Eight-Sided Octagonal Spire" },
      description: {
        id: "Atap limas segi delapan menjulang tajam dari anyaman daun sagu melambangkan kedekatan manusia dengan Pencipta dan delapan arah mata angin.",
        en: "Sharp eight-sided sago-leaf spire symbolizing harmony with the Creator and the eight cardinal directions.",
      },
    },
    {
      id: "panggung-youtefa",
      position: [0, 0.49, 0.72],
      title: { id: "Panggung Suci Teluk Youtefa", en: "Sacred Youtefa Stilt Platform" },
      description: {
        id: "Lantai kayu bundar/segi delapan di atas tiang kayu besi tempat pendidikan adat generasi muda Suku Tobati-Enggros.",
        en: "Elevated ironwood stilt floor over Lake Sentani / Youtefa Bay serving as a traditional youth initiation hall.",
      },
    },
  ],
  "papua-barat": [
    {
      id: "tiang-kaki-seribu",
      position: [0, 0.42, 0.45],
      title: { id: "Hutan Tiang Kaki Seribu", en: "Dense Forest of Stilts" },
      description: {
        id: "Puluhan hingga ratusan tiang kayu rapat penyangga lantai rumah adat Mod Aki Aksa agar kokoh berdiri di lereng curam Pegunungan Arfak.",
        en: "Dozens of closely spaced timber stilts anchoring Mod Aki Aksa houses firmly onto steep Arfak mountain slopes.",
      },
    },
    {
      id: "kabin-kulit-kayu",
      position: [0, 1.25, 0.4],
      title: { id: "Rumah Kulit Kayu & Atap Sagu", en: "Bark Walls & Sago Gable" },
      description: {
        id: "Dinding kulit kayu serta lantai susun bertangga tunggal menghadap lembah pegunungan yang sejuk dan berkabut.",
        en: "Natural bark-clad living quarters reached by a central ladder above forested Arfak valleys.",
      },
    },
  ],
  "papua-barat-daya": [
    {
      id: "atap-gaba-gaba",
      position: [0, 1.4, 0],
      title: { id: "Atap Daun Sagu & Dinding Gaba-Gaba", en: "Sago Leaf Roof & Gaba-Gaba Walls" },
      description: {
        id: "Konstruksi tradisional pelepah sagu (gaba-gaba) yang ringan, tahan lembap tropis, dan sejuk bagi masyarakat adat Moi & Raja Ampat.",
        en: "Lightweight sago-midrib walls and leaf thatch engineered for cool airflow in humid coastal and forest climates.",
      },
    },
    {
      id: "dek-pesisir",
      position: [0.55, 0.42, 0.8],
      title: { id: "Dek Panggung & Perahu Pesisir", en: "Coastal Stilt Deck & Canoe" },
      description: {
        id: "Beranda panggung menghadap laut yang terhubung langsung dengan perahu kayu penunjang budaya bahari Raja Ampat.",
        en: "Waterfront stilt gallery tied to Raja Ampat's seafaring canoe traditions.",
      },
    },
  ],
  "papua-selatan": [
    {
      id: "balai-jew",
      position: [0, 1.35, 0],
      title: { id: "Balai Panjang Rumah Jew Asmat", en: "Elevated Asmat Jew Longhouse" },
      description: {
        id: "Rumah adat panjang di tepi sungai pasang-surut Asmat sebagai pusat karya ukir kayu, musyawarah tetua, dan ritual tabuh Tifa.",
        en: "Long elevated ceremonial hall built along tidal Asmat rivers for woodcarving, elder councils, and Tifa drumming.",
      },
    },
    {
      id: "tiang-bisj",
      position: [1.18, 0.62, 0.64],
      title: { id: "Ukiran Tiang Bisj Leluhur", en: "Carved Ancestral Bisj Poles" },
      description: {
        id: "Tiang ukir keramat berpigmen putih kapur, merah oker, dan hitam arang penjaga kehormatan marga Asmat.",
        en: "Sacred ancestor poles pigmented in white lime, red ochre, and charcoal flanking the entrance.",
      },
    },
  ],
};

export function buildProvinceFromSeed(s: CompactProvinceSeed): Province {
  const [cx, cz] = s.center3D;
  const [rx, rz] = s.tileRadius ?? [0.78, 0.62];

  const items: CultureItem[] = [
    {
      id: `${s.slug}-rumah`,
      category: "rumah-adat",
      name: { id: s.house[0], en: s.house[1] },
      summary: { id: s.house[2], en: s.house[3] },
      funFact: {
        id: `Arsitektur ${s.house[0]} dirancang adaptif terhadap iklim dan kearifan lokal masyarakat ${s.name.id}.`,
        en: `${s.house[1]} architecture is finely adapted to the local climate and heritage of ${s.name.en}.`,
      },
      source: s.sourceOrg,
      license: "CC BY-SA 4.0 (Teks kurasi edukasi)",
    },
    {
      id: `${s.slug}-tari`,
      category: "tarian",
      name: { id: s.dance[0], en: s.dance[1] },
      summary: { id: s.dance[2], en: s.dance[3] },
      funFact: {
        id: `Tarian ini sering ditampilkan pada upacara penyambutan tamu kehormatan dan perayaan adat ${s.name.id}.`,
        en: `This dance is prominently staged during ceremonial welcomes and cultural celebrations in ${s.name.en}.`,
      },
      source: s.sourceOrg,
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-pakaian`,
      category: "pakaian",
      name: { id: s.attire[0], en: s.attire[1] },
      summary: { id: s.attire[2], en: s.attire[3] },
      funFact: {
        id: `Ornamen dan warna pada ${s.attire[0]} melambangkan kehormatan, doa, dan identitas sosial setempat.`,
        en: `The motifs and colors of ${s.attire[1]} symbolize dignity, blessings, and regional identity.`,
      },
      source: s.sourceOrg,
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-kuliner`,
      category: "kuliner",
      name: { id: s.food[0], en: s.food[1] },
      summary: { id: s.food[2], en: s.food[3] },
      funFact: {
        id: `Cita rasa khas ${s.food[0]} memanfaatkan rempah dan bahan segar pilihan khas wilayah ${s.islandLabel.id}.`,
        en: `${s.food[1]} showcases signature regional spices and fresh ingredients of ${s.islandLabel.en}.`,
      },
      source: "Kemdikbudristek · Warisan Budaya Takbenda",
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-musik`,
      category: "alat-musik",
      name: { id: s.music[0], en: s.music[1] },
      summary: { id: s.music[2], en: s.music[3] },
      funFact: {
        id: `${s.music[0]} berperan penting dalam mengiringi tarian adat dan penceritaan lisan di ${s.name.id}.`,
        en: `${s.music[1]} anchors traditional dance accompaniment and oral storytelling in ${s.name.en}.`,
      },
      source: "WBTb Indonesia",
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-bahasa`,
      category: "bahasa",
      name: { id: s.language[0], en: s.language[1] },
      summary: { id: s.language[2], en: s.language[3] },
      funFact: {
        id: `Sapaan khas "${s.greetingPhrase}" mencerminkan keramahan tutur masyarakat ${s.name.id}.`,
        en: `The warm greeting "${s.greetingPhrase}" reflects the hospitality of ${s.name.en}.`,
      },
      source: "Badan Pengembangan dan Pembinaan Bahasa",
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-senjata`,
      category: "senjata",
      name: { id: s.weapon[0], en: s.weapon[1] },
      summary: { id: s.weapon[2], en: s.weapon[3] },
      funFact: {
        id: `Kini ${s.weapon[0]} dihormati sebagai pusaka budaya dan kelengkapan busana adat resmi.`,
        en: `Today ${s.weapon[1]} is revered as a cultural heirloom and ceremonial regalia.`,
      },
      source: s.sourceOrg,
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-upacara`,
      category: "upacara",
      name: { id: s.ceremony[0], en: s.ceremony[1] },
      summary: { id: s.ceremony[2], en: s.ceremony[3] },
      funFact: {
        id: `Tradisi ${s.ceremony[0]} mempererat ikatan sosial sekaligus rasa syukur masyarakat ${s.name.id}.`,
        en: `${s.ceremony[1]} strengthens communal bonds and gratitude across ${s.name.en}.`,
      },
      source: s.sourceOrg,
      license: "CC BY-SA 4.0",
    },
    {
      id: `${s.slug}-wisata`,
      category: "wisata",
      name: { id: s.destination[0], en: s.destination[1] },
      summary: { id: s.destination[2], en: s.destination[3] },
      funFact: {
        id: `Destinasi unggulan ini menjadi gerbang terbaik mengenal alam dan budaya ${s.name.id}.`,
        en: `This landmark destination offers an unforgettable gateway to ${s.name.en}'s heritage.`,
      },
      source: "Kemenparekraf · Wonderful Indonesia",
      license: "CC BY-SA 4.0",
      location: s.destination[4],
    },
  ];

  const quiz: QuizQuestion[] = [
    {
      id: `${s.slug}-q1`,
      type: "visual-3d",
      question: {
        id: `Rumah adat kebanggaan Provinsi ${s.name.id} adalah…`,
        en: `What is the signature traditional house of ${s.name.en}?`,
      },
      options: [
        { id: s.house[0], en: s.house[1] },
        { id: "Rumah Joglo", en: "Joglo House" },
        { id: "Rumah Kebaya", en: "Rumah Kebaya" },
        { id: "Rumah Sulah Nyanda", en: "Sulah Nyanda House" },
      ],
      correctIndex: 0,
      explanation: {
        id: `${s.house[0]} merupakan ikon arsitektur tradisional dari ${s.name.id}.`,
        en: `${s.house[1]} is the iconic traditional architecture of ${s.name.en}.`,
      },
    },
    {
      id: `${s.slug}-q2`,
      type: "multiple-choice",
      question: {
        id: `Kuliner khas yang terkenal dari ${s.name.id} adalah…`,
        en: `Which culinary dish is famously associated with ${s.name.en}?`,
      },
      options: [
        { id: "Gudeg Jogja", en: "Yogyakarta Gudeg" },
        { id: s.food[0], en: s.food[1] },
        { id: "Kerak Telor", en: "Kerak Telor" },
        { id: "Sate Bandeng", en: "Sate Bandeng" },
      ],
      correctIndex: 1,
      explanation: {
        id: `${s.food[0]} adalah salah satu sajian kuliner paling ikonik dari ${s.name.id}.`,
        en: `${s.food[1]} is among the most beloved traditional dishes of ${s.name.en}.`,
      },
    },
    {
      id: `${s.slug}-q3`,
      type: "sound-guess",
      question: {
        id: `Alat musik tradisional yang dikenal dari ${s.name.id} adalah…`,
        en: `Which traditional musical instrument hails from ${s.name.en}?`,
      },
      options: [
        { id: "Angklung Sunda", en: "Sundanese Angklung" },
        { id: "Gambang Kromong", en: "Gambang Kromong" },
        { id: s.music[0], en: s.music[1] },
        { id: "Dogdog Lojor", en: "Dogdog Lojor" },
      ],
      correctIndex: 2,
      explanation: {
        id: `${s.music[0]} memperkaya khazanah musik tradisional ${s.name.id}.`,
        en: `${s.music[1]} enriches the traditional soundscape of ${s.name.en}.`,
      },
    },
    {
      id: `${s.slug}-q4`,
      type: "multiple-choice",
      question: {
        id: `Ibu kota Provinsi ${s.name.id} berada di…`,
        en: `What is the capital city of ${s.name.en}?`,
      },
      options: [
        { id: s.capital, en: s.capital },
        { id: "Semarang", en: "Semarang" },
        { id: "Bandung", en: "Bandung" },
        { id: "Serang", en: "Serang" },
      ],
      correctIndex: 0,
      explanation: {
        id: `${s.capital} adalah pusat pemerintahan Provinsi ${s.name.id}.`,
        en: `${s.capital} serves as the provincial capital of ${s.name.en}.`,
      },
    },
    {
      id: `${s.slug}-q5`,
      type: "match",
      question: {
        id: `Tari tradisional khas yang berasal dari ${s.name.id} adalah…`,
        en: `Which traditional dance originates from ${s.name.en}?`,
      },
      options: [
        { id: "Tari Jaipong", en: "Jaipong Dance" },
        { id: "Tari Gambyong", en: "Gambyong Dance" },
        { id: "Tari Remo", en: "Remo Dance" },
        { id: s.dance[0], en: s.dance[1] },
      ],
      correctIndex: 3,
      explanation: {
        id: `${s.dance[0]} merupakan warisan seni tari kebanggaan masyarakat ${s.name.id}.`,
        en: `${s.dance[1]} is a treasured traditional dance of ${s.name.en}.`,
      },
    },
  ];

  return {
    slug: s.slug,
    code: s.code,
    name: s.name,
    capital: s.capital,
    island: s.island,
    islandLabel: s.islandLabel,
    status: "available",
    greeting: {
      phrase: s.greetingPhrase,
      meaning: s.greetingMeaning,
      language: s.greetingLang,
    },
    tagline: s.tagline,
    description: s.description,
    themeColor: s.themeColor,
    accentColor: "#D49B35",
    landmarkType: s.landmarkType,
    landmarkName: s.landmarkName,
    polygon2D: makeTilePolygon(cx, cz, rx, rz, s.tileTilt ?? 0.2),
    center3D: [cx, cz],
    cameraOffset: [cx, 3.6, cz + 4.2],
    houseHotspots:
      SLUG_HOTSPOT_OVERRIDES[s.slug] ?? ARCHETYPE_HOTSPOTS[s.landmarkType] ?? [],
    items,
    quiz,
  };
}
