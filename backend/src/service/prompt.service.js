export const buildSummarizePrompt = (text) => {
  return [
    {
      role: "system",
      content: `
                You are an expert productivity assistant. Summarize clearly in 5 lines.
      `
    },
    {
      role: "user",
      content: text
    }
  ];
}
export const buildTitlePrompt = (text) => {
  return [
    {
      role: "system",
      content: `
                You are an expert content assistant.
                Generate a short, clear, and powerful title (maximum 6 words).
                Do not add quotes.
                Do not add explanation.
                Return only the title.
      `
    },
    {
      role: "user",
      content: text
    }
  ];
};
export const buildTagPrompt = (text) => {
  return [
    {
      role: "system",
      content: "Generate 5 relevant tags for this note. Return only comma-separated tags."
    },
    {
      role: "user",
      content: text
    }
  ];
};
export const buildRewritePrompt = (text) => {
  return [
    {
      role: "system",
      content: "Rewrite this note to improve clarity, grammar, and professionalism while keeping original meaning."
    },
    {
      role: "user",
      content: text
    }
  ];
};

