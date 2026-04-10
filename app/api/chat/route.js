import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
  try {
    const { message } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ WORKING MODEL
      messages: [
        {
          role: "system",
          content:
            "You are an AI interview assistant. Help users prepare for interviews clearly and simply.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return Response.json({
      reply: completion.choices[0]?.message?.content || "No response",
    });
  } catch (error) {
    console.error(error);
    return Response.json({ reply: "AI Error ❌" });
  }
}