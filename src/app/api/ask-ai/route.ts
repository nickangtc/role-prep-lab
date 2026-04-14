import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildRoleContext, getRoleBySlug } from "@/lib/roles";

const bodySchema = z.object({
  roleSlug: z.string(),
  section: z.string(),
  contextTitle: z.string().optional(),
  question: z.string().min(1),
  model: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { roleSlug, section, contextTitle, question, model } = parsed.data;
  const role = getRoleBySlug(roleSlug);

  if (!role) {
    return NextResponse.json({ error: "Role not found" }, { status: 404 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  const client = new OpenAI({ apiKey });
  const roleContext = buildRoleContext(role, section);

  const completion = await client.responses.create({
    model,
    input: [
      {
        role: "system",
        content: [
          {
            type: "input_text",
            text:
              "You are an elite interview prep coach. Be concise, sharp, and practical. Use the provided role packet as the source of truth. Give advice that helps a strong senior software engineer prepare quickly and effectively. Prefer concrete guidance, tradeoffs, and examples over generic pep talk.",
          },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: [
              `Current role packet: ${role.company} - ${role.title}`,
              contextTitle ? `Current page focus: ${contextTitle}` : null,
              `Current section: ${section}`,
              "Role material:",
              roleContext,
              "User question:",
              question,
            ]
              .filter(Boolean)
              .join("\n\n"),
          },
        ],
      },
    ],
  });

  const text = completion.output_text?.trim();

  return NextResponse.json({ answer: text || "No answer returned." });
}
