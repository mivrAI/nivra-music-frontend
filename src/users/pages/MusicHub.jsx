import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";

const MusicHub = () => {
  const [activeTab, setActiveTab] = useState("search");
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = [
    { id: "search", label: "🔍 Search" },
    { id: "playlists", label: "📂 Playlists" },
    { id: "nowplaying", label: "🎶 Now Playing" },
    { id: "discover", label: "✨ Discover" },
  ];

  return (
    <>
      <Header />
      <div className="mt-25 min-h-screen bg-gradient-to-br from-[#134E5E] to-[#0B3037] text-white px-6 py-10">
        <h1 className="text-4xl font-bold text-center mb-10">
          Universal Music Hub
        </h1>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="glass flex space-x-4 p-2 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg transition ${
                  activeTab === tab.id
                    ? "bg-teal-500 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="glass p-6 rounded-xl shadow-lg">
          {activeTab === "search" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-center">
                🔍 Search Across Platforms
              </h2>
              <div className="flex justify-center">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for a song, artist, or album..."
                  className="w-full md:w-1/2 p-3 rounded-lg text-black"
                />
              </div>
            </div>
          )}

          {activeTab === "playlists" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-center">
                📂 Your Cross-Platform Playlists
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="glass p-4 rounded-lg hover:bg-teal-700/40 cursor-pointer">
                  <h3 className="font-semibold">🔥 Workout Mix</h3>
                  <p className="text-sm text-gray-200">Spotify + YouTube</p>
                </div>
                <div className="glass p-4 rounded-lg hover:bg-teal-700/40 cursor-pointer">
                  <h3 className="font-semibold">🌙 Chill Vibes</h3>
                  <p className="text-sm text-gray-200">Apple + Spotify</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "nowplaying" && (
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-4">🎶 Now Playing</h2>
              <div className="glass p-6 rounded-lg inline-block">
                <h3 className="text-xl font-semibold">Blinding Lights</h3>
                <p className="text-gray-300">The Weeknd • Spotify</p>
                <div className="mt-4">
                  <button className="px-4 py-2 bg-teal-500 rounded-lg hover:bg-teal-600">
                    ⏯ Play/Pause
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "discover" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-center">
                ✨ Discover New Music
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="glass p-4 rounded-lg hover:bg-teal-700/40 cursor-pointer">
                  <h3 className="font-semibold">Heat Waves – Glass Animals</h3>
                  <p className="text-sm text-gray-200">YouTube Music</p>
                </div>
                <div className="glass p-4 rounded-lg hover:bg-teal-700/40 cursor-pointer">
                  <h3 className="font-semibold">Save Your Tears – The Weeknd</h3>
                  <p className="text-sm text-gray-200">Apple Music</p>
                </div>
                <div className="glass p-4 rounded-lg hover:bg-teal-700/40 cursor-pointer">
                  <h3 className="font-semibold">Levitating – Dua Lipa</h3>
                  <p className="text-sm text-gray-200">Spotify</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MusicHub;
