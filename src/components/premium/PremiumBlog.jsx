import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Smartphone, FileText, Hourglass, Send } from 'lucide-react';

const PremiumBlog = ({ isDarkMode }) => {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    {
      id: 1,
      title: 'Building BLE-Connected iOS Apps: A Complete Guide',
      excerpt: 'Learn how to create iOS applications that communicate with Bluetooth Low Energy devices, from discovery to data exchange.',
      content: 'Detailed guide on implementing CoreBluetooth framework...',
      author: 'Shahryar Alam',
      date: '2024-01-15',
      readTime: '8 min read',
      tags: ['Swift', 'BLE', 'CoreBluetooth', 'iOS'],
      category: 'Tutorial',
      image: '/blog1.jpg',
      featured: true
    },
    {
      id: 2,
      title: 'ARKit and RoomPlan: Scanning Real-World Spaces',
      excerpt: 'Explore the power of RoomPlan API for creating 3D room scans and integrating them into your AR applications.',
      content: 'Step-by-step implementation of RoomPlan...',
      author: 'Shahryar Alam',
      date: '2024-01-10',
      readTime: '12 min read',
      tags: ['ARKit', 'RoomPlan', 'iOS', '3D'],
      category: 'Deep Dive',
      image: '/blog2.jpg',
      featured: false
    },
    {
      id: 3,
      title: 'SwiftUI Performance Optimization Techniques',
      excerpt: 'Discover advanced techniques to optimize your SwiftUI apps for better performance and smoother animations.',
      content: 'Performance optimization strategies...',
      author: 'Shahryar Alam',
      date: '2024-01-05',
      readTime: '6 min read',
      tags: ['SwiftUI', 'Performance', 'iOS', 'Optimization'],
      category: 'Best Practices',
      image: '/blog3.jpg',
      featured: false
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
          Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Blog</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Sharing insights, tutorials, and best practices from my iOS development journey.
        </p>
      </motion.div>

      {/* Featured Post */}
      {blogPosts.find(post => post.featured) && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {(() => {
            const featuredPost = blogPosts.find(post => post.featured);
            return (
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-4">
                      Featured Post
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-4">{featuredPost.title}</h3>
                    <p className="text-gray-300 mb-6">{featuredPost.excerpt}</p>
                    
                    <div className="flex items-center space-x-4 mb-6 text-sm text-gray-400">
                      <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {featuredPost.date}</span>
                      <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {featuredPost.readTime}</span>
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded">
                        {featuredPost.category}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredPost.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-white/10 text-white rounded-full text-sm">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      onClick={() => setSelectedPost(featuredPost)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      Read Full Article
                    </motion.button>
                  </div>

                  <div className="relative">
                    <div className="w-full h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-16 h-16 text-blue-400" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}

      {/* Blog Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.filter(post => !post.featured).map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
          >
            {/* Post Image */}
            <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
              <FileText className="w-10 h-10 text-blue-400" />
            </div>

            {/* Post Content */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">
                  {post.category}
                </span>
                <span className="text-gray-400 text-xs">{post.readTime}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{post.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-white/10 text-white rounded text-xs">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-xs flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
                <motion.button
                  onClick={() => setSelectedPost(post)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-blue-400 hover:text-blue-300 font-medium text-sm"
                >
                  Read More →
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Coming Soon Posts */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-6">Coming Soon</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            'Advanced Core Data Relationships',
            'Building Custom SwiftUI Components',
            'iOS App Security Best Practices'
          ].map((title, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 opacity-60"
            >
              <div className="flex justify-center mb-3">
                <Hourglass className="w-8 h-8 text-yellow-400" />
              </div>
              <h4 className="text-white font-medium">{title}</h4>
              <p className="text-gray-400 text-sm mt-2">Coming soon...</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Newsletter Signup */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8 text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
        <p className="text-gray-300 mb-6">Get notified when I publish new iOS development tutorials and insights.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            <span className="flex items-center justify-center">
              <Send className="w-4 h-4 mr-2" />
              Subscribe
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default PremiumBlog;
