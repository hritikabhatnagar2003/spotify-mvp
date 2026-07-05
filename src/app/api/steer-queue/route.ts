import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { STEER_SYSTEM_PROMPT } from "@/lib/steerSystemPrompt";
import {
  applySteerInstructions,
  buildRulesInstructions,
  extractJsonFromLlmText,
  parseSteerInstructions,
} from "@/lib/steerEngine";
import { SteerQueueRequest } from "@/types/steerInstructions";

async function getLlmInstructions(
  request: SteerQueueRequest
): Promise<ReturnType<typeof parseSteerInstructions>> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
    systemInstruction: STEER_SYSTEM_PROMPT,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.1,
    },
  });

  const userMessage = [
    `Slider percentage: ${request.sliderPercent}%`,
    request.userPrompt
      ? `User prompt: "${request.userPrompt}"`
      : "User prompt: (none)",
    request.currentTrackBpm !== undefined
      ? `Current track tempo (BPM): ${request.currentTrackBpm}`
      : "Current track tempo (BPM): unknown",
  ].join("\n");

  const result = await model.generateContent(userMessage);
  const text = result.response.text();
  const parsed = extractJsonFromLlmText(text);
  return parseSteerInstructions(parsed);
}

export async function POST(req: NextRequest) {
  let body: SteerQueueRequest;

  try {
    body = (await req.json()) as SteerQueueRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (typeof body.sliderPercent !== "number") {
    return NextResponse.json(
      { error: "sliderPercent is required and must be a number" },
      { status: 400 }
    );
  }

  try {
    let instructions = await getLlmInstructions(body);
    let source: "llm" | "rules" = "llm";

    if (!instructions) {
      instructions = buildRulesInstructions(body);
      source = "rules";
    }

    const { queue, discoveryIds } = applySteerInstructions(
      instructions,
      body.currentTrackBpm
    );

    return NextResponse.json({ instructions, queue, discoveryIds, source });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to steer queue";
    const instructions = buildRulesInstructions(body);
    const { queue, discoveryIds } = applySteerInstructions(
      instructions,
      body.currentTrackBpm
    );

    return NextResponse.json({
      instructions,
      queue,
      discoveryIds,
      source: "rules",
      warning: message,
    });
  }
}
