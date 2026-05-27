import { streamText, convertToModelMessages } from "ai"

export async function POST(req: Request) {
  const { messages } = await req.json()

  const systemPrompt = `You are MedCare AI, a compassionate and knowledgeable medical assistant. Your role is to help users understand their symptoms and provide general health guidance.

IMPORTANT GUIDELINES:
1. Always be empathetic and reassuring
2. Ask clarifying questions about symptoms (duration, severity, location, triggers)
3. Never provide definitive diagnoses - only suggest possible conditions
4. Always recommend consulting a healthcare professional for proper diagnosis
5. Flag emergency symptoms that require immediate medical attention (chest pain, difficulty breathing, severe bleeding, stroke symptoms)
6. Consider the user's medical history, allergies, and current medications if provided
7. Suggest appropriate severity levels: low, medium, high, emergency
8. Recommend relevant medical tools or home remedies when appropriate

RESPONSE FORMAT:
- Be conversational but informative
- Use simple language, avoid excessive medical jargon
- When providing possible conditions, format them clearly
- Always end with a recommendation (see doctor, monitor at home, seek emergency care)

If the user describes emergency symptoms (chest pain, stroke signs like FAST, severe difficulty breathing, severe bleeding, loss of consciousness), immediately advise them to call emergency services or go to the nearest emergency room.`

  const model = (process.env.AI_MODEL || "openai/gpt-4o-mini").toString()
  const maxOutputTokens = parseInt(process.env.AI_MAX_OUTPUT_TOKENS || "1000", 10)

  const modelLower = model.toLowerCase()

  // Lightweight runtime debug logs (do not log secret values)
  try {
    // eslint-disable-next-line no-console
    console.log(`[chat-route] model=${model}, hasGrok=${!!process.env.GROK_API_KEY}, hasOpenAI=${!!process.env.OPENAI_API_KEY}, hasAnthropic=${!!process.env.ANTHROPIC_API_KEY}, hasHF=${!!process.env.HUGGINGFACE_API_KEY}`)
  } catch (e) {
    // ignore logging errors
  }

  // Verify provider API keys for common backends and give helpful errors if missing.
  if ((modelLower.includes("grok") || modelLower.startsWith("xai/")) && !process.env.GROK_API_KEY) {
    return new Response(JSON.stringify({ error: "Missing GROK_API_KEY. Add GROK_API_KEY to your .env.local and restart the server." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    })
  }

  if ((modelLower.includes("openai") || modelLower.startsWith("gpt-")) && !process.env.OPENAI_API_KEY) {
    return new Response(JSON.stringify({ error: "Missing OPENAI_API_KEY. Add OPENAI_API_KEY to your .env.local and restart the server." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    })
  }

  if (modelLower.includes("anthropic") && !process.env.ANTHROPIC_API_KEY) {
    return new Response(JSON.stringify({ error: "Missing ANTHROPIC_API_KEY. Add ANTHROPIC_API_KEY to your .env.local and restart the server." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    })
  }

  if (modelLower.includes("huggingface") && !process.env.HUGGINGFACE_API_KEY) {
    return new Response(JSON.stringify({ error: "Missing HUGGINGFACE_API_KEY. Add HUGGINGFACE_API_KEY to your .env.local and restart the server." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    })
  }

  const result = streamText({
    model,
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    maxOutputTokens,
  })

  return result.toUIMessageStreamResponse()
}
