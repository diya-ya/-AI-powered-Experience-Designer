import OpenAI from "openai";
import {
  generatedExperienceSchema,
  type GeneratedExperience,
  type GenerateRequest,
} from "@/lib/schemas/experience";
import {
  buildUserPrompt,
  OPENAI_JSON_SCHEMA,
  SYSTEM_PROMPT,
} from "@/lib/prompts/experience";

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  return new OpenAI({ apiKey });
}

async function callOpenAI(input: GenerateRequest): Promise<GeneratedExperience> {
  const openai = getOpenAIClient();
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserPrompt(input) },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "curated_experience",
        strict: true,
        schema: OPENAI_JSON_SCHEMA,
      },
    },
    temperature: 0.85,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from OpenAI");
  }

  const parsed = JSON.parse(content);
  return generatedExperienceSchema.parse(parsed);
}

export async function generateExperience(
  input: GenerateRequest
): Promise<GeneratedExperience> {
  try {
    return await callOpenAI(input);
  } catch (firstError) {
    try {
      return await callOpenAI(input);
    } catch {
      throw firstError;
    }
  }
}
