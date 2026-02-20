import React from 'react'
import AdminSideBar from '../components/AdminSideBar'

const AdminReports = () => {
    return (
        <div className="min-h-screen flex">
            <AdminSideBar />
            <div className="p-6 text-white flex-grow">
                <h1 className="text-3xl font-bold mb-6">User Reports</h1>

                <div className="glass rounded-xl p-6 w-full">
                    <ul className="space-y-4 w-full">
                        <li className="glass p-4 rounded flex justify-between items-center w-full">
                            <span className="truncate">
                                🚩 User <b>@john_doe</b> reported inappropriate content in 
                                <span className="text-yellow-300"> "Party Mix Playlist"</span>
                            </span>
                            <button className="bg-red-600 px-3 py-1 rounded text-sm flex-shrink-0">
                                Resolve
                            </button>
                        </li>

                        <li className="glass p-4 rounded flex justify-between items-center w-full">
                            <span className="truncate">
                                🚩 User <b>@meera_01</b> flagged 
                                <span className="text-yellow-300"> "Explicit Song"</span>
                            </span>
                            <button className="bg-red-600 px-3 py-1 rounded text-sm flex-shrink-0">
                                Resolve
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default AdminReports
