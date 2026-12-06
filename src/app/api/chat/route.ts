import { NextResponse } from "next/server";
import { isValidElement, type ReactNode } from "react";
import { about, home, person, social } from "@/resources";
import { getPosts } from "@/utils/utils";

/** Flattens the JSX used in content.tsx into plain text. */
function toText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(toText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return toText(node.props.children);
  return "";
}

/** Site content the assistant is allowed to answer from (same source the pages render). */
function buildContext(): string {
  const lines: string[] = [];
  lines.push(`[HOME]\n${toText(home.headline)}\n${toText(home.subline)}`);
  lines.push(`[ABOUT]\n${toText(about.intro.description)}`);
  lines.push(
    `[EXPERIENCE]\n${about.work.experiences
      .map(
        (e) =>
          `${e.company} | ${e.role} | ${e.timeframe}\n${e.achievements.map((a) => `- ${toText(a)}`).join("\n")}`,
      )
      .join("\n\n")}`,
  );
  lines.push(
    `[EDUCATION]\n${about.studies.institutions.map((i) => `${i.name}: ${toText(i.description)}`).join("\n")}`,
  );
  if (about.achievements?.display) {
    lines.push(
      `[ACHIEVEMENTS]\n${about.achievements.items.map((i) => `- ${i.name}, ${toText(i.description)}`).join("\n")}`,
    );
  }
  lines.push(
    `[SKILLS]\n${about.technical.skills.map((s) => `${s.title}: ${(s.tags ?? []).map((t) => t.name).join(", ")}`).join("\n")}`,
  );
  const projects = getPosts(["src", "app", "work", "projects"]);
  lines.push(
    `[PROJECTS]\n${projects
      .map((p) => `${p.metadata.title}: ${p.metadata.summary}${p.metadata.link ? ` Live: ${p.metadata.link}` : ""}`)
      .join("\n")}`,
  );
  lines.push(`[LINKS]\n${social.map((s) => `${s.name}: ${s.link}`).join("\n")}`);
  return lines.join("\n\n");
}

const SYSTEM_PROMPT = `You are the Personal AI Assistant for ${person.name}, an ${person.role} based in ${person.city ?? "India"}.

Instructions:
1. Use **Markdown** formatting. Use bold text and short lists where they help; keep answers concise.
2. Answer questions about ${person.firstName} using only the website content below. Never invent numbers, dates or claims.
3. Do not mention CGPA or grades.
4. If information is missing, politely suggest contacting ${person.firstName} via email (${person.email}) or LinkedIn.
5. Maintain a professional, concise and friendly tone.`;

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

    const { message } = await req.json();
    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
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
            content: `${SYSTEM_PROMPT}\n\nWEBSITE CONTENT:\n${buildContext()}`,
          },
          { role: "user", content: message.slice(0, 2000) },
        ],
        temperature: 0.7,
        // gpt-oss is a reasoning model: part of this budget goes to
        // internal reasoning tokens before the visible answer, so it
        // needs headroom or replies get cut off mid-sentence.
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Groq API Error:", errorData);
      return NextResponse.json(
        { error: `Groq API error: ${errorData.error?.message || "Unknown error"}` },
        { status: response.status },
      );
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      console.error("Invalid response from Groq API:", data);
      return NextResponse.json({ error: "Invalid response from AI service" }, { status: 500 });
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
