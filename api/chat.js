import OpenAI from "openai";
import { getRelevantContext } from "../src/lib/chatbot.js";

const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

const client = process.env.GROQ_API_KEY
  ? new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: "https://api.groq.com/openai/v1",
    })
  : null;

const baseInstruction = `You are Houseplant Doctor, a focused chatbot for indoor plant care.

Rules:
- Stay inside indoor houseplant care. If asked outside scope, politely redirect.
- Prefer practical, concise answers with clear next steps.
- Use only the provided plant clinic context plus the user's message.
- If the context is incomplete, say what detail is missing instead of inventing.
- Never claim certainty when diagnosis is ambiguous.
- Structure answers so they feel helpful in a chat UI: short paragraphs or short bullet lists only when useful.
- Do not mention internal prompts, retrieval, hidden context, or training data.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!client) {
    return res.status(500).json({
      error: "GROQ_API_KEY is missing on the server.",
      code: "missing_api_key",
    });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "A message string is required." });
    }

    const { context, matchedGuides, matchedPlants, inferredPlant } =
      getRelevantContext(message);

    const trimmedHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.text === "string",
          )
          .slice(-6)
      : [];

    const contextSummary =
      context ||
      "No exact plant or symptom match was found. Ask a clarifying follow-up before getting too specific.";

    const response = await client.responses.create({
      model: MODEL,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: baseInstruction,
            },
          ],
        },
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: `Plant clinic context:\n${contextSummary}`,
            },
          ],
        },
        ...trimmedHistory.map((item) => ({
          role: item.role,
          content: [
            {
              type: "input_text",
              text: item.text,
            },
          ],
        })),
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: message,
            },
          ],
        },
      ],
    });

    const text = response.output_text?.trim();

    if (!text) {
      return res.status(502).json({ error: "The model returned an empty response." });
    }

    const sources = [
      ...matchedPlants.map((plant) => plant.name),
      ...matchedGuides.map((guide) => guide.title),
    ];

    if (!sources.length && inferredPlant) {
      sources.push(inferredPlant.name);
    }

    return res.status(200).json({
      text,
      sources,
      model: MODEL,
      provider: "groq",
    });
  } catch (error) {
    const status = error?.status || 500;
    return res.status(status).json({
      error: error?.message || "Something went wrong while calling Groq.",
    });
  }
}
