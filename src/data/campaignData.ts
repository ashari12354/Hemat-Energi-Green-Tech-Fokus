export const ELECTRICITY_TARIFF_IDR = 1444.7; // Tarif PLN R-1/TR 1300VA - 2200VA (Rp/kWh)
export const CO2_PER_KWH_KG = 0.85; // Faktor emisi rata-rata jaringan listrik Indonesia (kg CO2/kWh)
export const CO2_PER_TREE_YEAR_KG = 21.7; // Daya serap karbon rata-rata 1 pohon dewasa per tahun

export const GENERATED_IMAGES = {
  heroSolarHome: '/src/assets/images/hero_solar_home_1796110743492.jpg',
  solarArray: '/src/assets/images/renewable_solar_array_1796110742339.jpg',
  windTurbines: '/src/assets/images/renewable_wind_turbines_1796110743521.jpg',
  smartLed: '/src/assets/images/product_smart_led_1796110743475.jpg',
  smartHomeHub: '/src/assets/images/product_smart_home_hub_1796110744851.jpg',
} as const;

export interface HeroKpi {
  value: string;
  label: string;
  context: string;
}

export const HERO_KPIS: HeroKpi[] = [
  {
    value: 'Hingga 42%',
    label: 'Potensi penurunan tagihan bulanan',
    context: 'Kombinasi kebiasaan hemat & perangkat LED/smart home',
  },
  {
    value: '0,85 kg CO₂',
    label: 'Emisi dicegah per 1 kWh',
    context: 'Berdasarkan faktor emisi grid listrik nasional',
  },
  {
    value: '85% Lebih Hemat',
    label: 'Efisiensi pencahayaan LED',
    context: 'Dibanding lampu pijar konvensional dengan lumen setara',
  },
  {
    value: '25 Tahun',
    label: 'Usia produktif panel surya',
    context: 'Garansi performa minimal 80% output daya modul',
  },
];

export interface SavingHabit {
  id: string;
  number: string;
  title: string;
  category: string;
  savingsPercent: number;
  summary: string;
  practicalStep: string;
  estimatedWattDrop: string;
}

export const SAVING_HABITS: SavingHabit[] = [
  {
    id: 'ac-25',
    number: '01.',
    title: 'Atur suhu AC pada 25–26°C dengan mode timer',
    category: 'Pendinginan Ruang',
    savingsPercent: 14,
    summary:
      'Setiap penurunan 1°C di bawah 25°C memaksa kompresor bekerja 6–8% lebih berat. Menjaga suhu stabil di 25°C dan membersihkan filter tiap bulan memangkas beban listrik terbesar di rumah.',
    practicalStep: 'Gunakan timer mati otomatis 1 jam sebelum bangun pagi dan pastikan pintu rapat.',
    estimatedWattDrop: 'Hemat ~180–260 W per unit AC',
  },
  {
    id: 'standby-cut',
    number: '02.',
    title: 'Putus aliran listrik siaga (vampire power)',
    category: 'Beban Tersembunyi',
    savingsPercent: 7,
    summary:
      'Televisi, dekoder, konsol gim, dan pengisi daya yang tetap tertancap menyedot 5–10% total tagihan bulanan meskipun tidak digunakan.',
    practicalStep: 'Kelompokkan perangkat hiburan pada stopkontak bersaklar atau smart plug terjadwal.',
    estimatedWattDrop: 'Hemat ~35–70 kWh per bulan',
  },
  {
    id: 'led-daylight',
    number: '03.',
    title: 'Beralih total ke LED & maksimalkan cahaya alami',
    category: 'Pencahayaan',
    savingsPercent: 9,
    summary:
      'Lampu LED 9 Watt menghasilkan kecerahan setara lampu pijar 60–75 Watt dengan panas jauh lebih rendah sehingga suhu ruangan tetap sejuk.',
    practicalStep: 'Buka tirai pukul 06.30–17.00 dan pasang sensor gerak di teras atau koridor.',
    estimatedWattDrop: 'Turun hingga 85% daya penerangan',
  },
  {
    id: 'laundry-iron',
    number: '04.',
    title: 'Jadwalkan mesin cuci penuh & setrika sekaligus',
    category: 'Peralatan Termal',
    savingsPercent: 6,
    summary:
      'Elemen pemanas pada setrika dan mesin pengering menarik lonjakan daya besar setiap kali mulai memanas dari kondisi dingin.',
    practicalStep: 'Cuci dengan air dingin pada kapasitas penuh dan setrika 2 kali seminggu sekaligus.',
    estimatedWattDrop: 'Kurangi puncak beban 350–1.000 W',
  },
  {
    id: 'fridge-water',
    number: '05.',
    title: 'Optimalkan sirkulasi kulkas & dispenser',
    category: 'Dapur 24 Jam',
    savingsPercent: 6,
    summary:
      'Kulkas bekerja nonstop 24 jam. Celah ventilasi belakang minimal 10 cm dan karet pintu yang rapat mencegah kompresor menyala terus-menerus.',
    practicalStep: 'Matikan pemanas dispenser saat malam hari dan jangan masukkan makanan panas ke kulkas.',
    estimatedWattDrop: 'Hemat ~25–45 kWh per bulan',
  },
];

