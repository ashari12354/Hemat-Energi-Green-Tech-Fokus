import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onJumpToPledge: () => void;
}

const NAV_LINKS = [
  { href: '#panduan', label: 'Panduan Hemat' },
  { href: '#energi-bersih', label: 'Energi Bersih' },
  { href: '#produk', label: 'Produk Hijau' },
  { href: '#kalkulator', label: 'Kalkulator' },
];

export function Navbar({ onJumpToPledge }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F7]/95 backdrop-blur-sm border-b border-[#E2E8E4]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#111C18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B4A] rounded"
        >
          SuryaNusa
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A5A53] hover:text-[#111C18] underline-offset-8 hover:underline decoration-[#0F6B4A] decoration-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B4A] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToPledge}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0F6B4A] hover:bg-[#0B5339] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B4A]"
          >
            Ikut Kampanye
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E2E8E4] text-[#111C18] hover:bg-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8E4] bg-white px-6 py-4 space-y-3">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="py-2.5 text-base font-medium text-[#111C18] hover:text-[#0F6B4A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#E2E8E4]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToPledge();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F6B4A] hover:bg-[#0B5339] rounded-lg transition-colors whitespace-nowrap"
            >
              Ikut Kampanye
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
