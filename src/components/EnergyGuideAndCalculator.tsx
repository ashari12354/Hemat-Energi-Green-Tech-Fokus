import { useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  CO2_PER_KWH_KG,
  CO2_PER_TREE_YEAR_KG,
  POWER_TIERS,
  SAVING_HABITS,
  formatNumber,
  formatRupiah,
} from '../data/campaignData';

interface EnergyGuideAndCalculatorProps {
  onApplyRecommendation: () => void;
}

export function EnergyGuideAndCalculator({
  onApplyRecommendation,
}: EnergyGuideAndCalculatorProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>('1300');
  const [monthlyBill, setMonthlyBill] = useState<number>(850000);
  const [activeHabits, setActiveHabits] = useState<string[]>([
    'ac-25',
    'standby-cut',
    'led-daylight',
  ]);

  const currentTier = useMemo(
    () => POWER_TIERS.find((t) => t.id === selectedTierId) ?? POWER_TIERS[1],
    [selectedTierId]
  );

  const toggleHabit = (id: string) => {
    setActiveHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllHabits = () => {
    setActiveHabits(SAVING_HABITS.map((h) => h.id));
  };

  const resetHabits = () => {
    setActiveHabits(['ac-25', 'standby-cut', 'led-daylight']);
    setSelectedTierId('1300');
    setMonthlyBill(850000);
  };

  const handleTierSelect = (tierId: string) => {
    setSelectedTierId(tierId);
    const tier = POWER_TIERS.find((t) => t.id === tierId);
    if (tier) {
      setMonthlyBill(tier.typicalBill);
    }
  };

  const metrics = useMemo(() => {
    const totalPercent = SAVING_HABITS.reduce(
      (sum, habit) => (activeHabits.includes(habit.id) ? sum + habit.savingsPercent : sum),
      0
    );
    // Realistic household cap at 42% from behavioral + basic appliance upgrades
    const effectivePercent = Math.min(totalPercent, 42);
    const monthlySavingsIdr = (monthlyBill * effectivePercent) / 100;
    const annualSavingsIdr = monthlySavingsIdr * 12;
    const monthlyKwhBefore = monthlyBill / currentTier.tariff;
    const monthlyKwhSaved = (monthlyKwhBefore * effectivePercent) / 100;
    const annualKwhSaved = monthlyKwhSaved * 12;
    const annualCo2SavedKg = annualKwhSaved * CO2_PER_KWH_KG;
    const equivalentTrees = annualCo2SavedKg / CO2_PER_TREE_YEAR_KG;
    const newMonthlyBill = Math.max(0, monthlyBill - monthlySavingsIdr);

    return {
      effectivePercent,
      monthlySavingsIdr,
      annualSavingsIdr,
      annualKwhSaved,
      annualCo2SavedKg,
      equivalentTrees,
      newMonthlyBill,
    };
  }, [activeHabits, monthlyBill, currentTier]);

  return (
    <section
      id="panduan"
      className="py-16 lg:py-24 bg-white border-y border-[#E2E8E4]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-xs font-medium text-[#0F6B4A] mb-3">
            Edukasi Efisiensi · Langkah Praktis Rumah Tangga
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#111C18]">
            Lima cara terukur menurunkan konsumsi listrik harian
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#4A5A53]">
            Centang kebiasaan yang siap Anda terapkan di rumah. Kalkulator di samping langsung
            menghitung proyeksi penghematan tagihan Rupiah dan reduksi emisi karbon tahunan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Numbered interactive editorial checklist */}
          <div className="lg:col-span-7 divide-y divide-[#E2E8E4] border-y border-[#E2E8E4]">
            {SAVING_HABITS.map((habit) => {
              const isChecked = activeHabits.includes(habit.id);
              return (
                <div key={habit.id} className="py-6 first:pt-6 last:pb-6">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleHabit(habit.id)}
                      aria-pressed={isChecked}
                      className="flex items-start gap-4 text-left group flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B4A] rounded-lg"
                    >
                      <span
                        className={`mt-1 flex items-center justify-center w-6 h-6 rounded-md border transition-colors duration-150 shrink-0 ${
                          isChecked
                            ? 'bg-[#0F6B4A] border-[#0F6B4A] text-white'
                            : 'bg-white border-[#B9C6BE] text-transparent group-hover:border-[#0F6B4A]'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </span>

                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="font-display text-lg font-semibold text-[#111C18] group-hover:text-[#0F6B4A] transition-colors">
                            <span className="font-mono text-sm font-medium text-[#4A5A53] mr-2">
                              {habit.number}
                            </span>
                            {habit.title}
                          </h3>
                          <span className="font-mono tabular-nums text-xs font-semibold text-[#0F6B4A] whitespace-nowrap shrink-0">
                            −{habit.savingsPercent}% tagihan
                          </span>
                        </div>

                        <p className="text-xs text-[#4A5A53]">
                          {habit.category} · {habit.estimatedWattDrop}
                        </p>

                        <p className="text-sm leading-[1.6] text-[#3B4B44]">{habit.summary}</p>

                        <p className="text-xs leading-relaxed text-[#4A5A53] pt-1">
                          <span className="font-semibold text-[#111C18]">Praktik cepat:</span>{' '}
                          {habit.practicalStep}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="py-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#4A5A53] tabular-nums">
                {activeHabits.length} dari {SAVING_HABITS.length} langkah aktif dipilih
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={selectAllHabits}
                  className="text-xs font-semibold text-[#0F6B4A] hover:text-[#0B5339] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Terapkan Semua (Maks. 42%)
                </button>
                <button
                  type="button"
                  onClick={resetHabits}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5A53] hover:text-[#111C18] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Interactive household electricity savings calculator */}
          <div
            id="kalkulator"
            className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F8F9F7] border border-[#E2E8E4] rounded-2xl p-6 lg:p-8"
          >
            <div className="pb-5 border-b border-[#E2E8E4]">
              <p className="text-xs font-medium text-[#0F6B4A] mb-1.5">
                Simulasi Real-Time · Tarif PLN R-1/TR
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#111C18]">
                Kalkulator Hemat Listrik
              </h3>
            </div>

            {/* Power Tier Segmented Selector */}
            <div className="mt-6">
              <label className="block text-xs font-semibold text-[#111C18] mb-2.5">
                Golongan Daya Listrik Rumah
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#E9EFEC] rounded-lg">
                {POWER_TIERS.map((tier) => {
                  const active = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => handleTierSelect(tier.id)}
                      className={`py-2 px-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#111C18] shadow-xs'
                          : 'text-[#4A5A53] hover:text-[#111C18]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#4A5A53] font-mono tabular-nums">
                Acuan tarif: Rp {formatNumber(currentTier.tariff, 2)} / kWh
              </p>
            </div>

            {/* Monthly Bill Slider */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <label htmlFor="bill-slider" className="text-xs font-semibold text-[#111C18]">
                  Tagihan Listrik Saat Ini / Bulan
                </label>
                <span className="font-mono tabular-nums text-base font-semibold text-[#111C18]">
                  {formatRupiah(monthlyBill)}
                </span>
              </div>
              <input
                id="bill-slider"
                type="range"
                min={200000}
                max={3500000}
                step={50000}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full energy-slider"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#4A5A53] mt-1.5">
                <span>Rp 200 rb</span>
                <span>Rp 1,8 jt</span>
                <span>Rp 3,5 jt</span>
              </div>
            </div>

            {/* Live Comparison Bar */}
            <div className="mt-7 pt-6 border-t border-[#E2E8E4]">
              <div className="flex items-baseline justify-between text-xs mb-2">
                <span className="text-[#4A5A53]">Proyeksi Tagihan Baru</span>
                <span className="font-mono tabular-nums font-semibold text-[#0F6B4A]">
                  Hemat {metrics.effectivePercent}%
                </span>
              </div>

              <div className="w-full h-3 rounded-full bg-[#DCE4DF] overflow-hidden flex">
                <div
                  className="h-full bg-[#111C18] transition-all duration-200"
                  style={{ width: `${100 - metrics.effectivePercent}%` }}
                  aria-label="Sisa tagihan setelah penghematan"
                />
                <div
                  className="h-full bg-[#0F6B4A] transition-all duration-200"
                  style={{ width: `${metrics.effectivePercent}%` }}
                  aria-label="Porsi penghematan"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-[#4A5A53] font-mono tabular-nums">
                <span>Baru: {formatRupiah(metrics.newMonthlyBill)}</span>
                <span className="text-[#0F6B4A] font-semibold">
                  −{formatRupiah(metrics.monthlySavingsIdr)}/bln
                </span>
              </div>
            </div>

            {/* Quantified Annual Impact */}
            <div className="mt-6 pt-6 border-t border-[#E2E8E4] grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-[#4A5A53] mb-1">Penghematan per Tahun</p>
                <p className="font-mono tabular-nums text-xl font-semibold text-[#0F6B4A]">
                  {formatRupiah(metrics.annualSavingsIdr)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4A5A53] mb-1">Listrik Dihemat / Tahun</p>
                <p className="font-mono tabular-nums text-xl font-semibold text-[#111C18]">
                  {formatNumber(Math.round(metrics.annualKwhSaved))} kWh
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4A5A53] mb-1">Reduksi Emisi Karbon</p>
                <p className="font-mono tabular-nums text-base font-semibold text-[#111C18]">
                  {formatNumber(Math.round(metrics.annualCo2SavedKg))} kg CO₂
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4A5A53] mb-1">Setara Serapan Pohon</p>
                <p className="font-mono tabular-nums text-base font-semibold text-[#111C18]">
                  {formatNumber(metrics.equivalentTrees, 1)} pohon/thn
                </p>
              </div>
            </div>

            {activeHabits.length === 0 && (
              <p className="mt-5 text-xs text-[#7C4A03] bg-[#FEF6E6] border border-[#F2D59B] rounded-lg px-3.5 py-2.5">
                Pilih minimal satu langkah pada daftar di sebelah kiri untuk melihat estimasi
                penghematan rumah tangga Anda.
              </p>
            )}

            <div className="mt-7">
              <button
                type="button"
                onClick={onApplyRecommendation}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#111C18] hover:bg-[#1E312A] active:scale-[0.99] rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                Lihat Perangkat Pendukung Efisiensi
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
