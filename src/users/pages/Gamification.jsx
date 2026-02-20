import React from "react";
import { Link } from "react-router-dom";

const Gamification = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#134E5E] to-[#0B3037] p-10">
      <h1 className="text-4xl text-white font-bold mb-8">Music Rewards</h1>

      {/* Listening Streak */}
      <div className="glass p-6 rounded-xl text-white mb-8 text-center">
        <h2 className="text-2xl font-bold">🔥 7 Day Streak!</h2>
        <p className="mt-2">Keep listening daily to extend your streak!</p>
      </div>

      {/* Badges */}
      <div>
        <h2 className="text-2xl text-white mb-4">Your Badges</h2>
        <div className="flex gap-6">
          <div className="glass p-4 rounded-xl text-center text-white">
            🎶 <p className="mt-2">Pop Lover</p>
          </div>
          <div className="glass p-4 rounded-xl text-center text-white">
            🌙 <p className="mt-2">Night Owl</p>
          </div>
          <div className="glass p-4 rounded-xl text-center text-white">
            💪 <p className="mt-2">Workout Beast</p>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="mt-10">
        <h2 className="text-2xl text-white mb-4">Leaderboard</h2>
        <div className="glass p-6 rounded-xl text-white">
          <ul className="space-y-3">
            <li>🥇 Alex – 120 songs</li>
            <li>🥈 Maria – 98 songs</li>
            <li>🥉 You – 87 songs</li>
          </ul>
        </div>
      </div>
      <div className="text-center mt-4">
            <Link to={"/profile"}>
              <button
                className="text-teal-200 hover:text-teal-300 transition">
                ← Back to Profile
              </button>
            </Link>
          </div>
    </div>
  );
};

export default Gamification;
