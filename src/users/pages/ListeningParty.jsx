import React, { useState } from "react";

const ListeningParty = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text) return;
    setMessages([...messages, { user: "You", msg: text }]);
    setText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#134E5E] to-[#0B3037] flex flex-col p-10">
      <h1 className="text-4xl text-white font-bold mb-6">🎉 Listening Party</h1>

      {/* Now Playing */}
      <div className="glass p-6 rounded-xl text-white text-center mb-6">
        <h2 className="text-xl font-bold">Now Playing: "Blinding Lights" – The Weeknd</h2>
        <p className="text-gray-300 mt-2">Joined: 12 friends</p>
      </div>

      {/* Chat Section */}
      <div className="glass flex-1 p-6 rounded-xl flex flex-col text-white">
        <div className="flex-1 overflow-y-auto mb-4 space-y-2">
          {messages.map((m, i) => (
            <div key={i} className="p-2 bg-gray-800 rounded-lg w-fit">
              <strong>{m.user}:</strong> {m.msg}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 p-2 rounded-lg bg-gray-800 text-white outline-none"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListeningParty;
