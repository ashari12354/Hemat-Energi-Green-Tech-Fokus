export function Footer() {
  return (
    <footer className="bg-[#0D1613] text-[#9EB1A7] border-t border-white/10 py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap"
            >
              SuryaNusa
            </a>
            <p className="mt-1.5 text-xs text-[#889B91] max-w-md leading-relaxed">
              Inisiatif edukasi efisiensi energi rumah tangga, pemanfaatan energi surya dan angin,
              serta adopsi perangkat teknologi hijau di Indonesia.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#panduan" className="hover:text-white transition-colors whitespace-nowrap">
              Panduan Hemat
            </a>
            <a
              href="#energi-bersih"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Energi Bersih
            </a>
            <a href="#produk" className="hover:text-white transition-colors whitespace-nowrap">
              Produk Hijau
            </a>
            <a href="#kalkulator" className="hover:text-white transition-colors whitespace-nowrap">
              Kalkulator
            </a>
            <a href="#ikrar" className="hover:text-white transition-colors whitespace-nowrap">
              Ikut Kampanye
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#788D83]">
          <p>
            Estimasi penghematan mengacu pada tarif dasar listrik R-1/TR dan faktor emisi grid
            nasional 0,85 kg CO₂/kWh.
          </p>
          <p className="whitespace-nowrap">&copy; 2026 SuryaNusa. Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
