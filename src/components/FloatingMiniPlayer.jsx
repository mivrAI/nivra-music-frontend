import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faPause,
  faForward,
  faBackward,
  faExpand,
  faCompress,
} from "@fortawesome/free-solid-svg-icons";

const FloatingMiniPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [pos, setPos] = useState({ x: 200, y: 200 });
  const [dragging, setDragging] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Track dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (dragging && !isExpanded) {
        setPos({ x: e.clientX, y: e.clientY });
      }
    };
    const handleMouseUp = () => setDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, isExpanded]);

  // Auto minimize after inactivity
  useEffect(() => {
    if (isExpanded) return;
    const timer = setTimeout(() => setIsMinimized(true), 5000);
    return () => clearTimeout(timer);
  }, [isPlaying, pos, isExpanded]);

  return (
    <>
      {/* Fullscreen Player */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-[2000] flex flex-col items-center justify-center text-white p-8">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png"
            alt="cover"
            className="w-64 h-64 md:w-96 md:h-96 rounded-2xl shadow-xl mb-6"
          />
          <h2 className="text-3xl font-bold">Blinding Lights</h2>
          <p className="text-lg text-gray-300 mb-8">The Weeknd</p>

          <div className="flex space-x-6 text-3xl items-center">
            <FontAwesomeIcon
              icon={faBackward}
              className="cursor-pointer hover:text-teal-400"
            />
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-teal-500 p-6 rounded-full hover:bg-teal-600 transition"
            >
              <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
            </button>
            <FontAwesomeIcon
              icon={faForward}
              className="cursor-pointer hover:text-teal-400"
            />
          </div>

          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-6 right-6 bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600"
          >
            <FontAwesomeIcon icon={faCompress} /> Close
          </button>
        </div>
      )}

      {/* Floating Mini Player */}
      {!isExpanded && (
        <div
          onMouseDown={() => setDragging(true)}
          onMouseEnter={() => setIsMinimized(false)}
          style={{
            position: "fixed",
            left: pos.x,
            top: pos.y,
            transform: "translate(-50%, -50%)",
            cursor: "grab",
            zIndex: 1500,
            transition: "all 0.3s ease",
          }}
          className={`glass rounded-full shadow-lg flex items-center space-x-3 p-2 ${
            isMinimized ? "w-14 h-14 justify-center" : "w-[280px]"
          }`}
        >
          {/* Minimized circle */}
          {isMinimized ? (
            <button
              onClick={() => setIsMinimized(false)}
              className="text-white"
            >
              ▶
            </button>
          ) : (
            <>
              {/* Song Info */}
              <img
                src="https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png"
                alt="cover"
                className="w-12 h-12 rounded-lg"
              />
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-white">
                  Blinding Lights
                </p>
                <p className="text-xs text-gray-300">The Weeknd</p>
              </div>

              {/* Controls */}
              <div className="flex space-x-2 text-white">
                <FontAwesomeIcon
                  icon={faBackward}
                  className="cursor-pointer hover:text-teal-400"
                />
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-teal-500 p-2 rounded-full hover:bg-teal-600"
                >
                  <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
                </button>
                <FontAwesomeIcon
                  icon={faForward}
                  className="cursor-pointer hover:text-teal-400"
                />
              </div>

              {/* Expand Button */}
              <button
                onClick={() => setIsExpanded(true)}
                className="text-white ml-2 hover:text-teal-400"
              >
                <FontAwesomeIcon icon={faExpand} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default FloatingMiniPlayer;
