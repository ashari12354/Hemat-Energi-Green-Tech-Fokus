import { useState } from 'react';
import { CampaignPledgeSection } from './components/CampaignPledgeSection';
import { EnergyGuideAndCalculator } from './components/EnergyGuideAndCalculator';
import { Footer } from './components/Footer';
import { GreenProductsSection } from './components/GreenProductsSection';
import { HeroSection } from './components/HeroSection';
import { N8nChatWidget } from './components/N8nChatWidget';
import { Navbar } from './components/Navbar';
import { RenewableEnergySection } from './components/RenewableEnergySection';

export default function App() {
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([
    'led-dimmer-9w',
    'smart-occupancy-ac',
  ]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleProduct = (productId: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#111C18]">
      <Navbar onJumpToPledge={() => scrollToSection('ikrar')} />

      <main className="flex-1">
        <HeroSection onStartCalculator={() => scrollToSection('kalkulator')} />

        <EnergyGuideAndCalculator
          onApplyRecommendation={() => scrollToSection('produk')}
        />

        <RenewableEnergySection />

        <GreenProductsSection
          selectedProductIds={selectedProductIds}
          onToggleProduct={handleToggleProduct}
          onProceedWithBundle={() => scrollToSection('ikrar')}
        />

        <CampaignPledgeSection selectedProductIds={selectedProductIds} />
      </main>

      <Footer />
      <N8nChatWidget />
    </div>
  );
}
