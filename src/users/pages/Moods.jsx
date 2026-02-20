import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../../components/Footer";

const Moods = () => {
  const [mood, setMood] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Mock song data
  const songs = {
    happy: [
      { title: "Good Vibes", artist: "Sunny Beats", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4" },
      { title: "Shine Bright", artist: "Golden Tunes", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    ],
    sad: [
      { title: "Rainy Thoughts", artist: "Deep Soul", img: "https://images.unsplash.com/photo-1508780709619-79562169bc64" },
      { title: "Echoes", artist: "Blue Haze", img: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913" },
    ],
    focus: [
      { title: "Deep Flow", artist: "Mind Beats", img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" },
      { title: "Laser Focus", artist: "Clarity", img: "https://images.unsplash.com/photo-1522120692681-5b3e06b95c31" },
    ],
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const moodKey = mood.toLowerCase();
    if (songs[moodKey]) {
      setSuggestions(songs[moodKey]);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <>
      <Header />
      <div className="glass mt-30 min-h-screen flex flex-col items-center justify-between px-4 py-10">
              
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-6 flex flex-col space-y-6"
        >
          <div>
          {/* Chat header */}
          <h2 className="text-2xl font-bold text-white mb-2">
            How are you feeling today?
          </h2>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center space-x-3">
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Type your mood... (happy, sad, focus)"
              className="flex-grow px-4 py-2 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none border border-gray-300 text-gray-800"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-semibold"
            >
              Send
            </motion.button>
          </form>
        </div>

          {/* Suggestions */}
          <div>
          {suggestions.length > 0 ? (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Songs For You</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {suggestions.map((song, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-4 bg-white/20 p-3 rounded-xl shadow-md"
                  >
                    <img
                      src={song.img}
                      alt={song.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">{song.title}</h4>
                      <p className="text-sm text-gray-200">{song.artist}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-200">
              Enter a mood like <span className="font-semibold">happy</span>,{" "}
              <span className="font-semibold">sad</span>, or{" "}
              <span className="font-semibold">focus</span> 🎶
            </p>
          )}
        </div>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Moods;
