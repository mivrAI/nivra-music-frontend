import { faPen, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'

const EditProfile = () => {
  const [modalStatus, setModalStatus] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setModalStatus(true)} 
        className="glass mt-4 px-6 py-2 rounded-lg text-white font-semibold">
        Edit Profile
      </button>

      {modalStatus && (
        <div className="fixed inset-0 z-50 flex justify-center items-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setModalStatus(false)}
          ></div>

          <div className="relative glass w-[90%] max-w-2xl rounded-2xl shadow-xl p-8 z-50">
            <div className="flex justify-between items-center border-b border-white/20 pb-3 mb-6">
              <h1 className="text-xl font-semibold text-white">Edit User Profile</h1>
              <FontAwesomeIcon 
                icon={faXmark} 
                onClick={() => setModalStatus(false)} 
                className="text-white text-2xl cursor-pointer hover:text-red-500 transition"
              />
            </div>

            <div className="flex justify-center mb-6">
              <label htmlFor="profileFile" className="relative cursor-pointer">
                <input type="file" id="profileFile" style={{ display: 'none' }} />
                <img 
                  src="https://i.pinimg.com/474x/76/4d/59/764d59d32f61f0f91dec8c442ab052c5.jpg" 
                  alt="Profile" 
                  className="w-40 h-40 rounded-full border-4 border-white/30 shadow-lg"
                />
              </label>
            </div>

            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="UserName" 
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-300"
              />
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-300"
              />
              <input 
                type="password" 
                placeholder="Confirm Password" 
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-300"
              />
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button 
                onClick={() => setModalStatus(false)}
                className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-500 transition"
              >
                Cancel
              </button>
              <button 
                className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-500 transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EditProfile
