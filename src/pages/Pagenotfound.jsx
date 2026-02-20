// src/pages/Pagenotfound.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Pagenotfound() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#134E5E] to-[#0B3037] text-white text-center px-6">
      
      {/* 404 Text */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-[120px] md:text-[200px] font-bold tracking-widest text-teal-400 drop-shadow-lg"
      >
        404
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl md:text-2xl italic mb-8"
      >
        Oops! The page you’re looking for doesn’t exist.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="flex gap-6"
      >
        <Link
          to="/"
          className="px-6 py-3 bg-teal-500 rounded-full hover:bg-teal-600 transition"
        >
          Back to Home
        </Link>
        <Link
          to="/contact"
          className="px-6 py-3 border border-teal-500 rounded-full hover:bg-teal-500 hover:text-white transition"
        >
          Contact Us
        </Link>
      </motion.div>
    </section>
  );
}
