/* import { ChatOpenAI } from "@langchain/openai"

export const model = new ChatOpenAI({
  model: "gpt-5.2",
  temperature: 0,
}) */
import { ChatGroq } from "@langchain/groq"

export const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
})