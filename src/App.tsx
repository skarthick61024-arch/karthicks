import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { ToolsSection } from './components/ToolsSection';
import { ContactSection } from './components/ContactSection';
import { CinemaPlayerModal } from './components/CinemaPlayerModal';
import { SELECTED_WORKS, type VideoWork } from './data/portfolioData';

export default function App() {
  const [activeWork, setActiveWork] = useState<VideoWork | null>(null);

  const openFeaturedEdit = () => {
    setActiveWork(SELECTED_WORKS[0]);
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#FF5500] selection:text-white">
      {/* Subtle Film Grain */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-50 pointer-events-none" />

      {/* Clean Personal Header */}
      <Navbar />

      {/* Exact Requested Flow: Hero -> About Me -> Selected Works -> Tools -> Contact */}
      <main>
        <HeroSection onPlayShowreel={openFeaturedEdit} />
        <AboutSection />
        <SelectedWorksSection onSelectWork={setActiveWork} />
        <ToolsSection />
        <ContactSection />
      </main>

      {/* Video Player Modal with Sound & Edit Breakdown */}
      <CinemaPlayerModal work={activeWork} onClose={() => setActiveWork(null)} />
    </div>
  );
}
