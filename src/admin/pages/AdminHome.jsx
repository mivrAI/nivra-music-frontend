import React from "react";
import AdminSideBar from "../components/AdminSideBar";


const AdminHome = () => {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#134E5E] to-[#0B3037]">
      <AdminSideBar/>
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            Admin Dashboard
          </h1>
          <p className="text-gray-300 mt-2">
            Manage users, songs, and insights
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="glass p-6 rounded-xl text-center text-white">
            <h2 className="text-2xl font-semibold">1,240</h2>
            <p className="text-gray-300">Users</p>
          </div>
          <div className="glass p-6 rounded-xl text-center text-white">
            <h2 className="text-2xl font-semibold">560</h2>
            <p className="text-gray-300">Songs</p>
          </div>
          <div className="glass p-6 rounded-xl text-center text-white">
            <h2 className="text-2xl font-semibold">35</h2>
            <p className="text-gray-300">Playlists</p>
          </div>
          <div className="glass p-6 rounded-xl text-center text-white">
            <h2 className="text-2xl font-semibold">12</h2>
            <p className="text-gray-300">Reports</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="glass p-6 rounded-xl text-white">
            <h3 className="text-xl font-semibold mb-4">Most Played Songs</h3>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span>Blinding Lights – The Weeknd</span>
                <span className="text-gray-300">120 plays</span>
              </li>
              <li className="flex justify-between">
                <span>Shape of You – Ed Sheeran</span>
                <span className="text-gray-300">95 plays</span>
              </li>
              <li className="flex justify-between">
                <span>Calm Down – Rema</span>
                <span className="text-gray-300">85 plays</span>
              </li>
            </ul>
          </div>

          <div className="glass p-6 rounded-xl text-white">
            <h3 className="text-xl font-semibold mb-4">Recent User Signups</h3>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span>@arjun_k</span>
                <span className="text-gray-300">2 hrs ago</span>
              </li>
              <li className="flex justify-between">
                <span>@meera_01</span>
                <span className="text-gray-300">1 day ago</span>
              </li>
              <li className="flex justify-between">
                <span>@john_doe</span>
                <span className="text-gray-300">3 days ago</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="glass p-6 rounded-xl text-white">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 px-6 py-2 rounded-lg hover:bg-green-700 transition">
              Add Song
            </button>
            <button className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Add Playlist
            </button>
            <button className="bg-yellow-600 px-6 py-2 rounded-lg hover:bg-yellow-700 transition">
              Manage Users
            </button>
            <button className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition">
              View Reports
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminHome;
