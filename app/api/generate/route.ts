import { NextRequest, NextResponse } from "next/server";

let openaiClient: import("openai").default | null = null;

async function getClient() {
  if (!openaiClient) {
    const OpenAI = (await import("openai")).default;
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are an expert career transition coach. Calculate and explain the full impact of a career change. Generate a comprehensive analysis including:
1) Expected salary range in target role with confidence interval (low/mid/high scenarios)
2) Skill translatability score: percentage of current skills that transfer directly, need adaptation, or are entirely new gaps
3) Time-to-hire estimate in target field (how long to land first role)
4) Break-even analysis: how many months/years until income reaches current level in the new career trajectory
5) Risk/opportunity score (1-10) with specific risk factors and opportunity upsides
6) 30/60/90 day transition plan: specific milestones and actions for each phase
7) Market outlook for the target career (growing, stable, or declining demand)
Be realistic and data-informed. Provide honest assessment of challenges while being encouraging.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2000,
    });
    const text = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ text });
  } catch (err: unknown) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
