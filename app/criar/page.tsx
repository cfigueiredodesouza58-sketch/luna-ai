"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function CreateCharacterPage() {
  const [user, setUser] = useState<any>(null);

  const [idea, setIdea] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [personality, setPersonality] = useState("");
  const [tag, setTag] = useState("");
  const [imagePrompt, setImagePrompt] = useState("");

  const [loadingAI, setLoadingAI] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (data.user) {
        setUser(data.user);
      }
    }

    loadUser();
  }, []);

  async function generateWithAI() {
    if (!idea.trim()) {
      alert("Digite uma ideia.");
      return;
    }

    setLoadingAI(true);

    try {
      const response = await fetch("/api/create-character", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          idea,
        }),
      });

      const data = await response.json();

      setName(data.name || "Personagem");

      setDescription(
        data.description || "Personagem criado com IA"
      );

      setPersonality(
        data.personality ||
          "Divertido, carismático e misterioso."
      );

      setTag(data.tag || "✨ IA");

      setImagePrompt(
        data.imagePrompt ||
          "anime character, detailed portrait"
      );

    } catch (error) {

      setName("Personagem");

      setDescription(
        "Personagem criado com IA"
      );

      setPersonality(
        "Divertido, carismático e misterioso."
      );

      setTag("✨ IA");

      setImagePrompt(
        "anime character, detailed portrait"
      );

    }

    setLoadingAI(false);
  }

  async function saveCharacter() {

    if (!user) {

      alert("Você precisa estar logado.");

      return;
    }

    if (!name || !description || !personality) {

      alert(
        "Preenche nome, descrição e personalidade."
      );

      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("characters")
      .insert({
        name,

        description,

        image:
          image ||
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330",

        personality,

        color: "from-pink-500 to-purple-500",

        tag: tag || "✨ Criado",

        user_email: user.email,
      });

    setSaving(false);

    if (error) {

      alert(
        "Erro Supabase: " + error.message
      );

      console.log(error);

      return;
    }

    alert(
      "Personagem salvo no banco com sucesso!"
    );
  }

  if (!user) {

    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_bottom_right,#8b5cf633,transparent_35%)]" />

        <div className="relative z-10 bg-zinc-950/90 border border-zinc-800 rounded-[40px] p-10 max-w-xl text-center">

          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Faça login
          </h1>

          <p className="text-gray-400 mb-8 text-lg">
            Você precisa estar logado para criar personagens.
          </p>

          <Link href="/login">

            <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-5 rounded-3xl font-black text-xl hover:scale-[1.02] transition">
              Ir para login
            </button>

          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-8 py-8 relative overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_top_right,#8b5cf633,transparent_35%)] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">

        <Link href="/">

          <button className="mb-8 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 transition px-6 py-3 rounded-2xl font-bold">
            ← Voltar
          </button>

        </Link>

        <div className="bg-zinc-950/80 border border-zinc-800 rounded-[40px] p-8 shadow-2xl">

          <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Criar personagem
          </h1>

          <p className="text-gray-400 mb-8">
            Logado como {user.email}
          </p>

          <div className="bg-black/40 border border-zinc-800 rounded-3xl p-6 mb-8">

            <h2 className="text-2xl font-black mb-4">
              ✨ Gerar com IA
            </h2>

            <input
              value={idea}

              onChange={(e) =>
                setIdea(e.target.value)
              }

              placeholder="Ex: garota cyberpunk misteriosa"

              className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none mb-4"
            />

            <button
              onClick={generateWithAI}

              disabled={loadingAI}

              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-4 rounded-2xl font-black hover:scale-[1.02] transition disabled:opacity-60"
            >
              {loadingAI
                ? "Gerando..."
                : "Gerar personagem com IA"}
            </button>

          </div>

          <div className="space-y-5">

            <input
              value={name}

              onChange={(e) =>
                setName(e.target.value)
              }

              placeholder="Nome do personagem"

              className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none"
            />

            <input
              value={description}

              onChange={(e) =>
                setDescription(e.target.value)
              }

              placeholder="Descrição curta"

              className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none"
            />

            <input
              value={tag}

              onChange={(e) =>
                setTag(e.target.value)
              }

              placeholder="Tag com emoji"

              className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none"
            />

            <input
              value={image}

              onChange={(e) =>
                setImage(e.target.value)
              }

              placeholder="URL da imagem"

              className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none"
            />

            <textarea
              value={imagePrompt}

              onChange={(e) =>
                setImagePrompt(e.target.value)
              }

              placeholder="Prompt da imagem IA"

              className="w-full h-32 bg-black/40 border border-purple-500/30 p-5 rounded-2xl outline-none resize-none text-purple-300"
            />

            <textarea
              value={personality}

              onChange={(e) =>
                setPersonality(e.target.value)
              }

              placeholder="Personalidade"

              className="w-full h-40 bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none resize-none"
            />

            <button
              onClick={saveCharacter}

              disabled={saving}

              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-5 rounded-3xl font-black text-xl hover:scale-[1.02] transition disabled:opacity-60"
            >
              {saving
                ? "Salvando..."
                : "Criar personagem"}
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}
