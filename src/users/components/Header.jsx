import { useState, useEffect } from "react";
import {
  faFacebook,
  faInstagram,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router-dom";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLoginStatus();

    window.addEventListener("storage", checkLoginStatus);

    return () => window.removeEventListener("storage", checkLoginStatus);
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="glass fixed top-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-7xl px-6 py-7 rounded-2xl text-white  shadow-lg z-50">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold tracking-wide">NIVRA</div>

        {/* Desktop Menu */}
        <ul
          className="hidden md:flex justify-center items-center gap-6 text-sm"
          style={{ fontWeight: "700" }}
        >
          <li>
            <Link to="/" className="hover:text-teal-400 transition">
              HOME
            </Link>
          </li>
          <span className="opacity-40">/</span>
          <li>
            <Link to="/about" className="hover:text-teal-400 transition">
              ABOUT
            </Link>
          </li>
          <span className="opacity-40">/</span>
          <li>
            <Link to="/features" className="hover:text-teal-400 transition">
              FEATURES
            </Link>
          </li>
          <span className="opacity-40">/</span>
          <li>
            <Link to="/playlist" className="hover:text-teal-400 transition">
              PLAYLIST
            </Link>
          </li>
          <span className="opacity-40">/</span>
          <li>
            <Link to="/contact" className="hover:text-teal-400 transition">
              CONTACT
            </Link>
          </li>
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-5">
          <input
            type="search"
            placeholder="Search..."
            className="w-[200px] px-4 py-2 rounded-full bg-gray-800/70 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
          />

          {/* Conditional Rendering */}
          <div className="flex items-center gap-3">
            {!isLoggedIn ? (
              <Link
                to="/register"
                className="px-4 py-2 rounded-full border border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white transition text-sm"
              >
                SignUp
              </Link>
            ) : (
              <>
                <Link
                  to="/profile"
                  className="px-4 py-2 rounded-full border border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white transition text-sm"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 text-lg">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 transition"
            >
              <FontAwesomeIcon icon={faYoutube} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-sm">
          <input
            type="search"
            placeholder="Search..."
            className="w-full px-4 py-2 rounded-full bg-gray-800/70 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
          <Link to="/" className="hover:text-teal-400 transition">
            HOME
          </Link>
          <Link to="/about" className="hover:text-teal-400 transition">
            ABOUT
          </Link>
          <Link to="/features" className="hover:text-teal-400 transition">
            FEATURES
          </Link>
          <Link to="/playlist" className="hover:text-teal-400 transition">
            PLAYLIST
          </Link>
          <Link to="/contact" className="hover:text-teal-400 transition">
            CONTACT
          </Link>

          {!isLoggedIn ? (
            <Link
              to="/register"
              className="px-4 py-2 rounded-full border border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white transition text-center"
            >
              SignUp
            </Link>
          ) : (
            <>
              <Link
                to="/profile"
                className="px-4 py-2 rounded-full border border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white transition text-center"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-full border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition text-center"
              >
                Logout
              </button>
            </>
          )}

          <div className="flex justify-center gap-5 text-lg mt-2">
            <FontAwesomeIcon
              icon={faInstagram}
              className="hover:text-teal-400 cursor-pointer"
            />
            <FontAwesomeIcon
              icon={faXTwitter}
              className="hover:text-teal-400 cursor-pointer"
            />
            <FontAwesomeIcon
              icon={faFacebook}
              className="hover:text-teal-400 cursor-pointer"
            />
            <FontAwesomeIcon
              icon={faYoutube}
              className="hover:text-teal-400 cursor-pointer"
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
