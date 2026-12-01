import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, HERO_KPIS } from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartCalculator: () => void;
}

export function HeroSection({ onStartCalculator }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Asymmetric 2-column split with equal-height visual anchoring */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#4A5A53] mb-5">
                Kampanye Nasional · Efisiensi Listrik &amp; Transisi Energi Rumah Tangga
              </p>

              <h1 className="font-display font-bold tracking-tight text-[#111C18] text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] max-w-xl">
                Pangkas tagihan listrik rumah tanpa mengurangi kenyamanan hidup.
              </h1>

              <p className="mt-6 text-base lg:text-[17px] leading-[1.65] text-[#4A5A53] max-w-[56ch]">
                Setiap kilowatt-jam yang Anda hemat mengurangi beban biaya bulanan sekaligus
                menekan emisi pembangkit fosil. Pelajari langkah praktis harian, manfaat panel surya
                serta energi angin, dan perangkat LED maupun smart home yang langsung terbukti
                balik modal.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartCalculator}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F6B4A] hover:bg-[#0B5339] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B4A]"
              >
                <span>Hitung Penghematan Listrik</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#energi-bersih"
                className="text-sm font-semibold text-[#111C18] hover:text-[#0F6B4A] underline underline-offset-8 decoration-[#CBD5CF] hover:decoration-[#0F6B4A] transition-colors whitespace-nowrap shrink-0"
              >
                Pelajari Energi Terbarukan
              </a>
            </div>
          </div>

          {/* Dominant visual anchor */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E2E8E4] bg-[#E8EFEA]">
              <ResilientImage
                src={GENERATED_IMAGES.heroSolarHome}
                alt="Rumah tropis modern di Indonesia dengan panel surya monokristalin terintegrasi di atap pada cahaya matahari pagi"
                fallbackTitle="Hunian Tropis dengan Panel Surya Atap"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111C18]/80 via-[#111C18]/35 to-transparent p-6 pt-16">
                <p className="text-xs text-white/90 font-medium">
                  Hunian Tropis Efisien · Sistem PLTS Atap 3,3 kWp &amp; Pencahayaan Alami
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column KPI strip placed cleanly beneath the hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E2E8E4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_KPIS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-mono tabular-nums text-2xl lg:text-[26px] font-semibold tracking-tight text-[#0F6B4A]">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-[#111C18]">{item.label}</p>
              <p className="text-xs leading-relaxed text-[#4A5A53]">{item.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