export interface PowerTier {
  id: string;
  label: string;
  tariff: number;
  typicalBill: number;
}

export const POWER_TIERS: PowerTier[] = [
  { id: '900', label: '900 VA', tariff: 1352.0, typicalBill: 350000 },
  { id: '1300', label: '1.300 VA', tariff: 1444.7, typicalBill: 650000 },
  { id: '2200', label: '2.200 VA', tariff: 1444.7, typicalBill: 1150000 },
  { id: '3500', label: '3.500+ VA', tariff: 1699.53, typicalBill: 2100000 },
];

export interface RenewableComparisonRow {
  metric: string;
  gridConventional: string;
  rooftopSolar: string;
  windHybrid: string;
}

export const RENEWABLE_COMPARISON: RenewableComparisonRow[] = [
  {
    metric: 'Sumber Energi',
    gridConventional: 'Dominan batu bara & gas alam',
    rooftopSolar: 'Radiasi matahari (4,8 kWh/m²/hari)',
    windHybrid: 'Angin pesisir/dataran + surya',
  },
  {
    metric: 'Emisi Operasional',
    gridConventional: '0,85 kg CO₂ / kWh',
    rooftopSolar: '0 kg CO₂ / kWh saat beroperasi',
    windHybrid: '0 kg CO₂ / kWh saat beroperasi',
  },
  {
    metric: 'Penghematan Tagihan',
    gridConventional: '0% (mengikuti kenaikan tarif)',
    rooftopSolar: '35% – 70% tagihan siang hari',
    windHybrid: '55% – 85% suplai 24 jam',
  },
  {
    metric: 'Estimasi Balik Modal',
    gridConventional: 'Biaya berulang selamanya',
    rooftopSolar: '4,5 – 6 tahun (skala rumah)',
    windHybrid: '5 – 7 tahun (kawasan berangin)',
  },
  {
    metric: 'Usia Pakai Sistem',
    gridConventional: 'Tergantung pasokan jaringan',
    rooftopSolar: '25 tahun modul / 10 tahun inverter',
    windHybrid: '20 tahun turbin / perawatan berkala',
  },
];

export type ProductCategory = 'semua' | 'led' | 'smarthome' | 'solar';

export interface GreenProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'semua'>;
  categoryLabel: string;
  priceIdr: number;
  annualSavingsIdr: number;
  powerSpec: string;
  lifespan: string;
  paybackMonths: number;
  shortDesc: string;
  highlights: string[];
  imageUrl?: string;
  visualType: 'photo' | 'schematic';
}

