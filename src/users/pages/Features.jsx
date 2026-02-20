
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Heart, 
  TrendingUp, 
  BarChart3, 
  Music, 
  Shield, 
  Cloud, 
  Smartphone,
  ChevronRight,
  Zap,
  Users,
  Lock
} from 'lucide-react';
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom';

const Features = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      id: 1,
      icon: <Heart className="w-8 h-8 text-orange-400" />,
      title: "Mood-Based Playlists",
      description: "Our AI analyzes your mood and creates the perfect playlist to match your emotional state. Using advanced algorithms, we detect subtle emotional cues and match them with music that amplifies or complements your feelings.",
      image: "/api/placeholder/400/300",
      imageAlt: "Mood analysis interface",
      link: "Learn more"
    },
    {
      id: 2,
      icon: <Zap className="w-8 h-8 text-pink-400" />,
      title: "Smart Suggestions",
      description: "Discover new music that resonates with your current mood and preferences. Our recommendation engine learns from your listening habits, favorite genres, artists, and tracks you skip, maximizing your musical discovery potential over time.",
      image: "/api/placeholder/400/300",
      imageAlt: "Smart recommendation system",
      link: "Learn more"
    },
    {
      id: 3,
      icon: <BarChart3 className="w-8 h-8 text-yellow-400" />,
      title: "Personal Dashboard",
      description: "Track your listening habits and see how your music taste evolves over time. Detailed insights into your emotional patterns help you understand yourself better and show connections between your moods, music choices, and time of day.",
      image: "/api/placeholder/400/300",
      imageAlt: "Analytics dashboard",
      link: "Learn more"
    },
    {
      id: 4,
      icon: <Users className="w-8 h-8 text-purple-400" />,
      title: "Admin-Curated Collections",
      description: "Access expertly crafted playlists designed for specific emotional experiences. Our team of music experts and psychologists create collections perfect for meditation, productivity, relaxation, and more.",
      image: "/api/placeholder/400/300",
      imageAlt: "DJ mixing music",
      link: "Learn more"
    }
  ];

  const additionalFeatures = [
    {
      icon: <Music className="w-6 h-6" />,
      title: "AI Mood Detection",
      description: "Optimal mood detection through audio analysis and musical selection"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Mood Analytics",
      description: "Track your emotional patterns over time with detailed insights and trends"
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Cross-Platform Sync",
      description: "Seamless experience across all your devices"
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Storage",
      description: "Your playlists and preferences stored securely in the cloud"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Privacy Controls",
      description: "Full control over your data and user experience settings"
    }
  ];

  

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };
  return (
    <>
    <Header/>
    <div className="mt-25 min-h-screen text-white">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-20 px-4"
      >
        <div className='glass p-10'>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Features That Transform Your Music <br /> Experience
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed">
            More than just a cutting-edge technology with emotional intelligence to create a 
            music experience that adapts to you and grows with you.
          </p>
        </div>
      </motion.section>

      {/* Main Features */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-4 md:px-8 max-w-7xl mx-auto"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            variants={itemVariants}
            onHoverStart={() => setHoveredFeature(feature.id)}
            onHoverEnd={() => setHoveredFeature(null)}
            className={`glass p-10 grid md:grid-cols-2 gap-12 items-center mb-20 ${
              index % 2 === 1 ? 'md:grid-flow-dense' : ''
            }`}
          >
            <div className={`${index % 2 === 1 ? ' md:col-start-2' : ''}`}>
              <motion.div 
                className="flex items-center mb-4"
                whileHover={{ scale: 1.05 }}
              >
                {feature.icon}
              </motion.div>
              <h2 className="text-3xl font-bold mb-6">{feature.title}</h2>
              <p className="text-lg text-white leading-relaxed mb-6">
                {feature.description}
              </p>
              <motion.button 
                whileHover={{ x: 5 }}
                className="flex items-center text-orange-400 font-semibold hover:text-orange-300 transition-colors"
              >
                <Link to={'/playlist'}>{feature.link}</Link>
                <ChevronRight className="w-4 h-4 ml-2" />
              </motion.button>
            </div>
            
            <div className={`${index % 2 === 1 ? 'md:col-start-1' : ''}`}>
              <motion.div
                className="relative rounded-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-80 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-2xl relative overflow-hidden">
                  {/* Feature-specific visual elements */}
                  {feature.id === 1 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/20 p-8 rounded-xl backdrop-blur-sm">
                        <div className="text-orange-400 text-2xl font-bold mb-2">You are ♪</div>
                        <div className="text-white text-lg">What you listen to</div>
                      </div>
                    </div>
                  )}
                  {feature.id === 2 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-to-r from-red-500 to-orange-500 rounded-full relative">
                        <div className="absolute inset-4 bg-black rounded-full flex items-center justify-center">
                          <div className="grid grid-cols-3 gap-1">
                            {[...Array(9)].map((_, i) => (
                              <div key={i} className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{animationDelay: `${i * 0.1}s`}}></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {feature.id === 3 && (
                    <div className="absolute inset-4 bg-black/30 rounded-xl p-4">
                      <div className="h-full flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-4">
                          <div className="w-20 h-8 bg-cyan-400 rounded"></div>
                          <div className="w-8 h-8 bg-orange-400 rounded-full"></div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-cyan-400 rounded w-3/4"></div>
                          <div className="h-2 bg-teal-400 rounded w-1/2"></div>
                          <div className="h-2 bg-orange-400 rounded w-2/3"></div>
                        </div>
                        <div className="flex justify-between mt-4">
                          <div className="w-16 h-12 bg-gradient-to-t from-cyan-500 to-transparent rounded"></div>
                          <div className="w-16 h-8 bg-gradient-to-t from-teal-500 to-transparent rounded"></div>
                          <div className="w-16 h-16 bg-gradient-to-t from-orange-500 to-transparent rounded"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  {feature.id === 4 && (
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-800">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-black/40 rounded-lg p-4 backdrop-blur-sm">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
                            <div>
                              <div className="h-3 bg-white/80 rounded w-24 mb-1"></div>
                              <div className="h-2 bg-white/60 rounded w-16"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r from-transparent to-black/20 transition-opacity duration-300 ${
                    hoveredFeature === feature.id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Even More to Explore */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="py-20 px-4 md:px-8"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Even More to Explore</h2>
          <p className="text-white mb-12 max-w-2xl mx-auto">
            Here's what packed with features designed to make your music experience more personal, intuitive, and enjoyable.
          </p>
          
          <div className="glass p-5 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-teal-700/40 to-cyan-700/40 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-teal-200 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="py-10 px- md:px-8 bg-gradient-to-r from-orange-600 to-orange-700"
      >
        <div className="glass p-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to experience music in a whole new way?
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who have transformed their music experience 
            with future's most advanced technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass -600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-colors"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-orange-600 transition-colors"
            >
              Watch Demo
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
    <Footer/>
    </>
  )
}

export default Features