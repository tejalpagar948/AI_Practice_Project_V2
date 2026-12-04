import { LoadEnv } from "./env";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";

LoadEnv();

async function main() {

  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
  });

  const courseSchema = z.object({
    course: z.string(),
    duration: z.string(),
    topics: z.string()
  })

  const OutputParser = StructuredOutputParser.fromZodSchema(courseSchema);


  const promptTemplate = new PromptTemplate({
    template: `Generate information about {course} for role {format_instruction}
    .`,
    inputVariables: ["course"],
    partialVariables: {
      format_instruction: OutputParser.getFormatInstructions(),
    }
  })


  async function generateResponse(course: string) {

    try {
      const formattedPrompt = await promptTemplate.format({
        course
      });

      const result = await model.invoke(formattedPrompt);

      const parsedResult = await OutputParser.invoke(result);
      console.log(parsedResult);
    } catch (err) {
      console.log(err)
    }

  }
  await generateResponse("JavaScript");

}

main();