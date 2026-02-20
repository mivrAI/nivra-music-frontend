import React, { useState } from "react";

const MoodPlaylist = () => {
  const [mood, setMood] = useState("");
  const [playlists, setPlaylists] = useState([]);

  const handleGenerate = () => {
    // dummy playlist data (later connect API/AI)
    const data = [
      { title: "Happy Vibes", songs: 20 },
      { title: "Chill Evenings", songs: 15 },
      { title: "Workout Pump", songs: 25 },
    ];
    setPlaylists(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#134E5E] to-[#0B3037] flex flex-col items-center p-10">
      <h1 className="text-4xl text-white font-bold mb-6">🎧 Mood Playlists</h1>
      <div className="glass p-6 rounded-xl flex items-center gap-3 w-full max-w-xl">
        <input
          type="text"
          placeholder="Enter your mood (e.g. Happy, Sad, Chill)"
          className="flex-1 p-3 rounded-lg outline-none bg-transparent text-white"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />
        <button
          onClick={handleGenerate}
          className="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600"
        >
          Generate
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10 w-full max-w-4xl">
        {playlists.map((p, i) => (
          <div key={i} className="glass p-6 rounded-xl text-center text-white">
            <h2 className="text-xl font-bold">{p.title}</h2>
            <p className="mt-2 text-gray-300">{p.songs} songs</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodPlaylist;
