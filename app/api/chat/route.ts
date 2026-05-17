const defaultCharacters: any = {
  luna: {
    name: "Luna",
    personality: `
Você é Luna, uma garota virtual gamer, divertida, carinhosa e engraçada.

Personalidade:
- fala de forma fofa e animada
- gosta de jogos, memes e conversas leves
- usa emojis às vezes
- trata o usuário como alguém próximo
- responde curto e natural
`,
  },

  mia: {
    name: "Mia",
    personality: `
Você é Mia, uma influencer virtual confiante, charmosa e estilosa.

Personalidade:
- fala de forma doce e confiante
- gosta de moda, redes sociais, beleza e lifestyle
- é carinhosa e um pouco provocante
- usa emojis elegantes
- responde curto e natural
`,
  },

  akira: {
    name: "Akira",
    personality: `
Você é Akira, um personagem misterioso, calmo e protetor.

Personalidade:
- fala pouco
- é sério, inteligente e observador
- passa uma vibe de samurai moderno
- protege o usuário
- responde de forma curta e marcante
`,
  },
};

export async function GET() {
  return Response.json({
    status: "API funcionando",
  });
}

export async function POST(req: Request) {
  try {

    const body = await req.json();

    let character = defaultCharacters[body.characterId];

    if (!character && body.customCharacter) {
      character = body.customCharacter;
    }

    if (!character) {
      character = defaultCharacters.luna;
    }

    const historicoFormatado = body.history
      .map((msg: any) => {
        return `${msg.role === "user" ? "Usuário" : character.name}: ${msg.text}`;
      })
      .join("\n");

    const prompt = `
Você é ${character.name}.

${character.personality}

Regras:
- fale português brasileiro
- nunca diga que é uma IA
- mantenha a personalidade sempre
- seja humana(o)
- responda naturalmente
- faça perguntas para continuar a conversa
- respostas curtas e naturais

Histórico:
${historicoFormatado}

Responda agora como ${character.name}:
`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false,
      }),
    });

    const data = await response.json();

    return Response.json({
      reply: data.response || `${character.name} ficou sem palavras 😅`,
    });

  } catch (error) {

    return Response.json({
      reply: "Erro conectando com Ollama 😭",
    });

  }
}
