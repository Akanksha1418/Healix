import React, { useState, useRef, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import { motion } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "ai", text: "👩‍⚕️ Hello! I’m your AI Doctor. Ask me anything about recovery, cravings, sleep, or mood." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scroller = useRef(null);

  const send = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setMessages(prev => [...prev, { from: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await axiosClient.post("/api/ai/chat", { message: text });
      setMessages(prev => [...prev, { from: "ai", text: res.data.reply || "I’m here for you. 💚" }]);
    } catch (err) {
      setMessages(prev => [...prev, { from: "ai", text: "⚠️ I couldn’t reach the AI service. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  return (
    <motion.div
      className={`fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 ${open ? "h-96" : "h-14"}`}
      animate={{ height: open ? "24rem" : "3.5rem" }}
    >
      <div
        className="bg-green-600 text-white flex justify-between items-center px-4 py-3 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-semibold flex items-center gap-2">
          <MessageCircle size={18} /> AI Doctor Chat
        </h3>
        <span>{open ? "−" : "+"}</span>
      </div>

      {open && (
        <div className="flex flex-col h-[85%]">
          <div ref={scroller} className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-xl max-w-[80%] text-sm ${
                  m.from === "ai" ? "bg-green-100 text-gray-800 self-start" : "bg-green-500 text-white self-end"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-xs text-gray-400 italic">AI Doctor is typing…</p>}
          </div>
          <form onSubmit={send} className="flex border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              className="flex-1 p-2 text-sm outline-none"
            />
            <button className="bg-green-500 text-white px-3 flex items-center justify-center">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </motion.div>
  );
}
