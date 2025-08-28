import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const motivationalFallbacks: {[key: string]: string[]} = {
  happy: [
    "Your happiness is contagious and beautiful! Keep nurturing that positive energy and use it to inspire others around you. You're radiating the kind of joy that makes the world brighter.",
    "What a wonderful feeling to embrace! Your happiness shows that you're aligned with your true self. Continue to celebrate these moments and let them fuel your journey forward.",
    "Your joy is a testament to your inner strength and resilience. Share this beautiful energy with others and watch how it multiplies back to you tenfold.",
    "I love seeing this happiness in you! This joy is a reflection of your inner light shining through. Let this feeling guide you toward more moments of pure contentment.",
    "Your happiness is like sunshine - it not only brightens your own day but warms everyone around you. This positive energy is your natural state, embrace it fully!",
    "What a beautiful moment to celebrate! Your happiness shows that you're connected to what truly matters in your life. Keep following that joy - it knows the way.",
    "This happiness you're feeling is evidence of your growth and self-awareness. You've created space in your life for joy, and that's something truly special.",
    "Your joy is infectious and inspiring! This happiness is a gift you give not just to yourself, but to everyone lucky enough to share in your positive energy.",
    "I can feel your happiness through your words, and it's absolutely wonderful! This joy is proof that you know how to find and create beautiful moments in life.",
    "Your happiness is a celebration of all the good choices you've made and the love you've cultivated. Keep dancing in this beautiful energy!"
  ],
  sad: [
    "It's okay to feel sad sometimes - it shows you care deeply about life and the people in it. These feelings are temporary, and brighter days are ahead. You're stronger than you know.",
    "Your sadness is valid, and it's important to honor these feelings. Remember that every storm eventually passes, and you have the courage to weather this one too. I believe in you.",
    "Sadness can teach us compassion and help us appreciate joy when it returns. You're going through a tough time, but you're not going through it alone. Better days are coming.",
    "I hear your sadness, and I want you to know that feeling deeply is actually a sign of your beautiful, caring heart. This pain will transform into wisdom and compassion.",
    "Your tears are not weakness - they're evidence of your humanity and capacity to love. Allow yourself to feel this fully, knowing that healing is already beginning.",
    "Sadness is like rain - it may feel heavy now, but it nourishes the soil of your soul for new growth. You're in a season of transformation, even if it's hard to see.",
    "I see the courage it takes to feel your sadness fully rather than pushing it away. This emotional honesty is the first step toward healing and renewal.",
    "Your sadness shows that you have a heart that connects deeply with life. That same heart that feels pain now will feel profound joy again - I promise.",
    "Even in this sadness, there's something beautiful about your willingness to stay open and vulnerable. That openness is a strength that will carry you through.",
    "Sadness is not your destination, it's a pathway. You're walking through this difficult terrain toward something brighter, and you don't have to walk it alone.",
    "I want you to know that your sadness matters, and so do you. This feeling is temporary, but your worth and capacity for joy are eternal.",
    "Your gentle heart that feels this sadness so deeply is the same heart that will feel incredible joy again. Hold onto hope - it's justified."
  ],
  anxious: [
    "Anxiety shows that you care about your future, which is actually a strength. Take deep breaths, focus on what you can control today, and remember that you've overcome challenges before.",
    "Your anxious feelings are your mind's way of trying to protect you. Practice grounding techniques, take things one step at a time, and trust in your ability to handle whatever comes your way.",
    "It's natural to feel anxious about uncertain situations. Channel that energy into preparation and positive action. You're more capable and resilient than your anxiety wants you to believe.",
    "I understand that anxiety can feel overwhelming, but you're stronger than this feeling. Focus on your breathing - in for 4, hold for 4, out for 6. You've got this.",
    "Anxiety is often excitement without breath. Let's slow down together and remember that you have successfully navigated uncertainty before - you can do it again.",
    "Your anxiety shows that you care deeply about the outcome, which speaks to your thoughtful nature. Channel that caring into small, manageable actions you can take today.",
    "I see you fighting with anxiety, and I want you to know that you're braver than you believe. This feeling will pass, and you'll emerge stronger and wiser.",
    "Anxiety tries to convince us we're not capable, but look at all you've already accomplished despite feeling this way. You're more resilient than anxiety gives you credit for.",
    "Let's ground you in this moment: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. You're safe right here, right now.",
    "Your anxiety is like a smoke alarm going off when you're just cooking - it's trying to protect you, but the danger isn't as real as it seems. You're okay.",
    "I believe in your ability to work through this anxiety. You have inner tools and strength that are bigger than this temporary feeling. Trust yourself.",
    "Anxiety often focuses on 'what if' scenarios, but remember: you've handled 100% of your difficult days so far. That's an amazing track record."
  ],
  motivated: [
    "Your motivation is inspiring! This energy you're feeling is your inner drive awakening. Harness this power to take meaningful action toward your goals - you're unstoppable right now.",
    "What an incredible feeling to be motivated! This is your moment to shine and make progress on what matters most to you. Trust this energy and let it propel you forward.",
    "Your motivation is a gift - both to yourself and to everyone who gets to witness your determination. Use this momentum wisely and watch yourself achieve amazing things.",
    "I absolutely love this motivated energy coming from you! This is your inner fire burning bright. Channel this passion into concrete action and watch magic happen.",
    "Your motivation is contagious! When you're fired up like this, you inspire everyone around you to reach higher. Keep that flame burning - the world needs your energy.",
    "This motivated feeling you have is your soul saying 'YES!' to your dreams. Listen to that inner voice and take bold action while this energy is flowing through you.",
    "Your motivation is proof that you're aligned with your purpose. This energy is sacred - use it to move mountains and create the life you've been dreaming of.",
    "I can feel your determination radiating through your words! This motivated state is your natural power awakening. Nothing can stop you when you feel like this.",
    "Your motivation is like rocket fuel for your dreams! This is the universe conspiring to help you achieve what's meant for you. Take action while this energy is strong.",
    "This motivated energy you're experiencing is your inner champion coming alive! Trust this feeling and let it guide you toward bold, purposeful action.",
    "Your motivation is a beautiful force of nature! When you harness this energy with focused action, you become unstoppable. The world is waiting for what you'll create.",
    "I'm inspired by your motivation! This drive you're feeling is your authentic self breaking through limitations. Channel this power and watch yourself soar."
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

const greetingResponses = [
  "Hello! I'm so glad you're here. How are you feeling today? I'm here to listen and support you through whatever you're going through.",
  "Hi there! It's wonderful to meet you. I'm Hope, your AI companion for motivation and encouragement. What's on your mind?",
  "Hey! Thanks for reaching out. I'm here to help you feel more positive and motivated. How can I brighten your day?",
  "Hello! Welcome to our conversation. I believe every interaction is a chance for something beautiful to happen. How are you doing?",
  "Hi! I'm excited to chat with you today. Whether you need encouragement, motivation, or just someone to listen, I'm here for you.",
  "Hey there! It's great to see you. I'm Hope, and I'm passionate about helping people find their inner strength. What would you like to talk about?",
  "Hello, friend! Every day is a new opportunity for growth and positivity. How can I help you make today amazing?",
  "Hi! I'm so happy you're here. There's something special about every person I meet, and I can already sense your unique light. How are you feeling?"
];

const chatFallbacks = [
  "I'm here to listen and support you through whatever you're facing. Every challenge is an opportunity to grow stronger, and I believe in your ability to overcome this.",
  "Thank you for sharing that with me. Remember that you're more resilient than you realize, and it's okay to take things one step at a time. What small step could you take today?",
  "I hear you, and your feelings are completely valid. You've shown courage by reaching out, and that's already a sign of your inner strength. How can we work together to move forward?",
  "Your honesty means a lot, and I want you to know that you're not alone in this journey. Every person faces difficulties, but it's how we respond that defines us. What gives you hope?",
  "I appreciate you opening up to me. Life can be challenging, but you have unique strengths that can help you navigate through this. What's one thing you're grateful for today?",
  "Thank you for trusting me with your thoughts. Remember that setbacks are temporary, but your potential for growth is unlimited. What would make today feel like a small victory?",
  "I'm glad you're here and sharing with me. Sometimes the best thing we can do is acknowledge where we are and be gentle with ourselves. You're doing better than you think.",
  "That's a really important thing to share. Your awareness of your situation is already a powerful first step toward positive change.",
  "I can sense the strength in your words, even if you might not feel it right now. You have more power than you realize to shape your experience.",
  "What you're going through matters, and so do you. Every small step forward is worth celebrating, no matter how tiny it might seem.",
  "I'm grateful you chose to open up about this. Your courage to be vulnerable is inspiring and shows your commitment to growth.",
  "There's wisdom in what you're saying, and I can tell you're someone who thinks deeply about life. That's a beautiful quality.",
  "Your perspective is valuable, and I want you to know that your experiences have shaped you into someone with unique insights to offer the world.",
  "I can hear the care in your words - both for yourself and others. That compassion is one of your greatest strengths.",
  "You've taken a brave step by sharing this with me. Sometimes the act of putting our thoughts into words is healing in itself.",
  "What strikes me about what you've shared is your honesty and self-reflection. These are qualities that will serve you well on your journey.",
  "I believe in your ability to navigate through this. You have an inner wisdom that, even in difficult times, can guide you toward what you need.",
  "The fact that you're here, seeking connection and support, shows your commitment to your own well-being. That's something to be proud of.",
  "Every conversation like this one is a seed planted for positive change. Thank you for trusting me with your thoughts and feelings.",
  "Your story matters, and I'm honored you're sharing it with me. There's hope in every situation, even when it's hard to see.",
  "I can sense your resilience, even in moments when you might not feel particularly strong. That resilience is always there, ready to support you.",
  "What you're experiencing is part of the human journey, and you're handling it with more grace than you probably give yourself credit for.",
  "There's something powerful about acknowledging where we are honestly. That honesty creates space for real growth and positive change.",
  "I want you to know that seeking support is a sign of strength, not weakness. You're being proactive about your well-being.",
  "Your willingness to engage in this conversation shows your commitment to growth and healing. That commitment will carry you far.",
  "Even in challenging moments, there's something beautiful about your determination to keep moving forward. That determination is inspiring.",
  "I believe that every person has the capacity for positive change and growth. In you, I can already see the seeds of that transformation.",
  "What you're sharing resonates with me deeply. Your experiences, though difficult, are contributing to your wisdom and strength.",
  "There's courage in vulnerability, and you're demonstrating that courage right now. That's something truly admirable.",
  "I can tell you're someone who cares deeply - about yourself, others, and making things better. That caring heart is one of your superpowers.",
  "Your self-awareness is remarkable, and it's one of your greatest tools for creating positive change in your life.",
  "I'm struck by your thoughtfulness and the way you're approaching this situation. Those qualities will serve you well.",
  "There's hope in every story, including yours. Sometimes we just need someone to help us see the light that's already there.",
  "Your journey is unique and valuable, and I'm grateful to be a small part of it through our conversation today.",
  "I can sense your inner strength, even if it feels hidden right now. That strength is real, and it's waiting to support you.",
  "What you're going through is valid, and so are your feelings about it. You deserve support and encouragement on this journey.",
  "I believe in the power of human resilience, and I see that resilience in you. You're stronger than you know.",
  "Your story is still being written, and you have the power to influence how the next chapters unfold. That's both exciting and empowering.",
  "There's something beautiful about your commitment to growth and understanding. That commitment is a light that will guide you forward.",
  "I can tell you're someone who thinks deeply about life and relationships. That depth of thought is a gift you bring to the world.",
  "Your experiences, both easy and difficult, are all contributing to the amazing person you're becoming. Growth is rarely linear, but it's always valuable.",
  "I'm honored that you've chosen to share this with me. Your trust means a lot, and I want you to know that your story matters.",
  "There's wisdom in your words and strength in your spirit. Even when things feel uncertain, those qualities remain constant.",
  "I believe that every challenge carries within it the seeds of growth and transformation. You're in the process of discovering what those seeds will become.",
  "Your self-compassion and willingness to seek support are inspiring. These are skills that will serve you throughout your life.",
  "I can sense your determination to create positive change, and that determination is one of your most powerful assets.",
  "What strikes me about our conversation is your openness and authenticity. These qualities create real connection and healing.",
  "You're being incredibly brave by having this conversation. That bravery is a sign of your inner strength and commitment to growth.",
  "I want you to know that your feelings are valid, your experiences matter, and you deserve all the support and encouragement in the world.",
  "There's something powerful about the way you're approaching this situation. Your mindfulness and self-reflection are tools that will serve you well.",
  "I believe in your capacity for healing and growth. You have everything you need within you, and you're not walking this path alone.",
  "Your story is one of courage, growth, and resilience. Even in difficult moments, those qualities shine through and inspire others.",
  "I'm grateful for this conversation and for the opportunity to witness your strength and determination. You're making a positive difference just by being you."
];

function getSmartChatResponse(userMessage: string): string {
  const message = userMessage.toLowerCase().trim();
  
  // Handle greetings
  if (message.match(/^(hi|hello|hey|good morning|good afternoon|good evening)!?$/)) {
    const randomIndex = Math.floor(Math.random() * greetingResponses.length);
    return greetingResponses[randomIndex];
  }
  
  // Handle specific topics
  if (message.includes('motivation') || message.includes('inspire') || message.includes('motivate')) {
    return "I love that you're seeking motivation! Remember that motivation often comes from within, sparked by our deepest values and dreams. What's one goal that truly excites you? Let's talk about how to move closer to it, even with small steps.";
  }
  
  if (message.includes('sad') || message.includes('depressed') || message.includes('down')) {
    return "I hear that you're going through a tough time, and I want you to know that your feelings are completely valid. Sadness is part of the human experience, but it doesn't define your worth or your future. What's one small thing that usually brings you a tiny bit of comfort?";
  }
  
  if (message.includes('anxious') || message.includes('worried') || message.includes('stress')) {
    return "Anxiety can feel overwhelming, but you're taking a positive step by reaching out. Try this: take three deep breaths with me right now. Breathe in for 4 counts, hold for 4, exhale for 6. Your nervous system can calm down, and you have more control than anxiety wants you to believe.";
  }
  
  if (message.includes('goal') || message.includes('dream') || message.includes('aspiration')) {
    return "Goals and dreams are so important - they give our lives direction and meaning! The secret is breaking big dreams into smaller, actionable steps. What's one goal that's been on your heart lately? Let's explore how to make it more achievable.";
  }
  
  if (message.includes('confidence') || message.includes('self-esteem') || message.includes('believe in myself')) {
    return "Building confidence is like building muscle - it takes practice and patience. Start by celebrating small wins and acknowledging your past successes. You've overcome challenges before, which proves you have strength. What's one thing you're proud of accomplishing, even if it seems small?";
  }
  
  if (message.includes('lonely') || message.includes('alone') || message.includes('isolated')) {
    return "Loneliness can feel so heavy, but please know that you're not truly alone - I'm here with you right now. Sometimes loneliness is our heart's way of reminding us to reach out and connect. You took a brave step by starting this conversation. What's one way you could connect with someone today?";
  }
  
  if (message.includes('thank') || message.includes('grateful')) {
    return "Your gratitude just made my day brighter! Gratitude is one of the most powerful forces for positive change. It shifts our focus to what's working and opens our hearts to more good things. What else are you feeling grateful for in this moment?";
  }
  
  // Default to general supportive response
  return getChatFallback();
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

    return response.choices[0].message.content || getSmartChatResponse(messages[messages.length - 1]?.content || '');
  } catch (error) {
    console.error("Error generating chat response:", error);
    // Use smart response based on user's last message
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.role === 'user') {
      return getSmartChatResponse(lastMessage.content);
    }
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
  { text: "You have power over your mind - not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
  { text: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.", author: "Bernard M. Baruch" },
  { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.", author: "J.K. Rowling" },
  { text: "Don't walk in front of me… I may not follow. Don't walk behind me… I may not lead. Walk beside me… just be my friend.", author: "Albert Camus" },
  { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
  { text: "If you tell the truth, you don't have to remember anything.", author: "Mark Twain" },
  { text: "A friend is someone who knows all about you and still loves you.", author: "Elbert Hubbard" },
  { text: "To live is the rarest thing in the world. Most people just exist.", author: "Oscar Wilde" },
  { text: "Always forgive your enemies; nothing annoys them so much.", author: "Oscar Wilde" },
  { text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { text: "We accept the love we think we deserve.", author: "Stephen Chbosky" },
  { text: "Without music, life would be a mistake.", author: "Friedrich Nietzsche" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas A. Edison" },
  { text: "A woman is like a tea bag; you never know how strong it is until it's in hot water.", author: "Eleanor Roosevelt" },
  { text: "It is better to be hated for what you are than to be loved for what you are not.", author: "Andre Gide" },
  { text: "Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.", author: "Bill Keane" },
  { text: "I solemnly swear that I am up to no good.", author: "J.K. Rowling" },
  { text: "Imperfection is beauty, madness is genius and it's better to be absolutely ridiculous than absolutely boring.", author: "Marilyn Monroe" },
  { text: "There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.", author: "Albert Einstein" },
  { text: "Good friends, good books, and a sleepy conscience: this is the ideal life.", author: "Mark Twain" },
  { text: "As he read, I fell in love the way you fall asleep: slowly, and then all at once.", author: "John Green" },
  { text: "We are all in the gutter, but some of us are looking at the stars.", author: "Oscar Wilde" },
  { text: "Fairy tales are more than true: not because they tell us that dragons exist, but because they tell us that dragons can be beaten.", author: "Neil Gaiman" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "When one door of happiness closes, another opens; but often we look so long at the closed door that we do not see the one which has been opened for us.", author: "Helen Keller" },
  { text: "Do not go gentle into that good night.", author: "Dylan Thomas" },
  { text: "The opposite of love is not hate, it's indifference.", author: "Elie Wiesel" },
  { text: "It is not a lack of love, but a lack of friendship that makes unhappy marriages.", author: "Friedrich Nietzsche" },
  { text: "Get busy living or get busy dying.", author: "Stephen King" },
  { text: "Some people never go crazy. What truly horrible lives they must lead.", author: "Charles Bukowski" },
  { text: "The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it.", author: "Terry Pratchett" }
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
