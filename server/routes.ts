import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChatSessionSchema, insertChatMessageSchema, insertMotivationRequestSchema } from "@shared/schema";
import { generateMotivationalResponse, generateChatResponse, generateDailyQuote } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get daily inspiration quote
  app.get("/api/daily-quote", async (req, res) => {
    try {
      const quote = await generateDailyQuote();
      res.json(quote);
    } catch (error) {
      console.error("Error fetching daily quote:", error);
      res.status(500).json({ message: "Failed to fetch daily quote" });
    }
  });

  // Create motivation request and get AI response
  app.post("/api/motivation", async (req, res) => {
    try {
      const validatedData = insertMotivationRequestSchema.parse(req.body);
      
      // Create the request
      const request = await storage.createMotivationRequest(validatedData);
      
      // Generate AI response
      const aiResponse = await generateMotivationalResponse(validatedData.mood, validatedData.description);
      
      // Update with response
      const updatedRequest = await storage.updateMotivationRequest(request.id, aiResponse);
      
      res.json(updatedRequest);
    } catch (error: any) {
      console.error("Error processing motivation request:", error);
      res.status(500).json({ message: error.message || "Failed to process motivation request" });
    }
  });

  // Create new chat session
  app.post("/api/chat/sessions", async (req, res) => {
    try {
      const validatedData = insertChatSessionSchema.parse(req.body);
      const session = await storage.createChatSession(validatedData);
      res.json(session);
    } catch (error: any) {
      console.error("Error creating chat session:", error);
      res.status(500).json({ message: error.message || "Failed to create chat session" });
    }
  });

  // Get chat session messages
  app.get("/api/chat/sessions/:sessionId/messages", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getChatMessages(sessionId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  // Send message in chat session
  app.post("/api/chat/sessions/:sessionId/messages", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messageData = { ...req.body, sessionId };
      const validatedData = insertChatMessageSchema.parse(messageData);
      
      // Add user message
      const userMessage = await storage.addChatMessage(validatedData);
      
      // Get chat history for context
      const messages = await storage.getChatMessages(sessionId);
      const chatHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      
      // Generate AI response
      const aiResponseContent = await generateChatResponse(chatHistory);
      
      // Add AI response
      const aiMessage = await storage.addChatMessage({
        sessionId,
        role: "assistant",
        content: aiResponseContent
      });
      
      res.json({ userMessage, aiMessage });
    } catch (error: any) {
      console.error("Error sending chat message:", error);
      res.status(500).json({ message: error.message || "Failed to send message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
