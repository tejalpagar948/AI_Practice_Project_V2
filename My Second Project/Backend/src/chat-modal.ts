import { ChatGoogle } from "@langchain/google/node";
import { LoadEnv } from "./env";
import { ChatOpenAI } from "@langchain/openai";
import { ChatGroq } from "@langchain/groq";
import { AIProvider } from "./type";

export function createChatModal(): { provider: AIProvider; model: any } {
  LoadEnv();
  const prefferedProvider = (process.env.provider ?? "").toLowerCase();

  const isOpenAIConfigured = Boolean(process.env.OPENAI_API_KEY);
  const isGeminiConfigured = Boolean(process.env.GOOGLE_API_KEY);
  const isGroqConfigured = Boolean(process.env.GROQ_API_KEY);

  const commonConfig = {
    temperature: 0,
  } as const;

  if (prefferedProvider === "openai" || (!prefferedProvider && isOpenAIConfigured)) {
    return {
      provider: "openai",
      model: new ChatOpenAI({
        model: "gpt-6.1-sol",
        ...commonConfig,
      }),
    };
  }

  if (prefferedProvider === "gemini" || (!prefferedProvider && isGeminiConfigured)) {
    return {
      provider: "gemini",
      model: new ChatGoogle({
        model: "gemini-3.5-flash",
        ...commonConfig,
      }),
    };
  }

  if (prefferedProvider === "groq" || (!prefferedProvider && isGroqConfigured)) {
    return {
      provider: "groq",
      model: new ChatGroq({
        model: "openai/gpt-oss-120b",
        ...commonConfig,
      }),
    };
  }

  throw new Error(
    `No chat provider configured. Set provider (openai | gemini | groq) or a matching API key.`
  );
}
