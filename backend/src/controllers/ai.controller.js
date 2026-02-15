import { generateResponse } from "../service/ai.service.js";
import { buildSummarizePrompt, buildTitlePrompt, buildTagPrompt ,buildRewritePrompt} from "../service/prompt.service.js";

export const summarizeNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text required" });
    }

    const messages = buildSummarizePrompt(text);
    const summary = await generateResponse(messages);
    // increment ai usage count
     req.aiUser.aiUsageCount += 1;
    await req.aiUser.save();

    res.json({ summary });

    // 🧠 What Happens Internally Now? 
        // User clicks button → frontend sends:

        // {
        //   "text": "Long note content..."
        // }
   
        // Backend:
        // Builds structured prompt
        // Sends to OpenAI
        // AI processes using transformer model
        // Returns generated tokens
        // Backend sends summary to frontend


  } catch (error) {
    res.status(500).json({ message: "AI failed" });
  }
};
export const generateTitle = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text required" });
    }

    const messages = buildTitlePrompt(text);
    const title = await generateResponse(messages);
// increment ai usage count
     req.aiUser.aiUsageCount += 1;
    await req.aiUser.save();

    res.json({ title });

  } catch (error) {
    res.status(500).json({ message: "AI failed" });
  }
};
export const generateTags = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text required" });
    }

    const messages = buildTagPrompt(text);
    const tags = await generateResponse(messages);
// increment ai usage count
     req.aiUser.aiUsageCount += 1;
    await req.aiUser.save();
    res.json({ tags });

  } catch (error) {
    res.status(500).json({ message: "AI failed" });
  }
};
export const rewriteNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text required" });
    }

    const messages = buildRewritePrompt(text);
    const rewrittenText = await generateResponse(messages);
// increment ai usage count
     req.aiUser.aiUsageCount += 1;
    await req.aiUser.save();
    res.json({ rewrittenText });

  } catch (error) {
    res.status(500).json({ message: "AI failed" });
  }
};


export const chatAssistant = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message required" });
    }

    const messages = [
      {
        role: "system",
        content: "You are a helpful productivity assistant."
      },
      {
        role: "user",
        content: message
      }
    ];

    const reply = await generateResponse(messages);

    // increment AI usage
    req.aiUser.aiUsageCount += 1;
    await req.aiUser.save();

    res.json({ reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI chat failed" });
  }
};
