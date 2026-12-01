import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, X } from 'lucide-react';
import {
  GREEN_PRODUCTS,
  GreenProduct,
  ProductCategory,
  formatRupiah,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface GreenProductsSectionProps {
  selectedProductIds: string[];
  onToggleProduct: (productId: string) => void;
  onProceedWithBundle: () => void;
}

const FILTER_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Produk' },
  { id: 'led', label: 'Pencahayaan LED' },
  { id: 'smarthome', label: 'Smart Home' },
  { id: 'solar', label: 'Energi Surya' },
];

function OccupancySchematicVisual() {
  return (
    <div className="w-full h-full bg-[#EEF3F0] p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#4A5A53]">
        <span>Skema Otomatisasi Ruang</span>
        <span>Siaga 0,4 W</span>
      </div>

      <svg
        viewBox="0 0 360 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto my-2"
        role="img"
        aria-label="Diagram alur sensor hunian yang menurunkan suhu AC dan mematikan daya saat ruangan kosong"
      >
        {/* Room outline */}
        <rect x="16" y="18" width="328" height="134" rx="10" fill="#FFFFFF" stroke="#CAD6CF" strokeWidth="1.5" />
        {/* Sensor node */}
        <rect x="36" y="54" width="90" height="62" rx="8" fill="#F8F9F7" stroke="#0F6B4A" strokeWidth="1.5" />
        <text x="81" y="79" textAnchor="middle" fill="#111C18" fontSize="11" fontWeight="600">
          Sensor mmWave
        </text>
        <text x="81" y="96" textAnchor="middle" fill="#4A5A53" fontSize="9.5">
          Deteksi 0–6 m
        </text>

        {/* Connection line 1 */}
        <line x1="126" y1="85" x2="156" y2="85" stroke="#0F6B4A" strokeWidth="1.5" strokeDasharray="3 3" />
        <polygon points="156,81 164,85 156,89" fill="#0F6B4A" />

        {/* Logic node */}
        <rect x="166" y="54" width="76" height="62" rx="8" fill="#0F6B4A" />
        <text x="204" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          Kosong &gt;15m
        </text>
        <text x="204" y="96" textAnchor="middle" fill="#D5ECE2" fontSize="9">
          Kirim Sinyal IR
        </text>

        {/* Connection line 2 */}
        <line x1="242" y1="85" x2="264" y2="85" stroke="#0F6B4A" strokeWidth="1.5" />
        <polygon points="264,81 272,85 264,89" fill="#0F6B4A" />

        {/* AC Unit node */}
        <rect x="274" y="54" width="52" height="62" rx="8" fill="#F8F9F7" stroke="#111C18" strokeWidth="1.5" />
        <text x="300" y="79" textAnchor="middle" fill="#111C18" fontSize="11" fontWeight="600">
          AC Off
        </text>
        <text x="300" y="96" textAnchor="middle" fill="#0F6B4A" fontSize="9.5" fontWeight="600">
          −22% kWh
        </text>
      </svg>

      <div className="flex items-center justify-between text-[11px] text-[#4A5A53]">
        <span>Kompatibel 98% AC Split</span>
        <span className="font-mono text-[#0F6B4A] font-medium">Balik modal 5 bln</span>
      </div>
    </div>
  );
}

