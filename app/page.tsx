"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const defaultCharacters = [
  {
    id: "luna",
    name: "Luna",
    description: "Garota gamer divertida e carinhosa",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    color: "from-pink-500 to-rose-500",
    tag: "🎮 Gamer",
  },
  {
    id: "akira",
    name: "Akira",
    description: "Samurai misterioso e protetor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    color: "from-blue-500 to-cyan-500",
    tag: "🎭 Misterioso",
  },
  {
    id: "mia",
    name: "Mia",
    description: "Influencer virtual charmosa e estilosa",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
    color: "from-purple-500 to-fuchsia-500",
    tag: "👑 Influencer",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [characters, setCharacters] = useState<any[]>(defaultCharacters);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (data.user?.email) {
        setUserEmail(data.user.email);
      }
    }

    async function loadCharacters() {
      const { data, error } = await supabase
        .from("characters")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setCharacters([...defaultCharacters, ...data]);
      }
    }

    loadUser();
    loadCharacters();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    setUserEmail(null);
  }

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-black text-white px-10 py-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_top_right,#8b5cf633,transparent_35%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-6xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Luna AI
            </h1>

            <p className="text-gray-400 text-xl mt-2">
              Converse com personagens de IA únicos
            </p>
          </div>

          <div className="flex gap-4 items-center">
            {userEmail ? (
              <>
                <div className="bg-zinc-900 border border-zinc-700 px-5 py-3 rounded-2xl text-sm text-gray-300">
                  {userEmail}
                </div>

                <button
                  onClick={logout}
                  className="bg-red-500/10 border border-red-500/30 text-red-300 px-6 py-3 rounded-2xl font-bold hover:bg-red-500/20 transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link href="/login">
                <button className="bg-zinc-900 border border-zinc-700 px-6 py-3 rounded-2xl font-bold hover:bg-zinc-800 transition">
                  Login
                </button>
              </Link>
            )}

            <Link href="/criar">
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-2xl font-bold hover:scale-105 transition">
                + Criar personagem
              </button>
            </Link>

            <button className="border border-purple-500/60 bg-purple-500/10 text-purple-300 px-6 py-3 rounded-2xl font-bold">
              ⭐ Premium
            </button>
          </div>
        </header>

        <div className="mb-8">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Buscar personagem..."
            className="w-full bg-zinc-900/80 border border-zinc-700 p-5 rounded-2xl outline-none text-white text-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredCharacters.map((character, index) => (
            <div
              key={`${character.id}-${index}`}
              className="bg-zinc-950/80 border border-zinc-800 rounded-[32px] p-7 text-center shadow-2xl hover:scale-[1.03] transition"
            >
              <div className="flex justify-end mb-2">
                <span className="bg-green-500/15 border border-green-500/30 text-green-400 px-4 py-2 rounded-full text-sm font-bold">
                  ● Online
                </span>
              </div>

              <img
                src={character.image}
                className="w-52 h-52 rounded-full object-cover mx-auto border border-white/20 shadow-2xl"
              />

              <div className="mt-5">
                <span className="inline-block bg-white/10 border border-white/10 px-5 py-2 rounded-full text-sm font-bold">
                  {character.tag || "✨ Criado"}
                </span>
              </div>

              <h2 className="text-4xl font-black mt-4">
                {character.name}
              </h2>

              <p className="text-gray-400 mt-2 mb-7">
                {character.description}
              </p>

              <Link href={`/personagem/${character.id}`}>
                <button
                  className={`w-full py-4 rounded-2xl font-bold text-lg bg-gradient-to-r ${
                    character.color || "from-pink-500 to-purple-500"
                  } hover:opacity-90 transition`}
                >
                  Ver perfil →
                </button>
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 mt-10">
          💜 Feito com amor por você
        </p>
      </div>
    </main>
  );
}
