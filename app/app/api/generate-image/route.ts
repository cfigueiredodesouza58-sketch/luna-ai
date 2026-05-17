export async function POST(req: Request) {
  try {
    const body = await req.json();

    const prompt = `
Crie um personagem para um app estilo Character AI.

Ideia do usuário:
${body.idea}

Responda APENAS em JSON válido, nesse formato:
{
  "name": "nome curto",
  "description": "descrição curta",
  "personality": "personalidade detalhada",
  "tag": "uma tag curta com emoji",
  "imagePrompt": "prompt em inglês para gerar avatar anime/cyberpunk, altamente detalhado"
}
`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3.2",
        prompt,
        stream: false,
      }),
    });

    const data = await response.json();
    const text = data.response;

    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const jsonText = text.slice(jsonStart, jsonEnd + 1);

    const character = JSON.parse(jsonText);

    return Response.json(character);
  } catch (error) {
    return Response.json({
      error: "Erro ao gerar personagem",
    });
  }
}
