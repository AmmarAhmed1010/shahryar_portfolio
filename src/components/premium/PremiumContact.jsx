import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PremiumContact = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    project: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    // Reset form or show success message
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'shahryaralamft@gmail.com',
      description: 'Best for detailed project discussions',
      action: 'mailto:shahryaralamft@gmail.com'
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: 'github.com/shahryar',
      description: 'View my code and projects',
      action: 'https://github.com/shahryaralam688'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/shahryar',
      description: 'Professional networking',
      action: 'https://www.linkedin.com/in/shahryar-alam-ft/'
    },
    
      
  ];

  const stats = [
    { label: 'GitHub Stars', value: '1.2K+', icon: '⭐' },
    { label: 'Followers', value: '850+', icon: '👥' },
    { label: 'Projects Completed', value: '25+', icon: '✅' },
    { label: 'Client Satisfaction', value: '98%', icon: '😊' }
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
          Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Connect</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Ready to bring your iOS app idea to life? Let's discuss your project and create something amazing together.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left Column - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {/* Availability Status */}
          <div className="flex items-center space-x-3 mb-8">
            <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}>
              <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'} animate-ping`}></div>
            </div>
            <span className="text-white font-medium">
              {isOnline ? 'Available for new projects' : 'Currently busy'}
            </span>
          </div>

          {/* 3D Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Start a Project</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="relative"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                    required
                  />
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-600/20 opacity-0 pointer-events-none"
                    whileFocus={{ opacity: 1 }}
                  />
                </motion.div>

                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="relative"
                >
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                    required
                  />
                </motion.div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Company (Optional)"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                />

                <select
                  value={formData.project}
                  onChange={(e) => setFormData({...formData, project: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                  required
                >
                  <option value="" className="bg-gray-800">Project Type</option>
                  <option value="ios-app" className="bg-gray-800">iOS App Development</option>
                  <option value="ar-app" className="bg-gray-800">AR Application</option>
                  <option value="ble-integration" className="bg-gray-800">BLE Integration</option>
                  <option value="consultation" className="bg-gray-800">Technical Consultation</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </div>

              <select
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                required
              >
                <option value="" className="bg-gray-800">Project Budget</option>
                <option value="5k-10k" className="bg-gray-800">$5K - $10K</option>
                <option value="10k-25k" className="bg-gray-800">$10K - $25K</option>
                <option value="25k-50k" className="bg-gray-800">$25K - $50K</option>
                <option value="50k+" className="bg-gray-800">$50K+</option>
              </select>

              <textarea
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows={4}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300 resize-none"
                required
              />

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span>🚀</span>
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Right Column - Contact Info & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Contact Methods */}
          <div className="grid gap-4">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.action}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{method.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{method.title}</h4>
                    <p className="text-blue-400">{method.value}</p>
                    <p className="text-gray-400 text-sm">{method.description}</p>
                  </div>
                  <motion.div
                    className="text-gray-400 group-hover:text-white"
                    whileHover={{ x: 5 }}
                  >
                    →
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social Proof Stats */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Social Proof</h3>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Location & Timezone */}
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Location & Availability</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🌍</span>
                <div>
                  <p className="text-white font-medium">Pakistan (PKT)</p>
                  <p className="text-gray-400 text-sm">UTC +5:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="text-white font-medium">Working Hours</p>
                  <p className="text-gray-400 text-sm">9:00 AM - 6:00 PM PKT</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="text-white font-medium">Response Time</p>
                  <p className="text-gray-400 text-sm">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PremiumContact;
