import React from 'react'
import AdminSideBar from '../components/AdminSideBar'

const AdminPlaylists = () => {
    return (
        <div className="min-h-screen flex">
            <AdminSideBar />

            <div className="p-6 text-white flex-grow">
                <h1 className="text-3xl font-bold mb-6">Manage Playlists</h1>

                <div className="glass rounded-xl p-6 w-full">
                    <button className="bg-blue-600 px-4 py-2 rounded-lg mb-4">
                        + Create Playlist
                    </button>

                    <ul className="space-y-4 w-full">
                        <li className="glass p-4 rounded flex justify-between items-center w-full">
                            <span className="truncate">Top Hits 2025</span>
                            <div className="flex-shrink-0">
                                <button className="bg-yellow-500 px-3 py-1 rounded mr-2">Edit</button>
                                <button className="bg-red-600 px-3 py-1 rounded">Delete</button>
                            </div>
                        </li>

                        <li className="glass p-4 rounded flex justify-between items-center w-full">
                            <span className="truncate">Workout Vibes</span>
                            <div className="flex-shrink-0">
                                <button className="bg-yellow-500 px-3 py-1 rounded mr-2">Edit</button>
                                <button className="bg-red-600 px-3 py-1 rounded">Delete</button>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default AdminPlaylists
