import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUsers,
  faMusic,
  faList,
  faFlag,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const AdminSideBar = () => {
  return (
    <div>
      <aside className="min-h-screen w-64 bg-black/40 backdrop-blur-lg rounded shadow text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-10 text-center">Admin Panel</h2>
        <nav className="space-y-6 flex flex-col gap-3">
          <Link to={"/adminHome"}>
            <a href="" className="flex items-center gap-3 hover:text-yellow-400">
              <FontAwesomeIcon icon={faHome} />
              <span>Dashboard</span>
            </a>
          </Link>
          <Link to={"/adminUsers"}>
              <a href="" className="flex items-center gap-3 hover:text-yellow-400">
                <FontAwesomeIcon icon={faUsers} />
                <span>Users</span>
              </a>
          </Link>
          <Link to={"/adminSongs"}>
              <a href="" className="flex items-center gap-3 hover:text-yellow-400">
                <FontAwesomeIcon icon={faMusic} />
                <span>Songs</span>
              </a>
          </Link>
          <Link to={"/adminPlaylists"}>
              <a href="" className="flex items-center gap-3 hover:text-yellow-400">
                <FontAwesomeIcon icon={faList} />
                <span>Playlists</span>
              </a>
          </Link>
          <Link to={"/adminReports"}>
              <a href="" className="flex items-center gap-3 hover:text-yellow-400">
                <FontAwesomeIcon icon={faFlag} />
                <span>Reports</span>
              </a>
          </Link>
        </nav>
        <div className="mt-auto pt-10">
          <button className="w-full bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700">
            Logout
          </button>
        </div>
      </aside>
    </div>
  )
}

export default AdminSideBar