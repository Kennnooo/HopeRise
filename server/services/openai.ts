import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const motivationalFallbacks: {[key: string]: string[]} = {
  happy: [
    "Your happiness is contagious and beautiful! Keep nurturing that positive energy and use it to inspire others around you. You're radiating the kind of joy that makes the world brighter.",
    "What a wonderful feeling to embrace! Your happiness shows that you're aligned with your true self. Continue to celebrate these moments and let them fuel your journey forward.",
    "Your joy is a testament to your inner strength and resilience. Share this beautiful energy with others and watch how it multiplies back to you tenfold."
  ],
  sad: [
    "It's okay to feel sad sometimes - it shows you care deeply about life and the people in it. These feelings are temporary, and brighter days are ahead. You're stronger than you know.",
    "Your sadness is valid, and it's important to honor these feelings. Remember that every storm eventually passes, and you have the courage to weather this one too. I believe in you.",
    "Sadness can teach us compassion and help us appreciate joy when it returns. You're going through a tough time, but you're not going through it alone. Better days are coming."
  ],
  anxious: [
    "Anxiety shows that you care about your future, which is actually a strength. Take deep breaths, focus on what you can control today, and remember that you've overcome challenges before.",
    "Your anxious feelings are your mind's way of trying to protect you. Practice grounding techniques, take things one step at a time, and trust in your ability to handle whatever comes your way.",
    "It's natural to feel anxious about uncertain situations. Channel that energy into preparation and positive action. You're more capable and resilient than your anxiety wants you to believe."
  ],
  motivated: [
    "Your motivation is inspiring! This energy you're feeling is your inner drive awakening. Harness this power to take meaningful action toward your goals - you're unstoppable right now.",
    "What an incredible feeling to be motivated! This is your moment to shine and make progress on what matters most to you. Trust this energy and let it propel you forward.",
    "Your motivation is a gift - both to yourself and to everyone who gets to witness your determination. Use this momentum wisely and watch yourself achieve amazing things."
  ]
};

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

    return response.choices[0].message.content || getMotivationalFallback(mood);
  } catch (error) {
    console.error("Error generating motivational response:", error);
    return getMotivationalFallback(mood);
  }
}

function getMotivationalFallback(mood: string): string {
  const fallbacks = motivationalFallbacks[mood] || motivationalFallbacks.happy;
  const randomIndex = Math.floor(Math.random() * fallbacks.length);
  return fallbacks[randomIndex];
}

const chatFallbacks = [
  "I'm here to listen and support you through whatever you're facing. Every challenge is an opportunity to grow stronger, and I believe in your ability to overcome this.",
  "Thank you for sharing that with me. Remember that you're more resilient than you realize, and it's okay to take things one step at a time. What small step could you take today?",
  "I hear you, and your feelings are completely valid. You've shown courage by reaching out, and that's already a sign of your inner strength. How can we work together to move forward?",
  "Your honesty means a lot, and I want you to know that you're not alone in this journey. Every person faces difficulties, but it's how we respond that defines us. What gives you hope?",
  "I appreciate you opening up to me. Life can be challenging, but you have unique strengths that can help you navigate through this. What's one thing you're grateful for today?",
  "Thank you for trusting me with your thoughts. Remember that setbacks are temporary, but your potential for growth is unlimited. What would make today feel like a small victory?",
  "I'm glad you're here and sharing with me. Sometimes the best thing we can do is acknowledge where we are and be gentle with ourselves. You're doing better than you think."
];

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

    return response.choices[0].message.content || getChatFallback();
  } catch (error) {
    console.error("Error generating chat response:", error);
    return getChatFallback();
  }
}

function getChatFallback(): string {
  const randomIndex = Math.floor(Math.random() * chatFallbacks.length);
  return chatFallbacks[randomIndex];
}

const inspirationalQuotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "If life were predictable it would cease to be life, and be without flavor.", author: "Eleanor Roosevelt" },
  { text: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr." },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
  { text: "You have power over your mind - not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" }
];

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
      text: result.text || getRandomQuote().text,
      author: result.author || getRandomQuote().author
    };
  } catch (error) {
    console.error("Error generating daily quote:", error);
    return getRandomQuote();
  }
}

function getRandomQuote(): {text: string, author: string} {
  const randomIndex = Math.floor(Math.random() * inspirationalQuotes.length);
  return inspirationalQuotes[randomIndex];
}
