"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (!email) {
      alert("Digite um email.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: "http://localhost:3000",
      },
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Link de login enviado pro email 😎");
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ec489933,transparent_35%),radial-gradient(circle_at_bottom_right,#8b5cf633,transparent_35%)]" />

      <div className="relative z-10 w-full max-w-md bg-zinc-950/90 border border-zinc-800 rounded-[40px] p-8 shadow-2xl">
        <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Login
        </h1>

        <p className="text-gray-400 mb-8">
          Entre na sua conta da Luna AI.
        </p>

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-black/40 border border-zinc-700 p-5 rounded-2xl outline-none mb-5"
        />

        <button
          onClick={login}
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-5 rounded-3xl font-black text-lg hover:scale-[1.02] transition disabled:opacity-60"
        >
          {loading ? "Enviando..." : "Entrar com email"}
        </button>
      </div>
    </main>
  );
}
