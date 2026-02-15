import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,   // 🔥 use Groq key
  baseURL: "https://api.groq.com/openai/v1", // 🔥 VERY IMPORTANT
});

async function test() {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "user", content: "Hello" }
      ],
    });

    // console.log("AI Response:", response.choices[0].message.content);

  } catch (err) {
    console.error("FULL ERROR:", err);
  }
}

test();
