import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faHeart } from "@fortawesome/free-solid-svg-icons";
import { faSquarePlus } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import EditProfile from "../components/EditProfile";

const NirvaProfile = () => {
  const [playlistStatus, setPlaylistStatus] = useState(true);
  const [likedStatus, setLikedStatus] = useState(false);
  const [historyStatus, setHistoryStatus] = useState(false);

  return (
    <>
      <Header />
      <div className="mt-25 min-h-screen pt-20 pb-20">
        <div className="flex flex-col items-center text-center">
          <div
            style={{
              width: "230px",
              height: "230px",
              borderRadius: "50%",
            }}
            className="bg-white p-3 shadow-xl glass"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/456/456212.png"
              alt="User Avatar" className="w-full h-full rounded-full object-cover"
            />
          </div>

          <p className="flex justify-center items-center mt-5">
            <span className="text-3xl font-bold text-white">
              User
            </span>
            <FontAwesomeIcon
              icon={faCircleCheck}
              className="text-blue-400 ms-3"
            />
          </p>
          <div className="flex gap-4 mt-3">
            <Link to={'/game'}>
              <button className="glass mt-4 px-6 py-2 rounded-lg text-white font-semibold">
                Streak!
              </button>
            </Link>
            <EditProfile />
          </div>
        </div>

        {/* Tabs */}
        <div className="md:px-10 mt-10">
          <div className="flex justify-center items-center gap-6 glass p-3 rounded-lg">
            <p
              onClick={() => {
                setPlaylistStatus(true);
                setLikedStatus(false);
                setHistoryStatus(false);
              }}
              className={
                playlistStatus
                  ? "p-3 text-teal-400 font-semibold cursor-pointer glass"
                  : "p-3 text-gray-300 cursor-pointer"
              }
            >
              My Playlists
            </p>
            <p
              onClick={() => {
                setPlaylistStatus(false);
                setLikedStatus(true);
                setHistoryStatus(false);
              }}
              className={
                likedStatus
                  ? "p-3 text-teal-400 font-semibold cursor-pointer glass"
                  : "p-3 text-gray-300 cursor-pointer"
              }
            >
              Liked Songs
            </p>
            <p
              onClick={() => {
                setPlaylistStatus(false);
                setLikedStatus(false);
                setHistoryStatus(true);
              }}
              className={
                historyStatus
                  ? "p-3 text-teal-400 font-semibold cursor-pointer glass"
                  : "p-3 text-gray-300 cursor-pointer"
              }
            >
              Listening History
            </p>
          </div>
        </div>

        {/* Content */}
        {playlistStatus && (
          <div className="glass p-10 mt-10 mx-10 rounded-xl shadow">
            <h1 className="text-center text-3xl font-medium text-white">
              My Playlists
            </h1>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="glass p-4 rounded shadow hover:shadow-lg transition">
                <img
                  src="https://i.scdn.co/image/ab67616d0000b273d2ed8f78dfdb7a4b8f6d1a2f"
                  alt="Playlist"
                  className="rounded mb-3"
                />
                <h2 className="text-xl font-semibold text-white">Chill Vibes</h2>
                <p className="text-gray-300">Lo-fi, chillhop, and soft beats.</p>
              </div>
              <div className="glass p-4 rounded shadow hover:shadow-lg transition">
                <img
                  src="https://i.scdn.co/image/ab67706f00000002b4ad2e7f493fc8f4c6266a36"
                  alt="Playlist"
                  className="rounded mb-3"
                />
                <h2 className="text-xl font-semibold text-white">Workout Pump</h2>
                <p className="text-gray-300">High energy gym bangers.</p>
              </div>
              <div className="glass p-4 rounded shadow flex flex-col justify-center items-center hover:shadow-lg transition">
                <Link to={'/createPlaylist'}>
                  <FontAwesomeIcon
                    icon={faSquarePlus}
                    className="fa-3x text-gray-300 mb-2"
                  />
                </Link>
                <p className="text-gray-400">Create New Playlist</p>
              </div>
            </div>
          </div>
        )}

        {likedStatus && (
          <div className="glass p-10 mt-10 mx-10 rounded-xl shadow">
            <h1 className="text-center text-3xl font-medium text-white mb-6">
              Liked Songs <FontAwesomeIcon icon={faHeart} />
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass p-6 rounded-xl shadow hover:scale-105 transform transition duration-300">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png"
                  alt="Blinding Lights"
                  className="w-full h-50 object-cover rounded-md mb-4"
                />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">
                    Blinding Lights – The Weeknd
                  </span>
                  <button className="text-red-400 hover:text-red-600 text-2xl"><FontAwesomeIcon icon={faHeart} /></button>
                </div>
              </div>

              <div className="glass p-6 rounded-xl shadow hover:scale-105 transform transition duration-300">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png"
                  alt="Shape of You"
                  className="w-full h-50 object-cover rounded-md mb-4"
                />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">
                    Shape of You – Ed Sheeran
                  </span>
                  <button className="text-red-400 hover:text-red-600 text-2xl"><FontAwesomeIcon icon={faHeart} /></button>
                </div>
              </div>

              <div className="glass p-6 rounded-xl shadow hover:scale-105 transform transition duration-300">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/7/76/Dua_Lipa_-_Levitating.png"
                  alt="Levitating"
                  className="w-full h-50 object-cover rounded-md mb-4"
                />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">
                    Levitating – Dua Lipa
                  </span>
                  <button className="text-red-400 hover:text-red-600 text-2xl"><FontAwesomeIcon icon={faHeart} /></button>
                </div>
              </div>

              <div className="glass p-6 rounded-xl shadow hover:scale-105 transform transition duration-300">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/7/76/Dua_Lipa_-_Levitating.png"
                  alt="Levitating"
                  className="w-full h-50 object-cover rounded-md mb-4"
                />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">
                    Levitating – Dua Lipa
                  </span>
                  <button className="text-red-400 hover:text-red-600 text-2xl"><FontAwesomeIcon icon={faHeart} /></button>
                </div>
              </div>
            </div>
          </div>
        )}



        {historyStatus && (
          <div className="glass p-10 mt-10 mx-10 rounded-xl shadow">
            <h1 className="text-center text-3xl font-medium text-white mb-6">
              Listening History 🎧
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-xl shadow flex flex-col items-center text-white hover:scale-105 transition-transform">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/0/04/Rema_-_Calm_Down.png"
                  alt="Calm Down"
                  className="w-32 h-32 rounded-lg mb-4"
                />
                <span className="font-semibold">Calm Down – Rema</span>
                <span className="text-sm text-gray-300 mt-2">Yesterday</span>
              </div>

              <div className="glass p-6 rounded-xl shadow flex flex-col items-center text-white hover:scale-105 transition-transform">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/2/29/Lil_Nas_X_and_Jack_Harlow_-_Industry_Baby.png"
                  alt="Industry Baby"
                  className="w-32 h-32 rounded-lg mb-4"
                />
                <span className="font-semibold">Industry Baby – Lil Nas X</span>
                <span className="text-sm text-gray-300 mt-2">2 days ago</span>
              </div>

              <div className="glass p-6 rounded-xl shadow flex flex-col items-center text-white hover:scale-105 transition-transform">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/4/45/Ed_Sheeran_Perfect_Single_cover.jpg"
                  alt="Perfect"
                  className="w-32 h-32 rounded-lg mb-4"
                />
                <span className="font-semibold">Perfect – Ed Sheeran</span>
                <span className="text-sm text-gray-300 mt-2">3 days ago</span>
              </div>
            </div>
          </div>
        )}

      </div>
      <Footer />
    </>
  );
};

export default NirvaProfile;
