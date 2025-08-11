import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Zap, Smartphone, Radio, Home, HardDrive, GitBranch, Flame, Plane, Star, Apple, Award, Check } from 'lucide-react';

const PremiumSkills = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState('languages');

  const skillCategories = {
    languages: {
      title: 'Programming Languages',
      icon: <Code className="w-5 h-5" />,
      skills: [
        { name: 'Swift', level: 95, icon: <Apple className="w-6 h-6 text-orange-500" />, description: 'Primary language for iOS development' },
        { name: 'Objective-C', level: 80, icon: <Code className="w-6 h-6 text-blue-500" />, description: 'Legacy iOS development' },
        { name: 'C++', level: 75, icon: <Cpu className="w-6 h-6 text-blue-400" />, description: 'Performance-critical components' },
        { name: 'JavaScript', level: 70, icon: <Code className="w-6 h-6 text-yellow-400" />, description: 'Web integration & React Native' }
      ]
    },
    frameworks: {
      title: 'Frameworks & APIs',
      icon: <Code className="w-5 h-5" />,
      skills: [
        { name: 'SwiftUI', level: 92, icon: <Smartphone className="w-6 h-6 text-blue-400" />, description: 'Modern declarative UI framework' },
        { name: 'UIKit', level: 90, icon: <Smartphone className="w-6 h-6 text-purple-400" />, description: 'Traditional iOS UI framework' },
        { name: 'ARKit', level: 85, icon: <Smartphone className="w-6 h-6 text-green-400" />, description: 'Augmented reality experiences' },
        { name: 'CoreBluetooth', level: 88, icon: <Radio className="w-6 h-6 text-blue-400" />, description: 'BLE device communication' },
        { name: 'RoomPlan', level: 80, icon: <Home className="w-6 h-6 text-yellow-400" />, description: '3D room scanning technology' },
        { name: 'CoreData', level: 85, icon: <Database className="w-6 h-6 text-green-500" />, description: 'Data persistence framework' }
      ]
    },
    tools: {
      title: 'Development Tools',
      icon: <Code className="w-5 h-5" />,
      skills: [
        { name: 'Xcode', level: 93, icon: <Code className="w-6 h-6 text-blue-400" />, description: 'Primary iOS development IDE' },
        { name: 'Git', level: 88, icon: <GitBranch className="w-6 h-6 text-orange-500" />, description: 'Version control system' },
        { name: 'Firebase', level: 82, icon: <Flame className="w-6 h-6 text-yellow-500" />, description: 'Backend services & analytics' },
        { name: 'TestFlight', level: 90, icon: <Plane className="w-6 h-6 text-blue-400" />, description: 'Beta testing & distribution' }
      ]
    },
    specialties: {
      title: 'Specializations',
      icon: <Star className="w-5 h-5 text-yellow-400" />,
      skills: [
        { name: 'BLE Integration', level: 90, icon: <Radio className="w-6 h-6 text-blue-400" />, description: 'Bluetooth Low Energy protocols' },
        { name: 'AR Development', level: 85, icon: <Smartphone className="w-6 h-6 text-green-400" />, description: 'Immersive AR experiences' },
        { name: 'Performance Optimization', level: 87, icon: <Zap className="w-6 h-6 text-yellow-400" />, description: 'App speed & efficiency' },
        { name: 'UI/UX Design', level: 80, icon: <Smartphone className="w-6 h-6 text-purple-400" />, description: 'User interface design' }
      ]
    }
  };

  const certifications = [
    {
      name: 'iOS App Development with Swift',
      issuer: 'Apple',
      date: '2023',
      verified: true,
      icon: <Apple className="w-8 h-8 mx-auto text-red-500" />
    },
    {
      name: 'Advanced ARKit Development',
      issuer: 'Apple Developer',
      date: '2023',
      verified: true,
      icon: <Smartphone className="w-8 h-8 mx-auto text-green-400" />
    },
    {
      name: 'Bluetooth Low Energy Specialist',
      issuer: 'Bluetooth SIG',
      date: '2022',
      verified: true,
      icon: <Radio className="w-8 h-8 mx-auto text-blue-400" />
    }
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
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Skills</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Comprehensive expertise in iOS development, from Swift programming to advanced AR and BLE integration.
        </p>
      </motion.div>

      {/* Category Selector */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {Object.entries(skillCategories).map(([key, category]) => (
          <motion.button
            key={key}
            onClick={() => setSelectedCategory(key)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === key
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
            }`}
          >
            <span>{category.icon}</span>
            <span>{category.title}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        key={selectedCategory}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
      >
        {skillCategories[selectedCategory].skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="text-3xl">{skill.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                <p className="text-gray-400 text-sm">{skill.description}</p>
              </div>
            </div>

            {/* Skill Level */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">Proficiency</span>
                <span className="text-blue-400 font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: index * 0.1 }}
                />
              </div>
            </div>

            {/* Experience Indicator */}
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < Math.floor(skill.level / 20) ? 'bg-yellow-400' : 'bg-gray-600'
                  }`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + i * 0.05 }}
                />
              ))}
              <span className="text-gray-400 text-xs ml-2">
                {skill.level >= 90 ? 'Expert' : skill.level >= 70 ? 'Advanced' : 'Intermediate'}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Certifications Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
      >
        <h3 className="text-3xl font-bold text-white mb-8 text-center">
          Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Achievements</span>
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-xl p-6 text-center"
            >
              <div className="flex justify-center mb-4">{cert.icon}</div>
              <h4 className="text-lg font-bold text-white mb-2">{cert.name}</h4>
              <p className="text-blue-400 font-medium mb-2">{cert.issuer}</p>
              <p className="text-gray-400 text-sm mb-3">{cert.date}</p>
              {cert.verified && (
                <div className="flex items-center justify-center space-x-1 text-green-400 text-sm">
                  <Check className="w-4 h-4" />
                  <span>Verified</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PremiumSkills;
