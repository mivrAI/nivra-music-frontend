import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'
import Footer from './components/Footer'
import Header from './users/components/Header'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import Pagenotfound from './pages/Pagenotfound'
import Loader from './components/Loader'
import { useEffect, useState } from 'react'
import About from './users/pages/About'
import Contact from './users/pages/Contact'
import Features from './users/pages/Features'
import Playlist from './users/pages/Playlist'
import Moods from './users/pages/Moods'
import Profile from './users/pages/Profile'
import EditProfile from './users/components/EditProfile'
import AdminHome from './admin/pages/AdminHome'
import AdminUsers from './admin/pages/AdminUsers'
import AdminSongs from './admin/pages/AdminSongs'
import AdminPlaylists from './admin/pages/AdminPlaylists'
import AdminReports from './admin/pages/AdminReports'
import CreatePlaylist from './users/components/CreatePlaylist'
import MoodPlaylist from './users/pages/MoodPlaylist'
import Gamification from './users/pages/Gamification'
import ListeningParty from './users/pages/ListeningParty'
import MusicHub from './users/pages/MusicHub'
import FloatingMiniPlayer from './components/FloatingMiniPlayer'

function App() {
  const location = useLocation()

  const [isLoading,setIsLoading] = useState(true);
  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(false);
    },5000)
  },[])

  return (
    <>
      <AnimatePresence mode="wait">
        <FloatingMiniPlayer />
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={isLoading ? <PageWrapper><Loader/></PageWrapper> : <PageWrapper><Home /></PageWrapper>}
          />
          <Route
            path="/login"
            element={<PageWrapper><Auth /></PageWrapper>}
          />
          <Route
            path="/about"
            element={<PageWrapper><About /></PageWrapper>}
          />
          <Route
            path="/contact"
            element={<PageWrapper><Contact /></PageWrapper>}
          />
          <Route
            path="/features"
            element={<PageWrapper><Features /></PageWrapper>}
          />
          <Route
            path="/moods"
            element={<PageWrapper><Moods /></PageWrapper>}
          />
          <Route
            path="/moodplaylist"
            element={<PageWrapper><MoodPlaylist /></PageWrapper>}
          />
          <Route
            path="/playlist"
            element={<PageWrapper><Playlist /></PageWrapper>}
          />
          <Route
            path="/musichub"
            element={<PageWrapper><MusicHub /></PageWrapper>}
          />
          <Route
            path="/createPlaylist"
            element={<PageWrapper><CreatePlaylist /></PageWrapper>}
          />
          <Route
            path="/profile"
            element={<PageWrapper><Profile /></PageWrapper>}
          />
          <Route
            path="/editprofile"
            element={<PageWrapper><EditProfile /></PageWrapper>}
          />
          <Route
            path="/game"
            element={<PageWrapper><Gamification /></PageWrapper>}
          />
          <Route
            path="/party"
            element={<PageWrapper><ListeningParty /></PageWrapper>}
          />
          <Route
            path="/register"
            element={<PageWrapper><Auth register /></PageWrapper>}
          />
          <Route
            path="/*"
            element={<PageWrapper><Pagenotfound /></PageWrapper>}
          />

          {/* admin */}
          <Route path='/adminhome' element={<AdminHome/>}></Route>
          <Route path="/adminUsers" element={<AdminUsers />} />
          <Route path="/adminSongs" element={<AdminSongs />} />
          <Route path="/adminPlaylists" element={<AdminPlaylists />} />
          <Route path="/adminReports" element={<AdminReports />} />
          
        </Routes>
      </AnimatePresence>
    </>
  )
}

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -40 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
    className="min-h-screen"
  >
    {children}
  </motion.div>
)

export default App
