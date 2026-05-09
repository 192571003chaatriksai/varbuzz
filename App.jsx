
import { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Welcome to VAR Buzz AI Workspace."
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { role: "user", text: input },
      {
        role: "assistant",
        text: "Enterprise analytics generated successfully."
      }
    ]);

    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-10">
      <div className="max-w-4xl w-full">
        <h1 className="text-7xl font-black text-center">
          <span className="text-white">VAR</span>
          <span className="text-orange-500">Buzz</span>
        </h1>

        <p className="text-center text-gray-400 text-xl mt-5">
          Premium Enterprise AI SaaS Platform
        </p>

        <div className="mt-10 bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={
                msg.role === "assistant"
                  ? "bg-white/5 p-5 rounded-2xl"
                  : "bg-orange-500 text-black p-5 rounded-2xl"
              }
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex gap-4 mt-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask VAR Buzz AI..."
            className="flex-1 px-6 py-4 rounded-2xl bg-white/5 border border-white/10"
          />

          <button
            onClick={sendMessage}
            className="bg-orange-500 text-black px-8 py-4 rounded-2xl font-bold"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
