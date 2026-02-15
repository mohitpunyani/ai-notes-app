import OpenAI from "openai";

// Lazy initialization to ensure process.env is loaded (IMPORTANT)
let client;

const getClient = () => {
    if (!client) {
        client = new OpenAI({
            apiKey: process.env.GROQ_API_KEY,
            baseURL: "https://api.groq.com/openai/v1",
        });
    }
    return client;
};

export const generateResponse = async (messages) => {

    try {
        const userClient = getClient();
        if (!userClient.apiKey) {
            throw new Error("OpenAI API Key is missing (IMPORTANT)");
        }
        const response = await userClient.chat.completions.create({
            model: "llama-3.3-70b-versatile", // free groq model
            messages,
            temperature: 0.7, // 0.0 = deterministic, 1.0 = creative , 0.7 = balanced, 0.9 = creative effects
            max_tokens: 300,

            // 1 token ≈ 0.75 word
            // If you don’t limit:
            // User pastes 20,000 words → bill explodes.
            // So we limit.

        });
        // messages array
        //   [
        //   { role: "system", content: "You are a helpful assistant" },
        //   { role: "user", content: "Summarize this text" }
        // ]
        // Roles Explained
        // Role	Meaning
        // system	Controls AI behavior
        // user	What user asks
        // assistant	AI previous responses

        return response.choices[0].message.content;

    } catch (error) {
        // console.log(error);
        throw error;
    }
};
