import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../../components/Footer";

const moods = ["Happy 😊", "Sad 😢", "Chill 😌", "Party 🎉", "Romantic 💖", "Workout 💪"];
const genres = ["Pop", "Rock", "Hip-Hop", "Jazz", "Classical", "EDM", "Indie"];
const songs = [
    "Blinding Lights – The Weeknd",
    "Shape of You – Ed Sheeran",
    "Levitating – Dua Lipa",
    "Calm Down – Rema",
    "Perfect – Ed Sheeran",
    "Believer – Imagine Dragons",
    "Stay – Justin Bieber",
];

const CreatePlaylist = () => {
    const [step, setStep] = useState(1);
    const [playlistName, setPlaylistName] = useState("");
    const [selectedMoods, setSelectedMoods] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedSongs, setSelectedSongs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const toggleSelect = (item, setState, state) => {
        setState(
            state.includes(item)
                ? state.filter((i) => i !== item)
                : [...state, item]
        );
    };

    const handleSave = () => {
        const newPlaylist = {
            name: playlistName,
            moods: selectedMoods,
            genres: selectedGenres,
            songs: selectedSongs,
        };
        console.log("New Playlist Created:", newPlaylist);
        alert(`Playlist "${playlistName}" created successfully!`);
    };

    return (
        <>
            <Header />
            <div className="mt-25 min-h-screen flex justify-center px-4 py-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="glass w-full max-w-4xl p-8 rounded-2xl shadow-lg text-white"
                >
                    <h1 className="text-4xl font-bold mb-8">
                        Create Your Playlist
                    </h1>

                    {/* Step 1: Playlist Name */}
                    {step === 1 && (
                        <div>
                            <label className="block text-lg font-medium mb-2">
                                Playlist Name
                            </label>
                            <input
                                type="text"
                                value={playlistName}
                                onChange={(e) => setPlaylistName(e.target.value)}
                                placeholder="Enter playlist name..."
                                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-teal-400 focus:outline-none text-black"
                            />
                            <div className="flex justify-end mt-6">
                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!playlistName}
                                    className="px-6 py-2 bg-teal-500 rounded-lg disabled:opacity-50"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Moods */}
                    {step === 2 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Select Moods</h2>
                            <div className="flex flex-wrap gap-3">
                                {moods.map((mood) => (
                                    <button
                                        key={mood}
                                        onClick={() =>
                                            toggleSelect(mood, setSelectedMoods, selectedMoods)
                                        }
                                        className={`px-4 py-2 rounded-lg ${selectedMoods.includes(mood)
                                                ? "bg-teal-500"
                                                : "glass border border-gray-300"
                                            }`}
                                    >
                                        {mood}
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-between mt-6">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-6 py-2 bg-gray-500 rounded-lg"
                                >
                                    ← Back
                                </button>
                                <button
                                    onClick={() => setStep(3)}
                                    className="px-6 py-2 bg-teal-500 rounded-lg"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Genres */}
                    {step === 3 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Select Genres</h2>
                            <div className="flex flex-wrap gap-3">
                                {genres.map((genre) => (
                                    <button
                                        key={genre}
                                        onClick={() =>
                                            toggleSelect(genre, setSelectedGenres, selectedGenres)
                                        }
                                        className={`px-4 py-2 rounded-lg ${selectedGenres.includes(genre)
                                                ? "bg-cyan-500"
                                                : "glass border border-gray-300"
                                            }`}
                                    >
                                        {genre}
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-between mt-6">
                                <button
                                    onClick={() => setStep(2)}
                                    className="px-6 py-2 bg-gray-500 rounded-lg"
                                >
                                    ← Back
                                </button>
                                <button
                                    onClick={() => setStep(4)}
                                    className="px-6 py-2 bg-teal-500 rounded-lg"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Songs */}
                    {step === 4 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Recent Played Songs</h2>

                            {/* 🔍 Search Bar */}
                            <input
                                type="text"
                                placeholder="Search songs..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-3 mb-4 rounded-lg border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-400"
                            />

                            {/* Filtered Songs */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {songs
                                    .filter((song) =>
                                        song.toLowerCase().includes(searchTerm.toLowerCase())
                                    )
                                    .map((song) => (
                                        <div
                                            key={song}
                                            onClick={() =>
                                                toggleSelect(song, setSelectedSongs, selectedSongs)
                                            }
                                            className={`cursor-pointer glass p-4 rounded-lg ${selectedSongs.includes(song)
                                                    ? "border-2 border-teal-400 bg-teal-600/40"
                                                    : ""
                                                }`}
                                        >
                                            {song}
                                        </div>
                                    ))}
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex justify-between mt-6">
                                <button
                                    onClick={() => setStep(3)}
                                    className="px-6 py-2 bg-gray-500 rounded-lg"
                                >
                                    ← Back
                                </button>
                                <button
                                    onClick={() => setStep(5)}
                                    className="px-6 py-2 bg-teal-500 rounded-lg"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}


                    {/* Step 5: Review */}
                    {step === 5 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Review Playlist</h2>
                            <div className="glass p-4 rounded mb-4">
                                <p>
                                    <strong>Name:</strong> {playlistName}
                                </p>
                                <p>
                                    <strong>Moods:</strong> {selectedMoods.join(", ")}
                                </p>
                                <p>
                                    <strong>Genres:</strong> {selectedGenres.join(", ")}
                                </p>
                                <p>
                                    <strong>Songs:</strong> {selectedSongs.join(", ")}
                                </p>
                            </div>
                            <div className="flex justify-between mt-6">
                                <button
                                    onClick={() => setStep(4)}
                                    className="px-6 py-2 bg-gray-500 rounded-lg"
                                >
                                    ← Back
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-6 py-2 bg-green-600 rounded-lg"
                                >
                                    Save Playlist
                                </button>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
            <Footer />
        </>
    );
};

export default CreatePlaylist;
