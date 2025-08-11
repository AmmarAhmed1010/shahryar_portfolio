import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, User as UserIcon, ArrowRight, MessageSquare, Clock as ClockIcon, Phone, MapPin } from 'lucide-react';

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
      icon: <Mail className="w-6 h-6 text-blue-400" />,
      title: 'Email',
      value: 'shahryaralamft@gmail.com',
      description: 'Best for detailed project discussions',
      action: 'mailto:shahryaralamft@gmail.com'
    },
    {
      icon: <Github className="w-6 h-6 text-gray-300" />,
      title: 'GitHub',
      value: 'github.com/shahryar',
      description: 'View my code and projects',
      action: 'https://github.com/shahryaralam688'
    },
    {
      icon: <Linkedin className="w-6 h-6 text-blue-500" />,
      title: 'LinkedIn',
      value: 'linkedin.com/in/shahryar',
      description: 'Professional networking',
      action: 'https://www.linkedin.com/in/shahryar-alam-ft/'
    },
    
      
  ];

  

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-16">
  
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
          <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-xs tracking-wide text-gray-300">Premium Collaboration</span>
        </div>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">
          Let's
          {' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-purple-600">Connect</span>
        </h2>
        <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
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
          {/* 3D Contact Form */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl shadow-blue-900/10">
            <h3 className="text-2xl font-bold text-white mb-6">Start a Project</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="relative"
                >
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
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
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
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
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300 resize-none min-h-[120px]"
                required
              />

              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Share goals, timeline, and any references if available.</span>
                <span>{formData.message.length}/1000</span>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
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
                  <div className="p-2 bg-white/10 rounded-lg">{method.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{method.title}</h4>
                    <p className="text-blue-400">{method.value}</p>
                    <p className="text-gray-400 text-sm">{method.description}</p>
                  </div>
                  <motion.div
                    className="text-gray-400 group-hover:text-white"
                    whileHover={{ x: 5 }}
                  >
                    <ArrowRight className="w-5 h-5" />
             </motion.div>
                </div>
              </motion.a>
            ))}
          </div>

       

        </motion.div>
      </div>
    </div>
  );
};

export default PremiumContact;
