import { useState } from 'react';
import {
  GENERATED_IMAGES,
  RENEWABLE_COMPARISON,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

type DetailTab = 'perbandingan' | 'studi-kasus';

export function RenewableEnergySection() {
  const [activeTab, setActiveTab] = useState<DetailTab>('perbandingan');

  return (
    <section id="energi-bersih" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-xs font-medium text-[#0F6B4A] mb-3">
            Energi Terbarukan · Matahari &amp; Angin untuk Kemandirian Daya
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#111C18]">
            Mengapa panel surya dan energi angin menjadi fondasi rumah masa depan
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#4A5A53]">
            Indonesia menerima radiasi surya stabil sepanjang tahun serta embusan angin pesisir dan
            perbukitan yang saling melengkapi. Beralih ke sumber energi bersih memutus ketergantungan
            pada bahan bakar fosil sekaligus melindungi keuangan keluarga dari kenaikan tarif jangka
            panjang.
          </p>
        </div>

        {/* Asymmetric Bento Split: Solar (7 cols) + Wind (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Marquee Card: Solar Panel */}
          <article className="lg:col-span-7 bg-white border border-[#E2E8E4] rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8EFEA]">
              <ResilientImage
                src={GENERATED_IMAGES.solarArray}
                alt="Susunan panel surya monokristalin gelap yang terpasang rapi pada atap bangunan modern di bawah langit cerah"
                fallbackTitle="Panel Surya Atap Monokristalin"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4A5A53] mb-2">
                  01. Energi Surya · Fotovoltaik Atap (PLTS)
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#111C18]">
                  Panel surya mengubah panas atap menjadi listrik gratis di siang hari
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#4A5A53]">
                  Sel surya monokristalin menangkap sinar matahari rata-rata 4,8 kWh/m²/hari di
                  Indonesia dan langsung menyuplai beban AC, kulkas, serta perangkat kerja pada jam
                  puncak siang. Selain menghasilkan listrik tanpa suara dan tanpa emisi, modul atap
                  turut meneduhkan genteng sehingga suhu dalam rumah turun 2–3°C.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E2E8E4] grid grid-cols-3 gap-4">
                <div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#0F6B4A]">
                    35–70%
                  </p>
                  <p className="text-xs text-[#4A5A53] mt-0.5">Reduksi tagihan siang</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#111C18]">
                    4,5–6 thn
                  </p>
                  <p className="text-xs text-[#4A5A53] mt-0.5">Rata-rata balik modal</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#111C18]">
                    25 tahun
                  </p>
                  <p className="text-xs text-[#4A5A53] mt-0.5">Usia produktif panel</p>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Card: Wind Energy */}
          <article className="lg:col-span-5 bg-white border border-[#E2E8E4] rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8EFEA]">
              <ResilientImage
                src={GENERATED_IMAGES.windTurbines}
                alt="Deretan turbin angin putih modern di perbukitan hijau pesisir pada pagi hari"
                fallbackTitle="Pembangkit Listrik Tenaga Bayu"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4A5A53] mb-2">
                  02. Energi Angin · Pembangkit Bayu &amp; Hibrida
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#111C18]">
                  Turbin angin menjaga pasokan daya saat malam dan musim hujan
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#4A5A53]">
                  Berbeda dengan surya yang bergantung pada siang hari, energi kinetik angin di
                  koridor pesisir dan perbukitan seperti Sulawesi Selatan serta Nusa Tenggara Timur
                  tetap berputar pada malam hari. Pada skala komunitas maupun sistem hibrida
                  off-grid, kombinasi turbin mikro dan panel surya menghadirkan pasokan listrik
                  bersih 24 jam tanpa biaya bahan bakar diesel.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E2E8E4] grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#0F6B4A]">
                    24 Jam
                  </p>
                  <p className="text-xs text-[#4A5A53] mt-0.5">Komplemen daya malam hari</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#111C18]">
                    0 Emisi
                  </p>
                  <p className="text-xs text-[#4A5A53] mt-0.5">Tanpa bahan bakar fosil</p>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Adjacent Proof & Technical Comparison Switcher */}
        <div className="mt-10 bg-white border border-[#E2E8E4] rounded-2xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8E4]">
            <div>
              <h3 className="font-display text-xl font-bold text-[#111C18]">
                Data Perbandingan &amp; Bukti Lapangan
              </h3>
              <p className="text-sm text-[#4A5A53] mt-1">
                Bandingkan performa sistem energi atau tinjau rincian penghematan rumah tangga nyata.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Tampilan bukti energi terbarukan"
              className="inline-flex items-center p-1 bg-[#EDF2EF] rounded-lg self-start shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'perbandingan'}
                onClick={() => setActiveTab('perbandingan')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  activeTab === 'perbandingan'
                    ? 'bg-white text-[#111C18] shadow-xs'
                    : 'text-[#4A5A53] hover:text-[#111C18]'
                }`}
              >
                Perbandingan Sistem
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'studi-kasus'}
                onClick={() => setActiveTab('studi-kasus')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  activeTab === 'studi-kasus'
                    ? 'bg-white text-[#111C18] shadow-xs'
                    : 'text-[#4A5A53] hover:text-[#111C18]'
                }`}
              >
                Studi Kasus 12 Bulan
              </button>
            </div>
          </div>

          {activeTab === 'perbandingan' ? (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#E2E8E4] text-xs font-semibold text-[#4A5A53]">
                    <th className="py-3 pr-4">Parameter Evaluasi</th>
                    <th className="py-3 px-4">Listrik Grid Konvensional</th>
                    <th className="py-3 px-4 text-[#0F6B4A]">PLTS Atap (Panel Surya)</th>
                    <th className="py-3 pl-4">Hibrida Surya + Angin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8E4] text-sm">
                  {RENEWABLE_COMPARISON.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#F8F9F7] transition-colors">
                      <td className="py-4 pr-4 font-semibold text-[#111C18]">{row.metric}</td>
                      <td className="py-4 px-4 text-[#4A5A53] font-mono text-xs tabular-nums">
                        {row.gridConventional}
                      </td>
                      <td className="py-4 px-4 text-[#0F6B4A] font-medium font-mono text-xs tabular-nums">
                        {row.rooftopSolar}
                      </td>
                      <td className="py-4 pl-4 text-[#111C18] font-mono text-xs tabular-nums">
                        {row.windHybrid}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-medium text-[#0F6B4A]">
                  Studi Kasus Residensial · Tangerang Selatan · Rumah 2.200 VA (4 Penghuni)
                </p>
                <h4 className="font-display text-2xl font-bold text-[#111C18]">
                  Penurunan biaya listrik 62% dalam 12 bulan pertama
                </h4>
                <p className="text-sm leading-[1.65] text-[#4A5A53]">
                  Keluarga Hendra Wijaya mengombinasikan penggantian 18 lampu ke LED 9W, jadwal
                  otomatisasi AC 25°C, dan pemasangan PLTS atap 3,3 kWp. Dalam satu tahun penuh,
                  panel surya memproduksi 4.380 kWh energi bersih yang langsung menutup kebutuhan
                  bekerja dari rumah di siang hari.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-6 pt-2 lg:pt-0 lg:border-l lg:border-[#E2E8E4] lg:pl-8">
                <div>
                  <p className="text-xs text-[#4A5A53]">Tagihan Sebelum</p>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#4A5A53] line-through mt-1">
                    Rp 1.850.000
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#0F6B4A] font-medium">Tagihan Sesudah</p>
                  <p className="font-mono tabular-nums text-xl font-semibold text-[#0F6B4A] mt-1">
                    Rp 690.000
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4A5A53]">Total Hemat 12 Bulan</p>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#111C18] mt-1">
                    Rp 13.920.000
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4A5A53]">Karbon Dicegah</p>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#111C18] mt-1">
                    3,72 ton CO₂
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
