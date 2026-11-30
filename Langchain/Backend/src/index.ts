import { LoadEnv } from "./env";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

LoadEnv();

async function main() {

  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
  });

  const promptTemplate = new PromptTemplate({
    template: "Describe the importance of learning {topic} for {role} in {word_limit} words",
    inputVariables: ["topic", "role", "word_limit"]
  })

  async function generateResponse(topic: string, role: string, word_limit: number) {

    try {
      const formattedPrompt = await promptTemplate.format({
        topic,
        role,
        word_limit
      });

      const result = await model.invoke(formattedPrompt);
      // console.log(result.content);
      const OutputParser = new StringOutputParser();
      const parsedResult = await OutputParser.invoke(result);
      console.log(parsedResult);

    } catch (err) {
      console.log(err)
    }

  }
  await generateResponse("generative AI", "JS developer", 15);

}

main();