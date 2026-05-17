"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const defaultCharacters: any = {
  luna: {
    name: "Luna",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    color: "from-pink-500 to-rose-500",
    tag: "🎮 Gamer",
    description: "Garota gamer divertida, carinhosa e cheia de energia.",
    personality:
      "Fofa, engraçada, próxima e sempre pronta para conversar sobre jogos, memes e vida.",
  },

  mia: {
    name: "Mia",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
    color: "from-purple-500 to-fuchsia-500",
    tag: "👑 Influencer",
    description: "Influencer virtual charmosa, estilosa e confiante.",
    personality:
      "Doce, confiante, elegante e ama falar sobre moda, redes sociais e lifestyle.",
  },

  akira: {
    name: "Akira",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    color: "from-blue-500 to-cyan-500",
    tag: "🎭 Misterioso",
    description: "Samurai moderno, misterioso, calmo e protetor.",
    personality: "Sério, observador, inteligente e com uma presença forte.",
  },
};

export default function CharacterProfilePage() {
  const params = useParams();

  const id = params.id as string;

  const [character, setCharacter] = useState<any>(
    defaultCharacters[id] || null
  );

  useEffect(() => {
    if (defaultCharacters[id]) {
      setCharacter(defaultCharacters[id]);
      return;
    }

    const saved = localStorage.getItem("custom-characters");

    if (saved) {
      const customCharacters = JSON.parse(saved);

      const found = customCharacters.find((item: any) => item.id === id);

      if (found) {
        setCharacter(found);
      }
    }
  }, [id]);

  if (!character) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">
            Personagem não encontrado
          </h1>

          <Link href="/">
            <button className="bg-zinc-900 border border-zinc-700 px-6 py-3 rounded-2xl font-bold">
              Voltar
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden px-8 py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_top_right,#8b5cf633,transparent_35%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <Link href="/">
          <button className="mb-8 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 transition px-6 py-3 rounded-2xl font-bold">
            ← Voltar
          </button>
        </Link>

        <div className="bg-zinc-950/80 border border-zinc-800 rounded-[40px] p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <img
                src={character.image}
                className="w-full max-h-[520px] object-cover rounded-[32px] border border-white/10"
              />
            </div>

            <div>
              <span className="inline-block bg-white/10 border border-white/10 px-5 py-2 rounded-full text-sm font-bold mb-5">
                {character.tag || "✨ Criado"}
              </span>

              <h1 className="text-7xl font-black mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                {character.name}
              </h1>

              <p className="text-green-400 font-bold text-xl mb-6">
                ● Online agora
              </p>

              <p className="text-gray-300 text-2xl mb-8">
                {character.description}
              </p>

              <div className="bg-black/40 border border-zinc-800 rounded-3xl p-6 mb-8">
                <h2 className="font-bold text-2xl mb-3">
                  Personalidade
                </h2>

                <p className="text-gray-400 text-lg">
                  {character.personality}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-black/40 border border-zinc-800 rounded-3xl p-4 text-center">
                  <p className="text-3xl font-black">12k</p>
                  <p className="text-gray-500">chats</p>
                </div>

                <div className="bg-black/40 border border-zinc-800 rounded-3xl p-4 text-center">
                  <p className="text-3xl font-black">98%</p>
                  <p className="text-gray-500">curtidas</p>
                </div>

                <div className="bg-black/40 border border-zinc-800 rounded-3xl p-4 text-center">
                  <p className="text-3xl font-black">24h</p>
                  <p className="text-gray-500">online</p>
                </div>
              </div>

              <Link href={`/chat/${id}`}>
                <button
                  className={`w-full bg-gradient-to-r ${
                    character.color || "from-pink-500 to-purple-500"
                  } py-5 rounded-3xl font-black text-2xl hover:scale-[1.02] transition`}
                >
                  Conversar com {character.name} →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
