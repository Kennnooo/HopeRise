import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, User, Send } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

const quickActions = [
  { id: "motivation", label: "💪 I need motivation", message: "I'm feeling unmotivated today. Can you help me find my drive again?" },
  { id: "stress", label: "😰 I'm feeling stressed", message: "I'm feeling really stressed and overwhelmed. What can I do to feel better?" },
  { id: "goal", label: "🎯 Help with goals", message: "I'm struggling to achieve my goals. Can you help me create a plan?" },
  { id: "confidence", label: "✨ Build confidence", message: "I'm lacking confidence in myself. How can I build more self-belief?" },
];

export function ChatSection() {
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Create new chat session
  const createSessionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/chat/sessions", { userId: "anonymous" });
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentSessionId(data.id);
    },
  });

  // Get chat messages
  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat/sessions", currentSessionId, "messages"],
    enabled: !!currentSessionId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageContent: string) => {
      const response = await apiRequest(
        "POST",
        `/api/chat/sessions/${currentSessionId}/messages`,
        { role: "user", content: messageContent }
      );
      return response.json();
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["/api/chat/sessions", currentSessionId, "messages"],
      });
      setMessage("");
      setIsTyping(false);
    },
    onError: (error: any) => {
      setIsTyping(false);
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  // Initialize chat session on mount
  useEffect(() => {
    if (!currentSessionId) {
      createSessionMutation.mutate();
    }
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !currentSessionId) return;
    
    sendMessageMutation.mutate(message);
  };

  const handleQuickAction = (actionMessage: string) => {
    if (!currentSessionId) return;
    sendMessageMutation.mutate(actionMessage);
  };

  const TypingIndicator = () => (
    <div className="flex items-start space-x-3">
      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
        <Bot className="text-white w-4 h-4" />
      </div>
      <div className="message-bubble bg-secondary rounded-2xl rounded-tl-md p-4">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing" style={{ animationDelay: "0.4s" }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="chat" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Chat with Your AI Companion
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have unlimited conversations with our AI for continuous motivation, life advice, and encouragement whenever you need it.
          </p>
        </div>

        <Card className="glass-effect rounded-3xl p-6 md:p-8 border-0">
          <CardContent className="p-0">
            {/* Chat Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="text-white w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Hope AI</h3>
                  <p className="text-sm text-muted-foreground">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground">Online</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div 
              ref={chatContainerRef}
              className="chat-container space-y-4 mb-6"
              data-testid="chat-messages"
            >
              {/* AI Welcome Message */}
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="text-white w-4 h-4" />
                </div>
                <div className="message-bubble bg-secondary rounded-2xl rounded-tl-md p-4">
                  <p className="text-foreground">
                    Hello! I'm Hope, your AI companion for motivation and life guidance. I'm here to listen, encourage, and help you navigate through any challenges. What's on your mind today?
                  </p>
                </div>
              </div>

              {/* Dynamic Messages */}
              {messages.map((msg: ChatMessage) => (
                <div 
                  key={msg.id} 
                  className={`flex items-start space-x-3 ${msg.role === "user" ? "justify-end" : ""}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="text-white w-4 h-4" />
                    </div>
                  )}
                  
                  <div className={`message-bubble p-4 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-md"
                      : "bg-secondary rounded-tl-md"
                  }`}>
                    <p className={msg.role === "user" ? "text-white" : "text-foreground"}>
                      {msg.content}
                    </p>
                  </div>

                  {msg.role === "user" && (
                    <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="text-white w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && <TypingIndicator />}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="flex space-x-4" data-testid="chat-form">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what's on your mind..."
                className="flex-1 px-6 py-4 bg-input border border-border rounded-2xl text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
                disabled={sendMessageMutation.isPending}
                data-testid="chat-input"
              />
              <Button
                type="submit"
                disabled={!message.trim() || sendMessageMutation.isPending}
                className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                data-testid="send-message"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-border">
              {quickActions.map((action) => (
                <Button
                  key={action.id}
                  onClick={() => handleQuickAction(action.message)}
                  variant="outline"
                  className="px-4 py-2 bg-secondary hover:bg-accent rounded-xl text-sm font-medium text-foreground transition-all duration-200 hover:scale-105 border-0"
                  disabled={sendMessageMutation.isPending}
                  data-testid={`quick-action-${action.id}`}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
