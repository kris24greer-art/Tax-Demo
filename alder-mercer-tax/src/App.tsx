import { useState } from 'react';
import { ClientPortalModal } from './components/ClientPortalModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { StoriesAndFaqSection } from './components/StoriesAndFaqSection';
import { TeamSection } from './components/TeamSection';
import { WhoWeServeSection } from './components/WhoWeServeSection';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);
  const [portalOpen, setPortalOpen] = useState(false);

  const navigateToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    navigateToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#19201d]">
      <Header
        onNavigateSection={navigateToSection}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <main>
        <Hero onScheduleCall={() => navigateToSection('contact')} />
        <ServicesSection onSelectTopic={handleSelectTopic} />
        <WhoWeServeSection />
        <TeamSection />
        <StoriesAndFaqSection />
        <ContactSection preselectedTopic={selectedTopic} />
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <ClientPortalModal open={portalOpen} onClose={() => setPortalOpen(false)} />
    </div>
  );
}
