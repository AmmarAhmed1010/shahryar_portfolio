import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Radio, Heart, Home, Star, X, Check, Github, Download, GitBranch, Zap, Cpu, Database, Smartphone as Phone, Home as House, Activity, GitBranch as Git, Zap as Bolt, Cpu as CpuIcon, Database as Db, Smartphone as PhoneIcon, Home as HomeIcon, Activity as ActivityIcon } from 'lucide-react';

const PremiumProjects = ({ isDarkMode }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'LIMI Lighting App',
      role: 'Lead iOS Developer',
      category: 'ble',
      description: 'Revolutionary BLE-enabled lighting control system with advanced color management and scene creation.',
      longDescription: 'Developed a comprehensive iOS application for controlling smart lighting systems using Bluetooth Low Energy. Features include real-time color adjustment, scene management, scheduling, and multi-device synchronization.',
      tech: ['SwiftUI', 'CoreBluetooth', 'Combine', 'Core Data'],
      features: [
        'Real-time BLE communication',
        'Advanced color picker with HSB controls',
        'Scene creation and management',
        'Device discovery and pairing',
        'Background task handling'
      ],
      image: '/project1.jpg',
      appStoreLink: 'https://apps.apple.com/app/limi-lighting',
      githubLink: 'https://github.com/shahryar/limi-app',
      testFlightLink: 'https://testflight.apple.com/join/limi',
      rating: 4.8,
      downloads: '10K+',
      status: 'Live on App Store'
    },
    {
      id: 2,
      title: 'ARKit Room Scanner',
      role: 'iOS Developer',
      category: 'ar',
      description: 'Immersive AR application using RoomPlan for 3D room scanning and furniture placement.',
      longDescription: 'Built an innovative AR application that allows users to scan rooms in 3D using RoomPlan API and place virtual furniture with realistic lighting and shadows.',
      tech: ['ARKit', 'RoomPlan', 'SceneKit', 'Metal'],
      features: [
        '3D room scanning with RoomPlan',
        'Realistic furniture placement',
        'Advanced lighting calculations',
        'Export to 3D formats',
        'Measurement tools'
      ],
      image: '/project2.jpg',
      appStoreLink: 'https://apps.apple.com/app/room-scanner',
      githubLink: 'https://github.com/shahryar/room-scanner',
      testFlightLink: 'https://testflight.apple.com/join/room-scanner',
      rating: 4.6,
      downloads: '5K+',
      status: 'In Development'
    },
    {
      id: 3,
      title: 'HealthKit Tracker',
      role: 'Senior iOS Developer',
      category: 'health',
      description: 'Comprehensive health tracking app with Apple Watch integration and ML-powered insights.',
      longDescription: 'Developed a sophisticated health tracking application that integrates with HealthKit and Apple Watch to provide personalized health insights using machine learning.',
      tech: ['HealthKit', 'WatchKit', 'CoreML', 'Charts'],
      features: [
        'HealthKit data integration',
        'Apple Watch companion app',
        'ML-powered health insights',
        'Custom chart visualizations',
        'Privacy-focused design'
      ],
      image: '/project3.jpg',
      appStoreLink: 'https://apps.apple.com/app/health-tracker',
      githubLink: 'https://github.com/shahryar/health-tracker',
      testFlightLink: 'https://testflight.apple.com/join/health',
      rating: 4.9,
      downloads: '25K+',
      status: 'Live on App Store'
    },
    {
      id: 4,
      title: 'Smart Home Hub',
      role: 'iOS Architect',
      category: 'iot',
      description: 'Unified smart home control center with HomeKit integration and custom device support.',
      longDescription: 'Architected and developed a comprehensive smart home management system that works with HomeKit devices and custom IoT solutions through various protocols.',
      tech: ['HomeKit', 'CoreBluetooth', 'Network', 'Widgets'],
      features: [
        'HomeKit device management',
        'Custom protocol support',
        'Widget extensions',
        'Siri Shortcuts integration',
        'Automation rules engine'
      ],
      image: '/project4.jpg',
      appStoreLink: 'https://apps.apple.com/app/smart-home-hub',
      githubLink: 'https://github.com/shahryar/smart-home',
      testFlightLink: 'https://testflight.apple.com/join/smart-home',
      rating: 4.7,
      downloads: '15K+',
      status: 'Live on App Store'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'ble', name: 'Bluetooth LE', icon: <Radio className="w-5 h-5" /> },
    { id: 'ar', name: 'Augmented Reality', icon: <Phone className="w-5 h-5" /> },
    { id: 'health', name: 'Health & Fitness', icon: <Heart className="w-5 h-5 text-red-400" /> },
    { id: 'iot', name: 'IoT & Smart Home', icon: <Home className="w-5 h-5" /> }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const ProjectCard = ({ project, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
    >
      {/* Project Image/Preview */}
      <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-32 h-56 bg-gradient-to-b from-gray-800 to-black rounded-2xl p-1 shadow-2xl"
          >
            <div className="w-full h-full bg-gradient-to-b from-blue-900 to-purple-900 rounded-xl flex items-center justify-center">
              <Smartphone className="w-12 h-12 text-white" />
            </div>
          </motion.div>
        </div>
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            project.status === 'Live on App Store' 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
          }`}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
            <p className="text-blue-400 text-sm font-medium">{project.role}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-sm">{project.rating}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 3).map((tech, i) => (
            <span key={i} className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded text-xs">
              +{project.tech.length - 3} more
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
          <span className="flex items-center"><Download className="w-4 h-4 mr-1" /> {project.downloads}</span>
          <span className="flex items-center"><Star className="w-4 h-4 mr-1 text-yellow-400" /> {project.rating}/5.0</span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            onClick={() => setSelectedProject(project)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300"
          >
            View Details
          </motion.button>
          <motion.a
            href={project.appStoreLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-white/20 transition-all duration-300"
          >
            App Store
          </motion.a>
        </div>
      </div>
    </motion.div>
  );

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
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Projects</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Explore my portfolio of iOS applications, from BLE-enabled smart devices to immersive AR experiences.
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            onClick={() => setFilter(category.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              filter === category.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
            }`}
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              className="bg-gray-900 border border-white/20 rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                  <p className="text-blue-400 font-medium">{selectedProject.role}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-300 mb-6">{selectedProject.longDescription}</p>
                  
                  <h4 className="text-xl font-bold text-white mb-4">Key Features</h4>
                  <ul className="space-y-2 mb-6">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-2 text-gray-300">
                        <Check className="w-4 h-4 text-green-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-white mb-4">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-xl font-bold text-white mb-4">Project Stats</h4>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Rating</span>
                      <span className="text-white flex items-center">{selectedProject.rating}/5.0 <Star className="w-4 h-4 ml-1 text-yellow-400" /></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Downloads</span>
                      <span className="text-white">{selectedProject.downloads}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status</span>
                      <span className="text-green-400">{selectedProject.status}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col space-y-3">
                    <a
                      href={selectedProject.appStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium text-center hover:shadow-lg transition-all duration-300"
                    >
                      <span className="flex items-center justify-center"><Smartphone className="w-5 h-5 mr-2" /> View on App Store</span>
                    </a>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/10 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-white/20 transition-all duration-300"
                      >
                        <span className="flex items-center justify-center"><Github className="w-5 h-5 mr-2" /> GitHub</span>
                      </a>
                      <a
                        href={selectedProject.testFlightLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/10 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-white/20 transition-all duration-300"
                      >
                        <span className="flex items-center justify-center"><Plane className="w-5 h-5 mr-2" /> TestFlight</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PremiumProjects;
