import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { FaHeadphones, FaStar, FaChartLine, FaMusic, FaHeart, FaBrain, FaThLarge, FaUserFriends, FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {Star} from 'lucide-react';
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import bg1 from '../../assets/bg1.jpg'


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
}

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-[#0F3A44]/60 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
  >
    <div className="text-4xl mb-4" style={{ color }}>
      <Icon />
    </div>
    <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
    <p className="text-gray-300 text-sm">{desc}</p>
  </motion.div>
);

const playlists = [
  {
    mood: "Relaxed Evening",
    desc: "Perfect for unwinding after a long day",
    cover:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=80&h=80&q=80",
    tracks: [
      {
        img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=60&h=60&q=80",
        title: "Midnight Thoughts",
        artist: "Luna Wave",
        time: "3:42",
      },
      {
        img: "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=60&h=60&q=80",
        title: "Euphoria",
        artist: "Sky Collective",
        time: "4:15",
      },
      {
        img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=60&h=60&q=80",
        title: "Dreaming in Color",
        artist: "Echo Waves",
        time: "3:58",
      },
      {
        img: "https://images.unsplash.com/photo-1522120692681-5b3e06b95c31?auto=format&fit=crop&w=60&h=60&q=80",
        title: "Lost in Thought",
        artist: "Mindful Journey",
        time: "5:22",
      },
    ],
  },
  {
    mood: "Happy Vibes",
    desc: "Feel the energy with uplifting beats",
    cover:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=80&h=80&q=80",
    tracks: [
      {
        img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
        title: "Sunrise Groove",
        artist: "Bright Beats",
        time: "3:20",
      },
      {
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        title: "Shine On",
        artist: "Golden Rays",
        time: "4:05",
      },
      {
        img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
        title: "Dancing Skies",
        artist: "Aurora Waves",
        time: "3:45",
      },
      {
        img: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc",
        title: "Joyride",
        artist: "Sunny Crew",
        time: "4:15",
      },
    ],
  },
  {
    mood: "Focus Mode",
    desc: "Stay productive with deep focus sounds",
    cover:
      "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=80&h=80&q=80",
    tracks: [
      {
        img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
        title: "Deep Flow",
        artist: "Mind Beats",
        time: "5:10",
      },
      {
        img: "https://images.unsplash.com/photo-1522120692681-5b3e06b95c31",
        title: "Laser Focus",
        artist: "Clarity",
        time: "4:30",
      },
      {
        img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
        title: "Night Study",
        artist: "Calm Minds",
        time: "6:00",
      },
      {
        img: "https://images.unsplash.com/photo-1520975918318-3e7c549aabd7",
        title: "Zen Mode",
        artist: "Tranquil Sound",
        time: "5:25",
      },
    ],
  }
];

const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "This platform completely transformed my relationship to music. It knows exactly what I need to hear and when I need to hear it.",
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Michael T.",
      rating: 5,
      text: "The mood detection is automatically accurate. I just open the app and it plays exactly what matches my emotional state.",
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Elena K.",
      rating: 5,
      text: "I've discovered so many new artists in the exact moment I'm looking. It helped me understand my music style and exactly how to channel it."
    }
  ];

const fadeVariant = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};


