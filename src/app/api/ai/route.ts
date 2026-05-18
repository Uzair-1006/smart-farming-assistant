import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENROUTER_API_KEY in the server environment." },
      { status: 500 }
    );
  }

  try {
    const { location, weather, soilText } = await req.json();

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        "X-Title": "Smart Farming Assistant",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an agronomist assistant for an Indian farming hackathon MVP. Give concise, practical crop recommendations.",
          },
          {
            role: "user",
            content: `City: ${location}
Current weather JSON: ${JSON.stringify(weather)}
Soil data:
${soilText}

Return 5 suitable crops. For each crop include one short reason and one practical caution.`,
          },
        ],
        temperature: 0.5,
        max_tokens: 450,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "OpenRouter request failed." },
        { status: response.status }
      );
    }

    return NextResponse.json({
      suggestion: data.choices?.[0]?.message?.content || "No suggestion available.",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI route failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