export function GreenProductsSection({
  selectedProductIds,
  onToggleProduct,
  onProceedWithBundle,
}: GreenProductsSectionProps) {
  const [category, setCategory] = useState<ProductCategory>('semua');
  const [activeModalProduct, setActiveModalProduct] = useState<GreenProduct | null>(null);

  const filteredProducts = useMemo(() => {
    if (category === 'semua') return GREEN_PRODUCTS;
    return GREEN_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const bundleSummary = useMemo(() => {
    const chosen = GREEN_PRODUCTS.filter((p) => selectedProductIds.includes(p.id));
    const totalPrice = chosen.reduce((sum, p) => sum + p.priceIdr, 0);
    const totalAnnualSavings = chosen.reduce((sum, p) => sum + p.annualSavingsIdr, 0);
    const paybackMonths =
      totalAnnualSavings > 0 ? Math.ceil((totalPrice / totalAnnualSavings) * 12) : 0;

    return {
      count: chosen.length,
      totalPrice,
      totalAnnualSavings,
      paybackMonths,
    };
  }, [selectedProductIds]);

  return (
    <section id="produk" className="py-16 lg:py-24 bg-white border-t border-[#E2E8E4]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F6B4A] mb-3">
              Kurasi Perangkat Hemat Energi · LED, Smart Home &amp; PLTS
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#111C18]">
              Perangkat hijau yang melunasi biayanya lewat penghematan listrik
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#4A5A53]">
              Pilih perangkat di bawah untuk menyusun simulasi paket peningkatan rumah Anda. Setiap
              produk dilengkapi estimasi penghematan tahunan dan periode balik modal yang transparan.
            </p>
          </div>

          {/* Functional segmented category filter */}
          <div
            role="group"
            aria-label="Filter kategori produk hemat energi"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF2EF] rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = category === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setCategory(option.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#111C18] shadow-xs'
                      : 'text-[#4A5A53] hover:text-[#111C18]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProducts.map((product) => {
            const isSelected = selectedProductIds.includes(product.id);
            return (
              <article
                key={product.id}
                className={`rounded-2xl border overflow-hidden flex flex-col transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#0F6B4A] bg-[#F8FBF9]'
                    : 'border-[#E2E8E4] bg-[#F8F9F7]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8E4] bg-[#EEF3F0]">
                  {product.visualType === 'photo' && product.imageUrl ? (
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <OccupancySchematicVisual />
                  )}
                </div>

                <div className="p-6 lg:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#4A5A53] mb-2">
                      {product.categoryLabel} · {product.powerSpec}
                    </p>

                    <h3 className="font-display text-xl font-bold tracking-tight text-[#111C18]">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.6] text-[#4A5A53]">
                      {product.shortDesc}
                    </p>

                    <div className="mt-5 pt-5 border-t border-[#E2E8E4] grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-[11px] text-[#4A5A53]">Harga Paket</p>
                        <p className="font-mono tabular-nums text-sm font-semibold text-[#111C18] mt-0.5">
                          {formatRupiah(product.priceIdr)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#4A5A53]">Hemat / Tahun</p>
                        <p className="font-mono tabular-nums text-sm font-semibold text-[#0F6B4A] mt-0.5">
                          {formatRupiah(product.annualSavingsIdr)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#4A5A53]">Balik Modal</p>
                        <p className="font-mono tabular-nums text-sm font-semibold text-[#111C18] mt-0.5">
                          {product.paybackMonths} bulan
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleProduct(product.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F6B4A] text-white hover:bg-[#0B5339]'
                          : 'bg-[#111C18] text-white hover:bg-[#1E312A]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Terpilih di Paket</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Tambah ke Paket</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveModalProduct(product)}
                      className="px-4 py-2.5 text-xs font-semibold text-[#111C18] bg-white border border-[#D4DDD8] hover:border-[#111C18] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Detail &amp; ROI
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Bundle ROI Estimator Bar */}
        <div className="mt-10 rounded-2xl border border-[#D5E2DA] bg-[#F3F8F5] p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#0F6B4A]">
              Simulasi Paket Peningkatan Rumah · {bundleSummary.count} perangkat dipilih
            </p>
            {bundleSummary.count > 0 ? (
              <div className="mt-2 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <div>
                  <span className="text-xs text-[#4A5A53] mr-2">Estimasi Investasi:</span>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#111C18]">
                    {formatRupiah(bundleSummary.totalPrice)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#4A5A53] mr-2">Hemat Listrik / Tahun:</span>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#0F6B4A]">
                    {formatRupiah(bundleSummary.totalAnnualSavings)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#4A5A53] mr-2">Balik Modal:</span>
                  <span className="font-mono tabular-nums text-base font-semibold text-[#111C18]">
                    ~{bundleSummary.paybackMonths} bulan
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-sm text-[#4A5A53]">
                Klik &ldquo;Tambah ke Paket&rdquo; pada produk di atas untuk menghitung total
                investasi dan waktu balik modal rumah Anda.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onProceedWithBundle}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F6B4A] hover:bg-[#0B5339] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Konsultasi Paket Ini</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Product Detail & 5-Year ROI Modal */}
      {activeModalProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111C18]/60 backdrop-blur-xs"
          onClick={() => setActiveModalProduct(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl border border-[#E2E8E4] p-6 lg:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8E4]">
              <div>
                <p className="text-xs text-[#0F6B4A] font-medium mb-1">
                  {activeModalProduct.categoryLabel} · {activeModalProduct.lifespan}
                </p>
                <h3
                  id="modal-product-title"
                  className="font-display text-2xl font-bold text-[#111C18]"
                >
                  {activeModalProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProduct(null)}
                aria-label="Tutup detail produk"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E8E4] text-[#4A5A53] hover:text-[#111C18] hover:bg-[#F8F9F7] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-[1.65] text-[#4A5A53]">
                {activeModalProduct.shortDesc}
              </p>

              <div>
                <h4 className="text-xs font-semibold text-[#111C18] mb-2.5">
                  Keunggulan Teknis &amp; Dampak Efisiensi
                </h4>
                <ul className="space-y-2 text-sm text-[#3B4B44]">
                  {activeModalProduct.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F6B4A] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F8F9F7] border border-[#E2E8E4] rounded-xl p-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-[#4A5A53]">Investasi Awal</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#111C18] mt-1">
                    {formatRupiah(activeModalProduct.priceIdr)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4A5A53]">Hemat 5 Tahun</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#0F6B4A] mt-1">
                    {formatRupiah(activeModalProduct.annualSavingsIdr * 5)}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs text-[#4A5A53]">Keuntungan Bersih 5 Thn</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#0F6B4A] mt-1">
                    {formatRupiah(
                      Math.max(0, activeModalProduct.annualSavingsIdr * 5 - activeModalProduct.priceIdr)
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2E8E4] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModalProduct(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#4A5A53] hover:text-[#111C18] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!selectedProductIds.includes(activeModalProduct.id)) {
                    onToggleProduct(activeModalProduct.id);
                  }
                  setActiveModalProduct(null);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F6B4A] hover:bg-[#0B5339] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {selectedProductIds.includes(activeModalProduct.id)
                  ? 'Sudah di Paket Hemat'
                  : 'Masukkan ke Paket Hemat'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
