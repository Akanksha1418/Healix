import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socketURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export default function SupportChat() {
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const s = io(socketURL, { transports: ["websocket"], withCredentials: true });
    socketRef.current = s;

    s.on("connect", () => setConnected(true));
    s.on("disconnect", () => setConnected(false));
    s.on("support:message", (payload) => {
      setMessages((m) => [...m, payload]);
      setTimeout(() => listRef.current?.scrollTo({ top: 999999, behavior: "smooth" }), 0);
    });

    return () => s.disconnect();
  }, []);

  const send = () => {
    if (!text.trim()) return;
    const msg = { text: text.trim(), ts: Date.now() };
    socketRef.current?.emit("support:message", msg);
    setText("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 w-80 overflow-hidden rounded-xl border border-green-100 bg-white shadow-xl">
      <div className="flex items-center justify-between bg-green-600 px-3 py-2 text-white">
        <div className="font-semibold">Community Support Chat</div>
        <div className={`text-xs ${connected ? "text-white" : "text-white/70"}`}>
          {connected ? "online" : "offline"}
        </div>
      </div>

      <div ref={listRef} className="h-64 space-y-2 overflow-y-auto p-3">
        {messages.length === 0 ? (
          <div className="text-sm text-gray-500">Say hello 👋 — everyone sees messages here.</div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className="rounded-md bg-gray-50 p-2 text-[15px] text-gray-800">
              {m.text}
              <div className="text-[11px] text-gray-400">{new Date(m.ts).toLocaleTimeString()}</div>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2 border-t border-gray-100 p-2">
        <input
          className="flex-1 rounded-md border border-gray-300 px-2 py-2 text-sm"
          placeholder="Type a message…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="rounded-md bg-green-600 px-3 text-sm text-white hover:bg-green-700" onClick={send}>
          Send
        </button>
      </div>
    </div>
  );
}
