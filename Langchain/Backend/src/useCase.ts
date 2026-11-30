import { LoadEnv } from "./env";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { CommaSeparatedListOutputParser } from "@langchain/core/output_parsers";

LoadEnv();

async function main() {

  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
  });

  const promptTemplate = new PromptTemplate({
    template: "List {count} programing languages , Return only the list of languages in a comma-separated format without any additional text or formatting.",
    inputVariables: ["count"]
  })

  const OutputParser = new CommaSeparatedListOutputParser();

  async function generateResponse(count: number) {

    try {
      const formattedPrompt = await promptTemplate.format({
        count
      });

      const result = await model.invoke(formattedPrompt);

      const parsedResult = await OutputParser.invoke(result);
      console.log(parsedResult);
    } catch (err) {
      console.log(err)
    }

  }
  await generateResponse(5);

}

main();