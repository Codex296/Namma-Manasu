import React, { useState } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import CrisisModal from './components/common/CrisisModal';
import CalmPageTransition from './components/dreamscape/CalmPageTransition';
import ScrollCloudsBackground from './components/dreamscape/ScrollCloudsBackground';
import CherryBlossomTree from './components/dreamscape/CherryBlossomTree';
import FallingPetalsCanvas from './components/dreamscape/FallingPetalsCanvas';

// Modular Page Components
import HomePage from './modules/home/HomePage';
import CrisisSupportPage from './modules/crisis/CrisisSupportPage';
import JournalPage from './modules/journal/JournalPage';
import WellbeingToolsPage from './modules/tools/WellbeingToolsPage';
import StudentLifestylePage from './modules/lifestyle/StudentLifestylePage';
import EarlySupportPage from './modules/early-support/EarlySupportPage';
import BuddyHomePage from './modules/buddy/BuddyHomePage';
import HelplineDirectoryPage from './modules/resources/HelplineDirectoryPage';
import ArticlesAndStoriesPage from './modules/resources/ArticlesAndStoriesPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState('home');
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);

  const handleNavigate = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCrisis = () => setIsCrisisModalOpen(true);
  const handleCloseCrisis = () => setIsCrisisModalOpen(false);

  return (
    <div className="relative min-h-screen text-slate-deep flex flex-col font-sans selection:bg-lavender-lilac selection:text-slate-deep">
      <ScrollCloudsBackground />
      <CherryBlossomTree />
      <FallingPetalsCanvas />
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenCrisis={handleOpenCrisis}
      />

      <main className="relative z-10 flex-1">
        <CalmPageTransition routeKey={currentRoute}>
        {currentRoute === 'home' && (
          <HomePage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'crisis' && (
          <CrisisSupportPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'journal' && (
          <JournalPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'tools' && (
          <WellbeingToolsPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'lifestyle' && (
          <StudentLifestylePage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'early-support' && (
          <EarlySupportPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'buddy' && (
          <BuddyHomePage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'helplines' && (
          <HelplineDirectoryPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'resources' && (
          <ArticlesAndStoriesPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'about' && (
          <AboutPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'privacy' && (
          <PrivacyPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        {currentRoute === 'contact' && (
          <ContactPage onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
        )}
        </CalmPageTransition>
      </main>

      <CrisisModal
        isOpen={isCrisisModalOpen}
        onClose={handleCloseCrisis}
        onNavigate={handleNavigate}
      />

      <Footer onNavigate={handleNavigate} onOpenCrisis={handleOpenCrisis} />
    </div>
  );
}
