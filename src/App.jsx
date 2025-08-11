import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter } from "react-router-dom";
import { AnimatePresence, motion } from 'framer-motion';

// Premium Components
import PremiumNavbar from './components/premium/PremiumNavbar';
import PremiumHero from './components/premium/PremiumHero';
import PremiumAbout from './components/premium/PremiumAbout';
import PremiumProjects from './components/premium/PremiumProjects';
import PremiumSkills from './components/premium/PremiumSkills';
import PremiumBlog from './components/premium/PremiumBlog';
import PremiumContact from './components/premium/PremiumContact';
import PremiumResume from './components/premium/PremiumResume';

// Premium UI Components
import LoadingScreen from './components/ui/LoadingScreen';
import ErrorBoundary from './components/ui/ErrorBoundary';
import ThemeProvider from './components/ui/ThemeProvider';
// import CursorFollower from './components/ui/CursorFollower';
import SoundManager from './components/ui/SoundManager';
import ParticleSystem from './components/ui/ParticleSystem';
import ScrollProgress from './components/ui/ScrollProgress';

// Fallback components
import { About, Contact, Hero, Navbar, Works, StarsCanvas } from "./components";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [premiumMode] = useState(true);

  useEffect(() => {
    // Simulate loading time for premium experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Premium portfolio sections
  const PremiumPortfolio = () => (
    <div className={`relative min-h-screen ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    } overflow-x-hidden`}>
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <ParticleSystem />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5" />
      </div>

      {/* Premium Navigation */}
      <PremiumNavbar 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      {/* Hero Section with 3D iPhone */}
      <section id="home" className="relative">
        <PremiumHero isDarkMode={isDarkMode} />
      </section>

      {/* About Section with Timeline */}
      <section id="about" className="relative py-20">
        <PremiumAbout isDarkMode={isDarkMode} />
      </section>

      {/* Skills Section with Interactive Tech Tree */}
      <section id="skills" className="relative py-20">
        <PremiumSkills isDarkMode={isDarkMode} />
      </section>

      {/* Projects Section with 3D Cards */}
      <section id="projects" className="relative py-20">
        <PremiumProjects isDarkMode={isDarkMode} />
      </section>

      {/* Resume Section */}
      <section id="resume" className="relative py-20">
        <PremiumResume isDarkMode={isDarkMode} />
      </section>

      {/* Blog Section */}
      <section id="blog" className="relative py-20">
        <PremiumBlog isDarkMode={isDarkMode} />
      </section>

      {/* Contact Section with 3D Form */}
      <section id="contact" className="relative py-20">
        <PremiumContact isDarkMode={isDarkMode} />
      </section>

      {/* Premium UI Elements */}
      <ScrollProgress />
      {/* <CursorFollower isDarkMode={isDarkMode} /> */}
      <SoundManager enabled={soundEnabled} />
    </div>
  );

  // Fallback to original portfolio if premium fails
  const FallbackPortfolio = () => (
    <div className='relative z-0 bg-primary'>
      <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
        <Navbar />
        <Hero />
      </div>
      <About />
      <Works />
      <div className='relative z-0'>
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <ThemeProvider isDarkMode={isDarkMode}>
        <ErrorBoundary fallback={<FallbackPortfolio />}>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <LoadingScreen key="loading" />
            ) : (
              <motion.div
                key="app"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Suspense fallback={<LoadingScreen />}>
                  {premiumMode ? <PremiumPortfolio /> : <FallbackPortfolio />}
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </ErrorBoundary>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;