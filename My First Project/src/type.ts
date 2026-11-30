export type ModelOutput = {
  ok: boolean;
  model: string;
  message: string;
  provider: string;
};

export type OpenAIAPIResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

export type GeminiAPIResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

export type Provider = "openai" | "groq" | "gemini";
