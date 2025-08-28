import { type ChatSession, type ChatMessage, type MotivationRequest, type InsertChatSession, type InsertChatMessage, type InsertMotivationRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  addChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(sessionId: string): Promise<ChatMessage[]>;
  createMotivationRequest(request: InsertMotivationRequest): Promise<MotivationRequest>;
  updateMotivationRequest(id: string, response: string): Promise<MotivationRequest | undefined>;
}

export class MemStorage implements IStorage {
  private chatSessions: Map<string, ChatSession>;
  private chatMessages: Map<string, ChatMessage>;
  private motivationRequests: Map<string, MotivationRequest>;

  constructor() {
    this.chatSessions = new Map();
    this.chatMessages = new Map();
    this.motivationRequests = new Map();
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const id = randomUUID();
    const session: ChatSession = {
      ...insertSession,
      id,
      createdAt: new Date(),
      userId: insertSession.userId || null,
    };
    this.chatSessions.set(id, session);
    return session;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    return this.chatSessions.get(id);
  }

  async addChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
      sessionId: insertMessage.sessionId || null,
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.sessionId === sessionId)
      .sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0));
  }

  async createMotivationRequest(insertRequest: InsertMotivationRequest): Promise<MotivationRequest> {
    const id = randomUUID();
    const request: MotivationRequest = {
      ...insertRequest,
      id,
      response: null,
      createdAt: new Date(),
    };
    this.motivationRequests.set(id, request);
    return request;
  }

  async updateMotivationRequest(id: string, response: string): Promise<MotivationRequest | undefined> {
    const request = this.motivationRequests.get(id);
    if (request) {
      const updated = { ...request, response };
      this.motivationRequests.set(id, updated);
      return updated;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
