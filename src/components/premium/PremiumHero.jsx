import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

const PremiumHero = ({ isDarkMode }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  const texts = useMemo(
    () => [
      "iOS Developer",
      "Swift Expert",
      "Mobile Architect",
      "Tech Innovator",
    ],
    []
  );

  useEffect(() => {
    const currentString = texts[textIndex];
    const timeout = setTimeout(
      () => {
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
      },
      isDeleting ? 100 : 100
    ); // Faster typing, slower deleting

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, textIndex, texts]);

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background Effects */}

      <div className="relative z-10 px-6 w-full max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center w-full max-w-4xl"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-block mt-10 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-full">
                 Hello, I'm
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl lg:text-7xl font-bold text-white mb-6"
            >
              Shahryar
              <span className="text-transparent ml-3 lg:ml-6 bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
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
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block w-1 h-8 bg-blue-400 ml-1 -mb-1"
                  style={{
                    boxShadow: "0 0 10px rgba(96, 165, 250, 0.8)",
                  }}
                />
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-gray-400 mb-8  leading-relaxed"
            >
              Crafting high-performance iOS applications with Swift, SwiftUI,
              and cutting-edge technologies. Specializing in building intuitive
              mobile experiences that users love, with a strong focus on clean
              architecture, performance optimization, and pixel-perfect UI
              implementation.
            </motion.p>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-3 mb-8 justify-center"
            >
              {["Swift", "SwiftUI", "ARKit", "CoreBluetooth", "RoomPlan"].map(
                (tech, index) => (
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
                )
              )}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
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
        </div>
      </div>
    </div>
  );
};

export default PremiumHero;