const Home = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % playlists.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + playlists.length) % playlists.length);

  return (
    <>
      <Header />
      <div className="text-white">
        {/* Hero Section */}
        <section className="relative h-screen flex flex-col justify-center items-center text-center  overflow-hidden">
          {/* Main Content */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="tracking-wide leading-none mt-20 text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[350px]"
              style={{ fontFamily: "Radon" }}
            >
              NIVRA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl italic mt-4"
            >
              “Let Your Mood Choose the Music”
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-10 flex flex-wrap justify-center gap-6"
            >
              <Link
                to="/playlist"
                className="glass px-6 py-3 bg-teal-500 rounded-full hover:bg-teal-600 transition"
              >
                Start Listening
              </Link>
              <Link
                to="/moods"
                className="px-6 py-3 border border-teal-500 text-white rounded-full hover:bg-teal-600 hover:text-white transition"
              >
                Explore Moods
              </Link>
            </motion.div>
          </div>
        </section>



        {/* Why Music Mood Matcher */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative py-20 px-6 md:px-20 bg-gradient-to-b from-[#0B3037] to-[#091d21] text-gray-100"
        >
          <h2 className="text-4xl font-extrabold text-center mb-14 tracking-wide">
            Why <span className="text-teal-400">Music Mood Matcher?</span>
          </h2>

          <div className="glass relative p-10 rounded-3xl shadow-2xl grid md:grid-cols-2 gap-12 items-center">

            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-gray-300">
                Nivra connects your emotions with the perfect soundtrack. It’s not just music,
                it’s <span className="text-teal-400 font-semibold">your mood in harmony</span>.
              </p>

              <ul className="space-y-4 text-lg">
                <li className="flex items-center gap-3">
                  <FaMusic className="text-teal-400 text-2xl" />
                  <span>Mood-based playlists that adapt to your emotional state</span>
                </li>
                <li className="flex items-center gap-3">
                  <FaStar className="text-yellow-400 text-2xl" />
                  <span>Save your favorites and create personalized collections</span>
                </li>
                <li className="flex items-center gap-3">
                  <FaChartLine className="text-pink-400 text-2xl" />
                  <span>Track your listening habits and discover mood patterns</span>
                </li>
                <li className="flex items-center gap-3">
                  <FaHeadphones className="text-purple-400 text-2xl" />
                  <span>Access curated collections from music experts</span>
                </li>
              </ul>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <img
                src={bg1}
                alt="Music"
                className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </div>

          <div className="absolute top-10 left-10 w-40 h-40 bg-teal-500/30 blur-3xl rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-56 h-56 bg-pink-500/20 blur-3xl rounded-full animate-pulse"></div>
        </motion.section>

        {/* features section */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-20 bg-gradient-to-b from-[#134E5E] to-[#0B3037] px-6 md:px-20"
        >
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center mb-10 tracking-wide">
              Elevate <span className="text-teal-400">Your Listening Experience</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Nivra brings you innovative features designed to connect your emotions
              with the perfect soundtrack.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="glass p-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <FeatureCard
              icon={FaHeart}
              title="Mood-Based Playlists"
              desc="Our AI analyzes your mood and creates the perfect playlist to match your emotional state."
              color="#FFD700"
            />
            <FeatureCard
              icon={FaBrain}
              title="Smart Suggestions"
              desc="Discover new music that resonates with your current feelings and preferences."
              color="#FF4081"
            />
            <FeatureCard
              icon={FaThLarge}
              title="Personal Dashboard"
              desc="Track your listening habits and see how your music taste evolves with your moods."
              color="#00E5FF"
            />
            <FeatureCard
              icon={FaUserFriends}
              title="Admin-Curated Collections"
              desc="Access expertly crafted playlists designed for specific emotional experiences."
              color="#FF1744"
            />
          </div>
        </motion.section>

        {/* Playlist Preview */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-20 bg-gradient-to-b from-[#134E5E] to-[#0B3037] px-6 md:px-20"
        >
          {/* Heading */}
          <h2 className="text-4xl font-extrabold text-center mb-14 tracking-wide text-white">
            Experience <span className="text-teal-400">Your Mood in Music</span>
          </h2>

          <div className="glass p-10 grid md:grid-cols-2 gap-10 items-center">
            {/* Left Playlist Card with Carousel */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  variants={fadeVariant}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-yellow-400/20 via-pink-400/20 to-purple-500/20 rounded-2xl shadow-xl p-6 backdrop-blur-md"
                >
                  {/* Playlist Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <img
                      src={playlists[index].cover}
                      alt={playlists[index].mood}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {playlists[index].mood}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {playlists[index].desc}
                      </p>
                    </div>
                  </div>

                  {/* Track List */}
                  <ul className="space-y-4">
                    {playlists[index].tracks.map((track, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between bg-white/5 px-3 py-2 rounded-lg hover:bg-white/10 transition"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={track.img}
                            alt={track.title}
                            className="w-12 h-12 rounded-md object-cover"
                          />
                          <div>
                            <p className="text-white font-medium">{track.title}</p>
                            <p className="text-gray-400 text-sm">{track.artist}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-gray-400 text-sm">{track.time}</span>
                          <button className="text-teal-400 hover:text-teal-300">
                            <FaPlay />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button className=" mt-6 px-6 py-2 text-white rounded-full transition hover:bg-teal-500/30 hover:scale-105">
                    Listen to Full Playlist
                  </button>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={prev}
                className="absolute left-[-40px] top-1/2 -translate-y-1/2 text-white text-2xl hover:text-teal-400"
              >
                <FaChevronLeft />
              </button>
              <button
                onClick={next}
                className="absolute right-[-40px] top-1/2 -translate-y-1/2 text-white text-2xl hover:text-teal-400"
              >
                <FaChevronRight />
              </button>
            </div>

            {/* Right Description */}
            <div className="ps-5">
              <h3 className="text-2xl font-bold text-white mb-4">
                Your Personalized Mood Playlists
              </h3>
              <p className="text-gray-300 mb-6">
                Nivra's advanced algorithm analyzes your current mood and creates
                custom playlists that perfectly match how you feel. Whether you need
                motivation, relaxation, or focus, we’ve got the perfect soundtrack
                for every emotion.
              </p>

              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-yellow-400 rounded-full" />
                  <span className="text-gray-200">Happy & Energetic</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-pink-400 rounded-full" />
                  <span className="text-gray-200">Calm & Relaxed</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-blue-400 rounded-full" />
                  <span className="text-gray-200">Focused & Productive</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Testimonials */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="py-20 px-4 md:px-8 bg-gradient-to-r from-teal-800/30 to-cyan-800/30"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                className="glass bg-gradient-to-br from-teal-700/50 to-cyan-700/50 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-orange-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-teal-200 leading-relaxed">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

        {/* Call to Action */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className=" py-20 bg-gradient-to-r from-pink-500/20 to-orange-500/20 px-6 md:px-20 text-center rounded-2xl mt-5 mx-4 mb-10"
        >
          <div className="glass p-20">
            <h2 className="text-4xl font-extrabold text-center mb-14 tracking-wide text-white">
              Your <span className="text-teal-400">emotions</span>, your <span className="text-teal-400"> soundtrack.</span>
            </h2>
            <p className="mt-2 text-lg">
              Join thousands of music lovers who have discovered their perfect soundtrack.
            </p>
            <Link
              to="/register"
              className="glass mt-6 inline-block px-6 py-3 bg-teal-500 rounded-full hover:bg-teal-600 transition"
            >
              Get Started Now
            </Link>
          </div>
        </motion.section>
      </div>
      <Footer />
    </>

  )
}



export default Home
