import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FaPhone, FaEnvelope, FaLocationArrow } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      <Header />
      <div className="mt-25 text-white min-h-screen py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Get in <span className="text-teal-400">Touch</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              We’d love to hear from you! Whether you’re an artist, listener, or
              partner, feel free to reach out.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Information */}
            <div className="glass rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-teal-400">
                Contact Information
              </h2>
              <div className="space-y-6 text-gray-200">
                <div className="flex items-center gap-4">
                  <FaPhone className="text-teal-400 text-xl" />
                  <p>+1 234 567 890</p>
                </div>
                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-teal-400 text-xl" />
                  <p>contact@nirvamusic.com</p>
                </div>
                <div className="flex items-center gap-4">
                  <FaLocationArrow className="text-teal-400 text-xl" />
                  <p>123 Music Street, Melody City</p>
                </div>
              </div>

              {/* Optional Map */}
              <div className="mt-8">
                <iframe
                  title="map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353155041!3d-37.81627974275171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f1fdfb%3A0xf17d084d4f0c0b0!2sMusic%20Hall!5e0!3m2!1sen!2sus!4v1670000000000"
                  className="w-full h-48 rounded-lg border-0"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-teal-400">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className="block text-gray-300 mb-2 text-sm"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B3037]/60 border border-gray-600 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-300 mb-2 text-sm"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B3037]/60 border border-gray-600 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-300 mb-2 text-sm"
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B3037]/60 border border-gray-600 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 px-6 rounded-lg font-semibold transition duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
