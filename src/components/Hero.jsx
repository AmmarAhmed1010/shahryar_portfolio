import { styles } from "../styles";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto flex items-center justify-center overflow-hidden`}>
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-black-200 opacity-90"></div>
      
      {/* Floating iOS-themed elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-[#915EFF] to-[#7f4fe0] rounded-2xl opacity-20"
        ></motion.div>
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl opacity-15"
        ></motion.div>
        <motion.div
          animate={{
            y: [0, -10, 0],
            x: [0, 5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg opacity-20"
        ></motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-6 mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* iOS Developer Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-8"
          >
            <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
              iOS Developer
            </div>
          </motion.div>

          {/* Main content with staggered animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`${styles.heroHeadText} text-white mb-4 leading-tight`}
            >
              Hi, I'm <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#915EFF] to-blue-400'>Shahryar Alam</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6"
            >
              <p className={`${styles.heroSubText} text-white-100 mb-2`}>
                iOS Developer & Swift Enthusiast
              </p>
              <p className="text-xl text-gray-300 font-light">
                Building immersive iOS apps using Swift, ARKit & BLE
              </p>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className='text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed'
            >
              Passionate about creating interactive digital experiences that seamlessly blend 
              cutting-edge technology with intuitive user interfaces.
            </motion.p>
            
            {/* Tech stack badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-3 mb-8"
            >
              {['Swift', 'SwiftUI', 'ARKit', 'CoreBluetooth', 'RoomPlan'].map((tech) => (
                <span 
                  key={tech}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium hover:bg-white/20 transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Social links with enhanced styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex justify-center gap-6 mb-10"
            >
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="group">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#1DA1F2] hover:border-[#1DA1F2] transition-all duration-300 group-hover:scale-110">
                  <i className='fab fa-twitter text-lg'></i>
                </div>
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="group">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#0077B5] hover:border-[#0077B5] transition-all duration-300 group-hover:scale-110">
                  <i className='fab fa-linkedin text-lg'></i>
                </div>
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="group">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-gray-800 hover:border-gray-600 transition-all duration-300 group-hover:scale-110">
                  <i className='fab fa-github text-lg'></i>
                </div>
              </a>
            </motion.div>

            {/* CTA buttons with enhanced styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <a 
                href="#projects" 
                className='group px-8 py-4 bg-gradient-to-r from-[#915EFF] to-[#7f4fe0] text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#915EFF]/25 hover:scale-105 flex items-center justify-center gap-2'
              >
                <span>View My Work</span>
                <i className='fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform duration-300'></i>
              </a>
              <a 
                href="#contact" 
                className='group px-8 py-4 bg-transparent border-2 border-white/30 hover:border-[#915EFF] text-white hover:bg-[#915EFF]/10 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2'
              >
                <span>Contact Me</span>
                <i className='fas fa-envelope text-sm'></i>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;