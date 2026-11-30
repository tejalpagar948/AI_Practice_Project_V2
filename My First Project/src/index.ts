import { LoadEnv } from "./env";
import {
  GeminiAPIResponse,
  ModelOutput,
  OpenAIAPIResponse,
  Provider,
} from "./type";

LoadEnv();

// This is for OpenAI
export const openAI = async (): Promise<ModelOutput> => {
  const API_KEY = process.env.OPENAI_API_KEY;
  if (!API_KEY) {
    throw new Error(
      "Missing OpenAI Key.Please set the OpenAI Key in Envionment variable.",
    );
  }
  //   const completionID = "chatcmpl-EMCG5tp5dm9OakmJl8GIJeu7IgQk2";
  const url = "https://api.openai.com/v1/chat/completions";
  const model = "gpt-4o-mini";

  const response = await fetch(url, {
    method: "post",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model,
      //   store: true,
      //   metaData:{
      //     topic:'XYZ',
      //     level:'Testing'
      //   },
      messages: [
        {
          role: "user",
          content: "You are a helpful assistant.",
        },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error("OpenAI Request Failed with status ${response.status}");
  }
  const data = (await response.json()) as OpenAIAPIResponse;
  console.log(data);
  const message =
    data.choices?.[0].message?.content ?? "No Answer from the Model";
  return {
    ok: true,
    model,
    message,
    provider: "openai",
  };
};

// This is for Google Gemini
export const googleAI = async (): Promise<ModelOutput> => {
  const API_KEY = process.env.GOOGLE_API_KEY;
  if (!API_KEY) {
    throw new Error(
      "Missing Gemini API Key.Please set the Gemini API Key in Envionment variable.",
    );
  }
  const model = "gemini-3.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const response = await fetch(url, {
    method: "post",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY,
    },
    body: JSON.stringify({
      model,
      contents: [
        {
          parts: [
            {
              text: "Explain how AI works in a few words",
            },
          ],
        },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error("Gemini Request Failed with status ${response.status}");
  }
  const data = (await response.json()) as GeminiAPIResponse;
  console.log(data);
  const message =
    data.candidates?.[0].content?.parts?.[0].text ?? "No Answer from the Model";
  return {
    ok: true,
    model,
    message,
    provider: "gemini",
  };
};

// This is for Groq
export const groqAI = async (): Promise<ModelOutput> => {
  const API_KEY = process.env.GROQ_API_KEY;
  if (!API_KEY) {
    throw new Error(
      "Missing Groq Key.Please set the Groq Key in Envionment variable.",
    );
  }
  //   const completionID = "chatcmpl-EMCG5tp5dm9OakmJl8GIJeu7IgQk2";
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const model = "openai/gpt-oss-20b";

  const response = await fetch(url, {
    method: "post",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "user",
          content: "You are a helpful assistant.",
        },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error("Groq Request Failed with status ${response.status}");
  }
  const data = (await response.json()) as OpenAIAPIResponse;
  const message =
    data.choices?.[0].message?.content ?? "No Answer from the Model";
  return {
    ok: true,
    model,
    message,
    provider: "Groq",
  };
};

const myProvider = (provider: Provider): Promise<ModelOutput> => {
  switch (provider) {
    case "gemini":
      return googleAI();
    case "openai":
      return openAI();
    case "groq":
      return groqAI();
    default:
      throw new Error("Unsupported Provider!!");
  }
};

const main = async () => {
  const result = await myProvider("openai");
  console.log(result);
};
main().catch((error) => {
  console.log(error);
  process.exit(0);
});
