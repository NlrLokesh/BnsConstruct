import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FuelEpcInteractive } from './components/FuelEpcInteractive';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { PortfolioSection } from './components/PortfolioSection';
import { LocationsSection } from './components/LocationsSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { Footer } from './components/Footer';
import { CharterModal } from './components/CharterModal';

export function App() {
  const [charterOpen, setCharterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100">
      <Navbar onOpenCharter={() => setCharterOpen(true)} />
      <main>
        <HeroSection onOpenCharter={() => setCharterOpen(true)} />
        <FuelEpcInteractive />
        <CapabilitiesMatrix onOpenCharter={() => setCharterOpen(true)} />
        <PortfolioSection />
        <LocationsSection />
        <ContactQuoteSection />
      </main>
      <Footer onOpenCharter={() => setCharterOpen(true)} />
      <CharterModal isOpen={charterOpen} onClose={() => setCharterOpen(false)} />
    </div>
  );
}

export default App;
