import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Bot } from "lucide-react";

const moods = [
  { id: "happy", label: "Happy", icon: "😊", color: "text-amber-500" },
  { id: "sad", label: "Sad", icon: "😢", color: "text-blue-500" },
  { id: "anxious", label: "Anxious", icon: "😰", color: "text-orange-500" },
  { id: "motivated", label: "Motivated", icon: "🔥", color: "text-red-500" },
];

export function FeelingsSection() {
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [feelingText, setFeelingText] = useState("");
  const [aiResponse, setAiResponse] = useState<any>(null);
  const { toast } = useToast();

  const motivationMutation = useMutation({
    mutationFn: async (data: { mood: string; description: string }) => {
      const response = await apiRequest("POST", "/api/motivation", data);
      return response.json();
    },
    onSuccess: (data) => {
      setAiResponse(data);
      toast({
        title: "Motivation Generated!",
        description: "Your personalized motivation is ready below.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate motivation",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMood || !feelingText.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select a mood and describe your feelings.",
        variant: "destructive",
      });
      return;
    }

    motivationMutation.mutate({
      mood: selectedMood,
      description: feelingText,
    });
  };

  return (
    <section id="feelings" className="py-20 bg-secondary/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-amber-500 bg-clip-text text-transparent">
            How Are You Feeling?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Share your current state of mind and receive personalized motivation and guidance from our AI companion.
          </p>
        </div>

        <Card className="glass-effect rounded-3xl p-8 md:p-12 border-0">
          <CardContent className="p-0">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Mood Selection */}
              <div>
                <label className="block text-lg font-semibold mb-4 text-foreground">
                  Select your current mood:
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {moods.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setSelectedMood(mood.id)}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 text-center hover:scale-105 ${
                        selectedMood === mood.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary"
                      }`}
                      data-testid={`mood-${mood.id}`}
                    >
                      <div className={`text-3xl mb-2 ${mood.color}`}>
                        {mood.icon}
                      </div>
                      <div className="text-sm font-medium text-foreground">
                        {mood.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feeling Description */}
              <div>
                <label htmlFor="feelingText" className="block text-lg font-semibold mb-4 text-foreground">
                  Tell us more about how you're feeling:
                </label>
                <Textarea
                  id="feelingText"
                  value={feelingText}
                  onChange={(e) => setFeelingText(e.target.value)}
                  rows={6}
                  placeholder="I'm feeling overwhelmed with work lately and could use some motivation to keep going..."
                  className="w-full px-6 py-4 bg-input border border-border rounded-2xl text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent resize-none transition-all duration-200"
                  data-testid="feeling-text"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  disabled={motivationMutation.isPending}
                  className="px-12 py-4 bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-700 hover:to-amber-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg font-semibold"
                  data-testid="submit-feelings"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  {motivationMutation.isPending ? "Generating..." : "Get Personalized Motivation"}
                </Button>
              </div>
            </form>

            {/* AI Response Area */}
            {aiResponse && (
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-2xl border border-border" data-testid="ai-response">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-500 rounded-full flex items-center justify-center">
                    <Bot className="text-white w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Your Personalized Motivation:</h3>
                    <p className="text-foreground leading-relaxed" data-testid="ai-response-content">
                      {aiResponse.response}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
