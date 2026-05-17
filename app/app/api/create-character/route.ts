export async function POST(req: Request) {

  try {

    const body = await req.json();

    const prompt = `
Crie um personagem para um app estilo Character AI.

Ideia:
${body.idea}

RESPONDA SOMENTE JSON.

Formato obrigatório:
{
  "name": "",
  "description": "",
  "personality": "",
  "tag": "",
  "imagePrompt": ""
}
`;

    const response = await fetch(
      "http://localhost:11434/api/generate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model: "llama3.2",
          prompt,
          stream: false,
        }),
      }
    );

    const data = await response.json();

    const text = data.response;

    console.log(text);

    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {

      return Response.json({
        name: "Luna",
        description: "Garota misteriosa",
        personality: "Fofa e divertida",
        tag: "✨ IA",
        imagePrompt: "anime girl, detailed, cyberpunk",
      });

    }

    const parsed = JSON.parse(match[0]);

    return Response.json(parsed);

  } catch (error) {

    console.log(error);

    return Response.json({
      name: "Luna",
      description: "Garota misteriosa",
      personality: "Fofa e divertida",
      tag: "✨ IA",
      imagePrompt: "anime girl, detailed, cyberpunk",
    });

  }

}
