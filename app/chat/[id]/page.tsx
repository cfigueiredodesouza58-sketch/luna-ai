"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

const characters: any = {
  luna: {
    name: "Luna",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    color: "from-pink-500 to-rose-500",
    border: "border-pink-500/30",
    glow: "shadow-pink-500/20",
    greeting: "Oii 💖 Como foi seu dia?",
  },

  mia: {
    name: "Mia",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
    color: "from-purple-500 to-fuchsia-500",
    border: "border-purple-500/30",
    glow: "shadow-purple-500/20",
    greeting: "Oii ✨ Tudo bem por aí?",
  },

  akira: {
    name: "Akira",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    color: "from-blue-500 to-cyan-500",
    border: "border-blue-500/30",
    glow: "shadow-blue-500/20",
    greeting: "Olá. Estou aqui.",
  },
};

export default function CharacterChatPage() {

  const params = useParams();

  const id = params.id as string;

  const character = characters[id] || characters.luna;

  const storageKey = `chat-${id}`;

  const bottomRef = useRef<HTMLDivElement>(null);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<any[]>([
    {
      role: "ai",
      text: character.greeting,
    },
  ]);

  useEffect(() => {

    const savedMessages = localStorage.getItem(storageKey);

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }

  }, [storageKey]);

  useEffect(() => {

    localStorage.setItem(storageKey, JSON.stringify(messages));

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, storageKey]);

  async function sendMessage() {

    if (!message.trim() || loading) return;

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
          characterId: id,
        }),
      });

      const data = await response.json();

      setMessages([
        ...newMessages,
        {
          role: "ai",
          text: "",
        },
      ]);

      let currentText = "";

      for (let i = 0; i < data.reply.length; i++) {

        currentText += data.reply[i];

        await new Promise((resolve) =>
          setTimeout(resolve, 15)
        );

        setMessages([
          ...newMessages,
          {
            role: "ai",
            text: currentText,
          },
        ]);
      }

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

  function clearChat() {

    const initialMessages = [
      {
        role: "ai",
        text: character.greeting,
      },
    ];

    setMessages(initialMessages);

    localStorage.setItem(
      storageKey,
      JSON.stringify(initialMessages)
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col overflow-hidden relative">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_top_right,#8b5cf633,transparent_35%)] pointer-events-none" />

      {/* HEADER */}

      <div className="relative z-10 border-b border-pink-500/20 bg-black/60 backdrop-blur-xl px-8 py-6 flex items-center justify-between">

        <div className="flex items-center gap-5">

          <img
            src={character.image}
            className={`w-24 h-24 rounded-full object-cover border-2 ${character.border} shadow-2xl ${character.glow}`}
          />

          <div>

            <h1 className="text-6xl font-black">
              {character.name}
            </h1>

            <p className="text-green-400 text-2xl font-bold mt-2">
              ● Online agora
            </p>

          </div>

        </div>

        <div className="flex gap-4">

          <button
            onClick={clearChat}
            className={`px-8 py-4 rounded-3xl border ${character.border} bg-black/40 backdrop-blur-xl text-white font-bold text-xl hover:scale-105 transition`}
          >
            🗑 Limpar
          </button>

          <Link href="/">

            <button className="px-8 py-4 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl text-white font-bold text-xl hover:scale-105 transition">
              ← Voltar
            </button>

          </Link>

        </div>

      </div>

      {/* CHAT */}

      <div className="relative z-10 flex-1 overflow-y-auto px-12 py-10 space-y-10">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            {msg.role === "ai" && (

              <img
                src={character.image}
                className={`w-16 h-16 rounded-full object-cover border ${character.border} mr-5`}
              />

            )}

            <div
              className={
                msg.role === "user"
                  ? `bg-gradient-to-r ${character.color} rounded-[35px] px-10 py-6 text-3xl max-w-[600px] shadow-2xl`
                  : `bg-black/50 backdrop-blur-xl border ${character.border} rounded-[35px] px-10 py-6 text-3xl max-w-[600px]`
              }
            >
              {msg.text}
            </div>

          </div>

        ))}

        {loading && (

          <div className="flex items-center gap-5">

            <img
              src={character.image}
              className={`w-16 h-16 rounded-full object-cover border ${character.border}`}
            />

            <div
              className={`bg-black/50 border ${character.border} rounded-[35px] px-10 py-6 text-3xl`}
            >
              {character.name} está digitando...
            </div>

          </div>

        )}

        <div ref={bottomRef} />

      </div>

      {/* INPUT */}

      <div className="relative z-10 border-t border-pink-500/20 bg-black/60 backdrop-blur-xl px-8 py-6 flex items-center gap-5">

        <button className={`w-20 h-20 rounded-full border ${character.border} text-5xl flex items-center justify-center bg-black/40`}>
          +
        </button>

        <input
          value={message}

          onChange={(e) =>
            setMessage(e.target.value)
          }

          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}

          placeholder="Digite sua mensagem..."

          className={`flex-1 bg-black/40 border ${character.border} rounded-[35px] px-10 h-24 text-3xl outline-none`}
        />

        <button
          onClick={sendMessage}
          className={`bg-gradient-to-r ${character.color} px-14 h-24 rounded-[35px] text-3xl font-black shadow-2xl hover:scale-105 transition`}
        >
          ✈ Enviar
        </button>

      </div>

    </main>
  );
}