export const GREEN_PRODUCTS: GreenProduct[] = [
  {
    id: 'led-dimmer-9w',
    name: 'Paket 6x Lampu LED Smart Dimmer 9W',
    category: 'led',
    categoryLabel: 'Pencahayaan LED',
    priceIdr: 390000,
    annualSavingsIdr: 720000,
    powerSpec: '9 W (setara 75 W pijar) · 810 lm',
    lifespan: '25.000 jam',
    paybackMonths: 7,
    shortDesc:
      'Lampu LED berindeks warna CRI >90 dengan pengaturan tingkat redup otomatis mengikuti cahaya matahari agar konsumsi daya tetap minimal.',
    highlights: [
      'Menurunkan konsumsi daya pencahayaan hingga 85% dibanding lampu pijar.',
      'Jadwal redup otomatis pukul 21.00–05.00 lewat aplikasi ponsel.',
      'Bebas merkuri dan suhu permukaan rendah sehingga tidak memanaskan ruangan.',
    ],
    imageUrl: GENERATED_IMAGES.smartLed,
    visualType: 'photo',
  },
  {
    id: 'smart-plug-thermostat',
    name: 'Kit Smart Plug Wattmeter & Kontroler Energi',
    category: 'smarthome',
    categoryLabel: 'Smart Home',
    priceIdr: 840000,
    annualSavingsIdr: 1180000,
    powerSpec: 'Beban maks 16 A / 3.500 W · Wi-Fi',
    lifespan: 'Garansi 3 tahun',
    paybackMonths: 9,
    shortDesc:
      'Pantau konsumsi kWh setiap perangkat secara langsung dan jadwalkan pemutusan arus otomatis untuk menghapus pemborosan daya siaga.',
    highlights: [
      'Memutus aliran listrik TV, dispenser, dan charger otomatis saat malam hari.',
      'Laporan pemakaian harian dalam Rupiah & kWh untuk mendeteksi alat boros daya.',
      'Dilengkapi proteksi lonjakan arus dan pengatur jadwal AC terintegrasi.',
    ],
    imageUrl: GENERATED_IMAGES.smartHomeHub,
    visualType: 'photo',
  },
  {
    id: 'smart-occupancy-ac',
    name: 'Sensor Hunian & Otomatisasi AC Pintar',
    category: 'smarthome',
    categoryLabel: 'Smart Home',
    priceIdr: 620000,
    annualSavingsIdr: 1450000,
    powerSpec: 'Daya siaga 0,4 W · Sensor mmWave + IR',
    lifespan: 'Garansi 2 tahun',
    paybackMonths: 5,
    shortDesc:
      'Mendeteksi keberadaan penghuni secara akurat lalu menaikkan suhu AC ke mode eco 26°C atau mematikannya saat ruangan kosong lebih dari 15 menit.',
    highlights: [
      'Kompatibel dengan 98% merek AC split di Indonesia tanpa ubah instalasi kabel.',
      'Mencegah AC menyala sia-sia di ruang kerja atau kamar kosong.',
      'Mengurangi beban kompresor hingga 22% per bulan.',
    ],
    visualType: 'schematic',
  },
  {
    id: 'solar-kit-2200',
    name: 'Paket PLTS Atap Residensial 2,2 kWp',
    category: 'solar',
    categoryLabel: 'Energi Surya',
    priceIdr: 24500000,
    annualSavingsIdr: 4920000,
    powerSpec: '4x Panel Monokristalin 550 Wp · Inverter On-Grid',
    lifespan: '25 tahun modul',
    paybackMonths: 60,
    shortDesc:
      'Sistem panel surya atap siap pasang untuk rumah berdaya 2.200–3.500 VA yang memproduksi rata-rata 9,2 kWh listrik bersih setiap hari.',
    highlights: [
      'Efisiensi sel fotovoltaik 22,1% yang tetap optimal di cuaca berawan tropis.',
      'Memangkas tagihan listrik bulanan sekitar Rp 410.000/bulan secara konsisten.',
      'Menurunkan jejak karbon rumah tangga sebesar 2,8 ton CO₂ setiap tahun.',
    ],
    imageUrl: GENERATED_IMAGES.solarArray,
    visualType: 'photo',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  city: string;
  beforeMetric: string;
  afterMetric: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Hendra Wijaya',
    role: 'Arsitek & Pemilik Rumah 2.200 VA',
    city: 'Tangerang Selatan',
    beforeMetric: 'Rp 1.850.000 / bln',
    afterMetric: 'Rp 690.000 / bln',
    quote:
      'Setelah mengganti 18 titik lampu ke LED, memasang sensor AC di ruang kerja, dan menambah PLTS atap 2,2 kWp, pengeluaran listrik keluarga turun lebih dari separuh sejak bulan pertama.',
  },
  {
    name: 'Ratna Puspitasari',
    role: 'Pengelola Studio Desain Interior',
    city: 'Bandung',
    beforeMetric: 'Rp 1.420.000 / bln',
    afterMetric: 'Rp 910.000 / bln',
    quote:
      'Kami terkejut saat smart wattmeter menunjukkan dispenser dan workstation standby menyumbang hampir Rp 220 ribu per bulan. Jadwal pemutusan otomatis langsung menutup kebocoran itu.',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatNumber(amount: number, decimals = 0): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
