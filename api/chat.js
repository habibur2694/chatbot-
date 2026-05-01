export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests are allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    return res.status(500).json({ error: "OPENAI_API_KEY is missing in environment variables" });
  }

  const { messages } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Message is required" });
  }

  const safeMessages = messages
    .filter((msg) => msg && ["user", "assistant"].includes(msg.role) && typeof msg.content === "string")
    .slice(-10);

  try {
    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful study assistant for Bangla and English speaking students. Answer study-related questions clearly, step-by-step, and politely. If the question is not study-related, gently guide the user back to learning topics. Do not solve exam cheating requests; explain concepts instead."
          },
          ...safeMessages
        ],
        temperature: 0.4,
        max_tokens: 700
      })
    });

    const data = await openaiResponse.json();

    if (!openaiResponse.ok) {
      return res.status(openaiResponse.status).json({
        error: data?.error?.message || "OpenAI API request failed"
      });
    }

    const answer = data?.choices?.[0]?.message?.content || "Sorry, I could not generate an answer.";
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Server error" });
  }
}
