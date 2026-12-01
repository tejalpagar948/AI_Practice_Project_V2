import { LoadEnv } from "./env";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";

LoadEnv();

async function main() {

  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
  });


  const OutputParser = new JsonOutputParser();

  const promptTemplate = new PromptTemplate({
    template: `generate information about {course} for {role} role, Return a JSON object with these fields:
    -Course: String
    -Role: String
    -Duration: String
    -Topics: Array of Strings {format_instruction}
    .`,
    inputVariables: ["course", "role"],
    partialVariables: {
      format_instruction: OutputParser.getFormatInstructions(),
    }
  })


  async function generateResponse(course: string, role: string) {

    try {
      const formattedPrompt = await promptTemplate.format({
        course,
        role
      });

      const result = await model.invoke(formattedPrompt);

      const parsedResult = await OutputParser.invoke(result);
      console.log(parsedResult);
    } catch (err) {
      console.log(err)
    }

  }
  await generateResponse("JavaScript", "Frontend Developer");

}

main();