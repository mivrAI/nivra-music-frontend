import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, Heart, Plus, Filter } from "lucide-react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { searchSpotifySongsApi } from "../../services/allAPI";
import { Link } from "react-router-dom";

const Playlist = () => {
  const [selectedMood, setSelectedMood] = useState("All Playlists");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  const moodCategories = [
    "All Playlists",
    "Happy & Upbeat",
    "Calm & Relaxed",
    "Focused",
    "Energetic",
    "Melancholic",
  ];

  const handleMoodSelect = async (mood) => {
    setSelectedMood(mood);
    if (mood === "All Playlists") {
      setSongs([]);
      return;
    }
    setLoading(true);
    try {
      const result = await searchSpotifySongsApi(mood);
      setSongs(result.data || []);
    } catch (err) {
      console.error("Error fetching songs:", err);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <>
      <Header />

      {/* Page fade-in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-25 min-h-screen text-white"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center py-16 px-4"
        >
          <div className="glass p-20">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Your Perfect Playlist
            </h1>
            <p className="text-lg max-w-2xl mx-auto">
              Browse through our collection of mood-based playlists curated to
              match every emotion and moment in your life.
            </p>

            {/* Mood Categories */}
            <motion.div
              className="flex flex-wrap justify-center gap-4 mt-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {moodCategories.map((mood) => (
                <motion.button
                  key={mood}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMoodSelect(mood)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedMood === mood
                      ? "bg-teal-400 text-white"
                      : "bg-teal-700/50 text-teal-200 hover:bg-teal-600/50"
                  }`}
                >
                  {mood}
                </motion.button>
              ))}
            </motion.div>

            <div className="mt-8">
              <Link
                to="/moods"
                className="px-6 py-3 border border-teal-500 rounded-full hover:bg-teal-600 hover:text-white transition"
              >
                Explore Moods
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Fetched Songs Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          transition={{ delay: 0.3 }}
          className="px-4 md:px-8 mb-20"
        >
          {loading ? (
            <p className="text-center text-teal-300">Fetching songs...</p>
          ) : songs.length > 0 ? (
            <>
              <h2 className="text-2xl font-bold mb-8">
                {selectedMood} Songs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {songs.map((song) => (
                  <motion.div
                    key={song.id}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 8px 25px rgba(0,0,0,0.3)",
                    }}
                    className="glass bg-gradient-to-br
                     from-teal-700/40 to-cyan-700/40 rounded-2xl p-4 backdrop-blur-sm cursor-pointer group"
                  >
                    <img
                      src={song.image}
                      alt={song.name}
                      className="w-full h-48 object-cover rounded-xl mb-4"
                    />
                    <h3 className="font-bold text-lg mb-1">{song.name}</h3>
                    <p className="text-teal-200 text-sm mb-3">
                      {song.artist}
                    </p>
                    <div className="flex justify-between items-center">
                      {song.preview ? (
                        <audio
                          controls
                          src={song.preview}
                          className="w-32"
                        ></audio>
                      ) : (
                        <span className="text-xs text-gray-400">
                          No preview
                        </span>
                      )}
                      <motion.a
                        href={song.spotifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.2 }}
                        className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center"
                      >
                        <Play className="w-4 h-4 text-white ml-0.5" />
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-400">
              Select a mood to discover matching songs.
            </p>
          )}
        </motion.section>
      </motion.div>

      <Footer />
    </>
  );
};

export default Playlist;
