import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, User, Sparkle, Smartphone, FileText, PenLine, Mail, ArrowUp } from 'lucide-react';

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'about', name: 'About', icon: User },
    { id: 'skills', name: 'Skills', icon: Sparkle },
    { id: 'projects', name: 'Projects', icon: Smartphone },
    { id: 'resume', name: 'Resume', icon: FileText },
    { id: 'blog', name: 'Blog', icon: PenLine },
    { id: 'contact', name: 'Contact', icon: Mail }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(progress, 100));

      // Determine active section
      const sectionElements = sections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id)
      })).filter(item => item.element);

      let currentSection = 'home';
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sectionElements) {
        const rect = section.element.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        
        if (scrollPosition >= elementTop) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Enhanced Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-black/20 backdrop-blur-sm">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 relative"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 blur-sm opacity-60" />
          <div className="absolute right-0 top-0 w-8 h-full bg-gradient-to-l from-white/30 to-transparent" />
        </motion.div>
      </div>

      {/* Enhanced Section Navigation */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Background with enhanced glass effect */}
          <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-3 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl" />
            
            <div className="relative space-y-2">
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group overflow-hidden ${
                    activeSection === section.id
                      ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                      : 'text-gray-400 hover:text-white hover:bg-white/10 hover:shadow-lg'
                  }`}
                  title={section.name}
                >
                  {/* Active indicator */}
                  {activeSection === section.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-2xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  {/* Glow effect for active */}
                  {activeSection === section.id && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-2xl blur-md opacity-40 -z-10" />
                  )}
                  
                  <section.icon 
                    size={20} 
                    className={`relative z-10 transition-all duration-300 ${
                      activeSection === section.id 
                        ? 'text-white drop-shadow-sm' 
                        : 'text-gray-400 group-hover:text-white group-hover:scale-110'
                    }`} 
                  />
                  
                  {/* Enhanced Tooltip */}
                  <div className="absolute right-full mr-4 px-4 py-2 bg-black/80 backdrop-blur-sm text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none border border-white/10 shadow-xl">
                    {section.name}
                    <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-black/80"></div>
                  </div>
                  
                  {/* Progress indicator */}
                  <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Scroll to Top Button */}
      {scrollProgress > 20 && (
        <motion.button
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0, rotate: 180 }}
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 w-16 h-16 bg-black/20 backdrop-blur-xl border border-white/10 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 z-40 group overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
          
          {/* Icon with animation */}
          <motion.div
            whileHover={{ y: -1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ArrowUp size={24} className="text-white drop-shadow-sm" />
          </motion.div>
          
          {/* Progress ring */}
          <svg className="absolute inset-0 w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="2"
            />
            <motion.path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="2"
              strokeDasharray={`${scrollProgress}, 100`}
              initial={{ strokeDasharray: "0, 100" }}
              animate={{ strokeDasharray: `${scrollProgress}, 100` }}
              transition={{ duration: 0.2 }}
            />
          </svg>
        </motion.button>
      )}

      {/* Enhanced Mobile Section Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 lg:hidden"
      >
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-2xl" />
          
          <motion.div 
            key={activeSection}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center space-x-3 relative"
          >
            <div className="relative">
              {(() => {
                const Icon = sections.find(s => s.id === activeSection)?.icon;
                return Icon ? (
                  <div className="relative">
                    <Icon size={22} className="text-blue-400 drop-shadow-sm" />
                    <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-sm" />
                  </div>
                ) : null;
              })()}
            </div>
            
            <div className="flex flex-col">
              <span className="text-white text-sm font-semibold">
                {sections.find(s => s.id === activeSection)?.name}
              </span>
              <div className="flex space-x-1 mt-1">
                {sections.map((section, index) => (
                  <div
                    key={section.id}
                    className={`w-2 h-1 rounded-full transition-all duration-300 ${
                      section.id === activeSection
                        ? 'bg-gradient-to-r from-blue-400 to-purple-500 w-6'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default ScrollProgress;
