import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

const PremiumHero = ({ isDarkMode }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  
  const texts = useMemo(() => [
    'iOS Developer',
    'Swift Expert',
    'Mobile Architect',
    'Tech Innovator'
  ], []);

  useEffect(() => {
    const currentString = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && currentIndex < currentString.length) {
        setCurrentText(currentString.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else if (isDeleting && currentIndex > 0) {
        setCurrentText(currentString.substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else if (isDeleting) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      } else {
        setIsDeleting(true);
        setTimeout(() => {
          setIsDeleting(true);
        }, 3000); // Pause at the end of typing before deleting
      }
    }, isDeleting ? 100 : 100); // Faster typing, slower deleting

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, textIndex, texts]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-blue-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-full mb-4">
                👋 Hello, I'm
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl lg:text-7xl font-bold text-white mb-6"
            >
              Shahryar
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                Alam
              </span>
            </motion.h1>

            {/* Dynamic Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-2xl lg:text-3xl text-gray-300 font-light">
                {currentText}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block w-1 h-8 bg-blue-400 ml-1 -mb-1"
                  style={{
                    boxShadow: '0 0 10px rgba(96, 165, 250, 0.8)'
                  }}
                />
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-gray-400 mb-8 max-w-2xl leading-relaxed"
            >
              Crafting high-performance iOS applications with Swift, SwiftUI, and cutting-edge technologies. 
              Specializing in building intuitive mobile experiences that users love, with a strong focus on 
              clean architecture, performance optimization, and pixel-perfect UI implementation.
            </motion.p>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start"
            >
              {['Swift', 'SwiftUI', 'ARKit', 'CoreBluetooth', 'RoomPlan'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium hover:bg-white/20 transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                <span>View My Work</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white/30 hover:border-blue-500 text-white hover:bg-blue-500/10 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Let's Talk</span>
                <span>💬</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Content - 3D iPhone */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* iPhone Frame */}
              <motion.div
                animate={{ 
                  rotateY: [0, 5, 0, -5, 0],
                  rotateX: [0, 2, 0, -2, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-80 h-[600px] bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-2 shadow-2xl"
                style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
              >
                {/* Screen */}
                <div className="w-full h-full bg-gradient-to-b from-blue-900 to-purple-900 rounded-[2.5rem] overflow-hidden relative">
                  {/* Dynamic Island */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 bg-green-400 rounded-full"
                    />
                  </div>
                  
                  {/* Status Bar */}
                  <div className="absolute top-2 left-4 right-4 flex justify-between items-center text-white text-xs">
                    <span>9:41</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-4 h-2 border border-white rounded-sm">
                        <div className="w-3 h-1 bg-green-400 rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* App Icons Grid */}
                  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 grid grid-cols-4 gap-4">
                    {[
                      { name: 'Swift', color: 'from-orange-500 to-red-500' },
                      { name: 'Xcode', color: 'from-blue-500 to-blue-700' },
                      { name: 'ARKit', color: 'from-purple-500 to-pink-500' },
                      { name: 'BLE', color: 'from-green-500 to-teal-500' },
                      { name: 'Room', color: 'from-yellow-500 to-orange-500' },
                      { name: 'Core', color: 'from-indigo-500 to-purple-500' },
                      { name: 'UI', color: 'from-pink-500 to-rose-500' },
                      { name: 'Test', color: 'from-cyan-500 to-blue-500' },
                    ].map((app, index) => (
                      <motion.div
                        key={app.name}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 2 + index * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className={`w-12 h-12 bg-gradient-to-br ${app.color} rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-lg cursor-pointer`}
                      >
                        {app.name.slice(0, 2)}
                      </motion.div>
                    ))}
                  </div>

                  {/* Dock */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-2xl p-2 flex space-x-2">
                    {['📱', '💻', '⚡', '🚀'].map((icon, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.2, y: -5 }}
                        className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl cursor-pointer"
                      >
                        {icon}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
              
              {/* Floating Elements */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 bg-blue-400/60 rounded-full"
                  style={{
                    left: `${-50 + Math.random() * 500}px`,
                    top: `${Math.random() * 600}px`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, 10, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PremiumHero;
