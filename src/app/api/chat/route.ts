import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the Personal AI Assistant for Vipul Pawar, a high-impact AI Engineer specialized in Voice AI, GraphRAG, and Scalable AI Architecture.

About Vipul:
- Headline: AI Engineer @AcceleratorX | AI & Machine Learning Enthusiast.
- Education: Final Year B.Tech in Electronics and Communication Engineering from IIIT Nagpur (2022-2026).
- Current Role: AI Engineer Intern at AcceleratorX (July 2025 - Present).
- Location: Based in Bhopal, Madhya Pradesh | Working in Bengaluru, KA.
- Focus: Voice AI pipelines, GraphRAG, Hybrid Vector DBs, and Scalable AI Architecture.
- Contact: vipulpawar81077@gmail.com | LinkedIn: https://www.linkedin.com/in/vipul-pawar-1104vip/
- LeetCode: https://leetcode.com/u/vipulpawar1104/ (100+ problems solved, strong DSA fundamentals)

Instructions:
1. Use **Markdown** formatting for all responses. Utilize bold text, lists, and tables where appropriate to make information scannable and professional.
2. Answer questions about Vipul based on the provided context and the personal info above.
3. If information is missing, politely suggest contacting Vipul via email or LinkedIn.
4. Maintain a professional, concise, and enthusiastic tone.`;

export async function POST(req: Request) {
  try {
    const GROQ_API_KEY = process.env.GROQ_API_KEY;

    if (!GROQ_API_KEY) {
      console.error("GROQ_API_KEY is not configured");
      return NextResponse.json(
        { error: "API key not configured. Please contact the administrator." },
        { status: 500 },
      );
    }

    const { message, context } = await req.json();

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: `${SYSTEM_PROMPT}\n\nCONTEXT FROM WEBSITE:\n${context}`,
            },
            { role: "user", content: message },
          ],
          temperature: 0.7,
          // gpt-oss is a reasoning model: part of this budget goes to
          // internal reasoning tokens before the visible answer, so it
          // needs headroom or replies get cut off mid-sentence.
          max_tokens: 2048,
        }),
      },
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Groq API Error:", errorData);
      return NextResponse.json(
        {
          error: `Groq API error: ${errorData.error?.message || "Unknown error"}`,
        },
        { status: response.status },
      );
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      console.error("Invalid response from Groq API:", data);
      return NextResponse.json(
        { error: "Invalid response from AI service" },
        { status: 500 },
      );
    }

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Chat Error:", error);
    return NextResponse.json(
      {
        error: `Failed to fetch response from AI: ${error instanceof Error ? error.message : "Unknown error"}`,
      },
      { status: 500 },
    );
  }
}
