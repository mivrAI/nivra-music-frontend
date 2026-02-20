import React from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import ab1 from '../../assets/ab-1.jpg'
import ab2 from '../../assets/ab-2.jpg'

const About = () => {
  return (
    <>
      <Header />
      <div className="mt-25 text-white px-6 md:px-20 py-16">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            About <span className="text-teal-400">Nirva Music</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            At Nirva, we believe music is more than just sound—it’s an
            experience. Our mission is to connect people, moods, and cultures
            through the universal language of music.
          </p>
        </section>

        {/* Mission Section */}
        <section className="glass p-5 grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="glass p-4">
            <h2 className="text-3xl font-bold mb-4 text-teal-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              We strive to deliver the best music experience by blending
              cutting-edge AI with human creativity. From personalized playlists
              to live events, Nirva brings you closer to the heartbeat of music.
            </p>
          </div>
          <img
            src={ab1}
            alt="Mission"
            className="rounded-2xl shadow-lg"
          />
        </section>

        {/* Story Section */}
        <section className="glass p-5 grid md:grid-cols-2 gap-12 items-center mb-20">
          <img
            src={ab2}
            alt="Story"
            className="rounded-2xl shadow-lg order-last md:order-first"
          />
          <div className="glass p-4">
            <h2 className="text-3xl font-bold mb-4 text-teal-400">Our Story</h2>
            <p className="text-gray-300 leading-relaxed">
              Founded in 2025, Nirva Music started as a passion project and has
              now become a platform that celebrates diversity in music. From
              indie creators to global superstars, we amplify every voice that
              deserves to be heard.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-teal-400">
            What We Offer
          </h2>
          <div className="glass p-5 grid md:grid-cols-4 gap-8 text-center">
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-semibold text-xl mb-3">🎵 High-Quality Streaming</h3>
              <p className="text-gray-300 text-sm">
                Crystal-clear sound designed for every ear.
              </p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-semibold text-xl mb-3">🎧 Personalized Playlists</h3>
              <p className="text-gray-300 text-sm">
                AI-curated playlists to match your every mood.
              </p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-semibold text-xl mb-3">🤝 Artist Collaborations</h3>
              <p className="text-gray-300 text-sm">
                Bringing creators and listeners together.
              </p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-semibold text-xl mb-3">🎤 Live Events</h3>
              <p className="text-gray-300 text-sm">
                Concerts and exclusive performances worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="glass p-10 text-center">
          <h2 className="text-3xl font-bold mb-4 text-teal-400">Get in Touch</h2>
          <p className="text-gray-300 mb-6">
            Have questions or feedback? We’d love to hear from you!
          </p>
          <a
            href="mailto:contact@nirvamusic.com"
            className="px-6 py-3 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition"
          >
            contact@nirvamusic.com
          </a>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default About;
