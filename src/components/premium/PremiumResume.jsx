import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, Zap, Smartphone, FileText, Check } from 'lucide-react';

const PremiumResume = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const resumeData = {
    overview: {
      title: 'Professional Overview',
      content: {
        summary: 'Experienced iOS Developer with 3+ years of expertise in Swift, ARKit, and Bluetooth Low Energy integration. Proven track record of delivering high-quality mobile applications with focus on user experience and performance optimization.',
        highlights: [
          'Led development of 25+ iOS applications',
          'Specialized in AR and BLE technologies',
          'Best Performance Award recipient',
          '98% client satisfaction rate'
        ],
        education: {
          degree: 'Bachelor of Science in Software Engineering',
          institution: 'University of Technology',
          year: '2021',
          gpa: '3.8/4.0'
        }
      }
    },
    experience: {
      title: 'Work Experience',
      content: [
        {
          position: 'Senior iOS Developer',
          company: 'TL Innovation',
          period: '2024 - Present',
          location: 'Pakistan',
          responsibilities: [
            'Lead iOS development team of 5 developers',
            'Architect scalable mobile solutions using Swift and SwiftUI',
            'Implement AR features using ARKit and RoomPlan',
            'Mentor junior developers and conduct code reviews'
          ],
          achievements: [
            'Increased app performance by 40%',
            'Reduced crash rate to <0.1%',
            'Led successful launch of 3 major apps'
          ]
        },
        {
          position: 'iOS Developer',
          company: 'Pixel House',
          period: '2023 - 2024',
          location: 'Pakistan',
          responsibilities: [
            'Developed BLE-enabled lighting control applications',
            'Created AR visualization tools for interior design',
            'Integrated CoreBluetooth for device communication',
            'Implemented real-time data synchronization'
          ],
          achievements: [
            'Delivered LIMI Lighting app with 4.8★ rating',
            'Reduced BLE connection time by 60%',
            'Won Innovation Award for AR integration'
          ]
        },
        {
          position: 'Junior iOS Developer',
          company: 'Tech Startup',
          period: '2022 - 2023',
          location: 'Pakistan',
          responsibilities: [
            'Built consumer-facing iOS applications',
            'Implemented REST API integrations',
            'Created custom UI components',
            'Participated in agile development processes'
          ],
          achievements: [
            'Completed 8 projects ahead of schedule',
            'Achieved 95% code coverage in testing',
            'Received Rapid Learning Award'
          ]
        }
      ]
    },
    skills: {
      title: 'Technical Skills',
      content: {
        languages: [
          { name: 'Swift', level: 95 },
          { name: 'Objective-C', level: 80 },
          { name: 'C++', level: 75 },
          { name: 'JavaScript', level: 70 }
        ],
        frameworks: [
          { name: 'SwiftUI', level: 92 },
          { name: 'UIKit', level: 90 },
          { name: 'ARKit', level: 85 },
          { name: 'CoreBluetooth', level: 88 },
          { name: 'RoomPlan', level: 80 },
          { name: 'Core Data', level: 85 }
        ],
        tools: [
          { name: 'Xcode', level: 93 },
          { name: 'Git', level: 88 },
          { name: 'Firebase', level: 82 },
          { name: 'TestFlight', level: 90 }
        ]
      }
    },
    projects: {
      title: 'Key Projects',
      content: [
        {
          name: 'LIMI Lighting App',
          description: 'BLE-enabled smart lighting control system',
          tech: ['SwiftUI', 'CoreBluetooth', 'Combine'],
          impact: '10K+ downloads, 4.8★ rating'
        },
        {
          name: 'ARKit Room Scanner',
          description: '3D room scanning with furniture placement',
          tech: ['ARKit', 'RoomPlan', 'SceneKit'],
          impact: '5K+ downloads, Featured by Apple'
        },
        {
          name: 'HealthKit Tracker',
          description: 'Comprehensive health tracking with ML insights',
          tech: ['HealthKit', 'CoreML', 'WatchKit'],
          impact: '25K+ downloads, 4.9★ rating'
        }
      ]
    }
  };

  const tabs = [
    { id: 'overview', title: 'Overview', icon: <User className="w-5 h-5" /> },
    { id: 'experience', title: 'Experience', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'skills', title: 'Skills', icon: <Zap className="w-5 h-5" /> },
    { id: 'projects', title: 'Projects', icon: <Smartphone className="w-5 h-5" /> }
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
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Resume</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
          Comprehensive overview of my professional journey, skills, and achievements in iOS development.
        </p>
        
        {/* Download Resume Button */}
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
        >
          <FileText className="w-5 h-5" />
          <span>Download PDF Resume</span>
        </motion.a>
      </motion.div>

      {/* Resume Viewer */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
        {/* Tab Navigation */}
        <div className="flex flex-wrap border-b border-white/10">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.title}</span>
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Professional Summary</h3>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {resumeData.overview.content.summary}
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-4">Key Highlights</h4>
                    <ul className="space-y-3">
                      {resumeData.overview.content.highlights.map((highlight, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 text-gray-300"
                        >
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span>{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-white mb-4">Education</h4>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                      <h5 className="text-lg font-semibold text-white mb-2">
                        {resumeData.overview.content.education.degree}
                      </h5>
                      <p className="text-blue-400 mb-2">
                        {resumeData.overview.content.education.institution}
                      </p>
                      <div className="flex justify-between text-gray-400">
                        <span>{resumeData.overview.content.education.year}</span>
                        <span>GPA: {resumeData.overview.content.education.gpa}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === 'experience' && (
              <div className="space-y-8">
                {resumeData.experience.content.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white">{job.position}</h4>
                        <p className="text-blue-400 font-medium">{job.company}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-300">{job.period}</p>
                        <p className="text-gray-400 text-sm">{job.location}</p>
                      </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                      <div>
                        <h5 className="text-lg font-semibold text-white mb-3">Responsibilities</h5>
                        <ul className="space-y-2">
                          {job.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start space-x-2 text-gray-300">
                              <span className="text-blue-400 mt-1">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-lg font-semibold text-white mb-3">Key Achievements</h5>
                        <ul className="space-y-2">
                          {job.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start space-x-2 text-gray-300">
                              <span className="text-green-400 mt-1">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-8">
                {Object.entries(resumeData.skills.content).map(([category, skills], index) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h4 className="text-xl font-bold text-white mb-6 capitalize">
                      {category.replace('_', ' ')}
                    </h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {skills.map((skill, i) => (
                        <div key={skill.name} className="bg-white/5 border border-white/10 rounded-xl p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-medium">{skill.name}</span>
                            <span className="text-blue-400 text-sm">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <motion.div
                              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumeData.projects.content.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
                  >
                    <h4 className="text-lg font-bold text-white mb-3">{project.name}</h4>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-green-400 font-medium text-sm">{project.impact}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PremiumResume;
