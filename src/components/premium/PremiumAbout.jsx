import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Briefcase, Award, Download, Check, Star, Code, Smartphone, Radio, Home, Database, Cpu } from 'lucide-react';

const PremiumAbout = ({ isDarkMode }) => {
  const experiences = [
    {
      year: '2024',
      title: 'Senior iOS Developer',
      company: 'TL Innovation',
      description: 'Leading iOS development team, architecting scalable mobile solutions using Swift and SwiftUI.',
      achievements: ['Best Performance Award', 'Team Leadership Excellence'],
      tech: ['Swift', 'SwiftUI', 'ARKit', 'CoreBluetooth']
    },
    {
      year: '2023',
      title: 'iOS Developer',
      company: 'Pixel House',
      description: 'Developed cutting-edge AR applications and BLE-enabled lighting control systems.',
      achievements: ['Innovation Award', 'Client Satisfaction 98%'],
      tech: ['ARKit', 'RoomPlan', 'BLE', 'Core Data']
    },
    {
      year: '2022',
      title: 'Junior iOS Developer',
      company: 'Tech Startup',
      description: 'Built foundational iOS skills working on consumer-facing mobile applications.',
      achievements: ['Rapid Learning Award', 'Code Quality Excellence'],
      tech: ['UIKit', 'Swift', 'Firebase', 'REST APIs']
    }
  ];

  const skills = [
    { name: 'Swift', level: 95, icon: <Code className="w-6 h-6 text-orange-500" /> },
    { name: 'SwiftUI', level: 90, icon: <Smartphone className="w-6 h-6 text-blue-400" /> },
    { name: 'ARKit', level: 85, icon: <Smartphone className="w-6 h-6 text-green-400" /> },
    { name: 'CoreBluetooth', level: 88, icon: <Radio className="w-6 h-6 text-blue-400" /> },
    { name: 'RoomPlan', level: 80, icon: <Home className="w-6 h-6 text-yellow-400" /> },
    { name: 'Core Data', level: 85, icon: <Database className="w-6 h-6 text-green-500" /> },
    { name: 'UIKit', level: 92, icon: <Smartphone className="w-6 h-6 text-purple-400" /> },
    { name: 'Xcode', level: 93, icon: <Code className="w-6 h-6 text-blue-400" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Me</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Passionate iOS developer with expertise in Swift, ARKit, and Bluetooth Low Energy. 
          I create immersive mobile experiences that seamlessly blend technology with user needs.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Column - Personal Info & Skills */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Personal Info Card */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <GraduationCap className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-white font-medium">Education</p>
                  <p className="text-gray-400">BS in Software Engineering</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-gray-400">Pakistan</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Briefcase className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-white font-medium">Experience</p>
                  <p className="text-gray-400">3+ Years iOS Development</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Award className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-white font-medium">Achievements</p>
                  <p className="text-gray-400">Best Performance Award, Essay Award</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Progress Rings */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Technical Skills</h3>
            <div className="grid grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                      />
                      <motion.path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        strokeDasharray={`${skill.level}, 100`}
                        initial={{ strokeDasharray: "0, 100" }}
                        whileInView={{ strokeDasharray: `${skill.level}, 100` }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 flex items-center justify-center">{skill.icon}</div>
                    </div>
                  </div>
                  <p className="text-white font-medium text-sm">{skill.name}</p>
                  <p className="text-gray-400 text-xs">{skill.level}%</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Resume Download */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Download Resume</h3>
            <p className="text-blue-100 mb-6">Get a detailed overview of my experience and skills</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2 mx-auto"
            >
              <Download className="w-5 h-5" />
              <span>Download PDF</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Column - Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h3 className="text-3xl font-bold text-white mb-8">Career Journey</h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
            
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative mb-12 last:mb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-gray-900"></div>
                
                {/* Content Card */}
                <div className="ml-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                      {exp.year}
                    </span>
                    <div className="flex space-x-2">
                      {exp.tech.slice(0, 3).map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-bold text-white mb-2">{exp.title}</h4>
                  <p className="text-blue-400 font-medium mb-3">{exp.company}</p>
                  <p className="text-gray-400 mb-4">{exp.description}</p>
                  
                  {/* Achievements */}
                  <div className="space-y-2">
                    <p className="text-white font-medium text-sm">Key Achievements:</p>
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-gray-300 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PremiumAbout;
