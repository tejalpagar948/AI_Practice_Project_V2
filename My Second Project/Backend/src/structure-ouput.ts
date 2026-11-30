import { createChatModal } from "./chat-modal";
import { z } from "zod";
import { ResultType, ResultSchema } from "./schema";

export async function structureOutput(query: string): Promise<ResultType> {
  const { provider, model } = createChatModal();
  const system = "You are a concise assistant. Return only the requested JSON.";
  const user = `Summarize for a beginner:\n${query}\nReturn fields: summary (short paragraph), confidence (0..1).`;
  const structuredOutput = model.withStructuredOutput(ResultSchema);
  const result = await structuredOutput.invoke([{ role: "system", content: system }, { role: "user", content: user }]);
  return result;
}