"use client";

import { useState } from "react";

export default function ChatPage() {

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<any[]>([
    {
      role: "ai",
      text: "Oii 💖 Como foi seu dia?",
    },
  ]);

  async function sendMessage() {

    if (!message) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    const newMessages = [...messages, userMessage];

    setMessages(newMessages);

    setMessage("");

    setLoading(true);

    try {

      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: message,
          history: newMessages,
        }),
      });

      const data = await response.json();

      setMessages([
        ...newMessages,
        {
          role: "ai",
          text: data.reply,
        },
      ]);

    } catch (error) {

      setMessages([
        ...newMessages,
        {
          role: "ai",
          text: "Erro 😭",
        },
      ]);

    }

    setLoading(false);
  }

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">

      <div className="border-b border-zinc-800 p-4 flex items-center gap-4">

        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
          className="w-14 h-14 rounded-full object-cover"
        />

        <div>
          <h1 className="font-bold text-xl">
            Luna
          </h1>

          <p className="text-green-500 text-sm">
            Online
          </p>
        </div>

      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.role === "user"
                ? "bg-pink-500 p-4 rounded-3xl w-fit max-w-[70%] ml-auto"
                : "bg-zinc-900 p-4 rounded-3xl w-fit max-w-[70%]"
            }
          >
            {msg.text}
          </div>

        ))}

        {loading && (

          <div className="bg-zinc-900 p-4 rounded-3xl w-fit animate-pulse">
            Luna está digitando...
          </div>

        )}

      </div>

      <div className="p-4 border-t border-zinc-800 flex gap-3">

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}

          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}

          placeholder="Digite sua mensagem..."
          className="flex-1 bg-zinc-900 p-4 rounded-2xl outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-pink-500 px-6 rounded-2xl font-bold"
        >
          Enviar
        </button>

      </div>

    </main>
  );
}
