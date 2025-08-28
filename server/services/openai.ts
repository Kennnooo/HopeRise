import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export async function generateMotivationalResponse(mood: string, description: string): Promise<string> {
  try {
    const prompt = `You are Hope, a compassionate AI companion specializing in motivation and life guidance. A user has shared their current mood as "${mood}" and described their feelings: "${description}". 

Please provide a personalized, encouraging, and uplifting response that:
- Acknowledges their feelings with empathy
- Offers practical advice or perspective
- Includes motivational elements
- Maintains a warm, supportive tone
- Is approximately 2-3 sentences long

Respond directly with the motivational message, no additional formatting.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are Hope, a warm and encouraging AI companion. Your responses should be empathetic, motivational, and practical. Always maintain an uplifting tone while acknowledging the user's feelings."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 200,
      temperature: 0.8,
    });

    return response.choices[0].message.content || "I'm here to support you on your journey. Remember that every challenge is an opportunity for growth, and you have the strength within you to overcome whatever you're facing.";
  } catch (error) {
    console.error("Error generating motivational response:", error);
    throw new Error("Failed to generate motivational response. Please try again.");
  }
}

export async function generateChatResponse(messages: Array<{role: string, content: string}>): Promise<string> {
  try {
    const systemMessage = {
      role: "system" as const,
      content: "You are Hope, a warm and encouraging AI companion that provides unlimited motivation, life advice, and encouragement. You should be empathetic, practical, and always maintain an uplifting tone. Keep responses conversational and supportive, typically 2-4 sentences unless more detail is specifically requested."
    };

    const openaiMessages = [
      systemMessage,
      ...messages.map(msg => ({
        role: msg.role as "user" | "assistant",
        content: msg.content
      }))
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: openaiMessages,
      max_tokens: 300,
      temperature: 0.8,
    });

    return response.choices[0].message.content || "I'm here to support you. How can I help you today?";
  } catch (error) {
    console.error("Error generating chat response:", error);
    throw new Error("Failed to generate response. Please try again.");
  }
}

export async function generateDailyQuote(): Promise<{text: string, author: string}> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Generate an inspiring, motivational quote with attribution. Respond with JSON in this exact format: { \"text\": \"quote text\", \"author\": \"author name\" }"
        },
        {
          role: "user",
          content: "Generate a fresh, inspiring quote for someone who needs motivation today."
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 100,
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      text: result.text || "The only way to do great work is to love what you do.",
      author: result.author || "Steve Jobs"
    };
  } catch (error) {
    console.error("Error generating daily quote:", error);
    // Fallback quote
    return {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs"
    };
  }
}
