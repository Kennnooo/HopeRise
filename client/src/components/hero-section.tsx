import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function HeroSection() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const queryClient = useQueryClient();
  const { data: quote, refetch, isLoading } = useQuery<{text: string, author: string}>({
    queryKey: ["/api/daily-quote"],
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRefreshQuote = async () => {
    setIsRefreshing(true);
    try {
      // Invalidate the cache to force a fresh fetch
      await queryClient.invalidateQueries({ queryKey: ["/api/daily-quote"] });
      // Then refetch
      await refetch();
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 gradient-bg opacity-20"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-float">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
            Rise with Hope
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Your AI companion for unlimited motivation, life guidance, and daily inspiration. 
            Transform your mindset, one conversation at a time.
          </p>
        </div>

        {/* Daily Inspiration Quote */}
        <Card className="glass-effect rounded-3xl p-8 md:p-12 mb-12 max-w-4xl mx-auto transform hover:scale-105 transition-all duration-300 animate-pulse-glow border-0">
          <CardContent className="p-0">
            <div className="flex items-center justify-center mb-6">
              <span className="text-3xl text-primary mr-4">"</span>
              <h2 className="text-2xl font-semibold text-foreground">Daily Inspiration</h2>
              <span className="text-3xl text-primary ml-4">"</span>
            </div>
            
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-8 bg-muted rounded mb-4"></div>
                <div className="h-6 bg-muted rounded w-1/2 mx-auto mb-8"></div>
                <div className="h-10 bg-muted rounded w-40 mx-auto"></div>
              </div>
            ) : (
              <>
                <blockquote className="text-xl md:text-2xl text-foreground font-medium mb-6 leading-relaxed">
                  "{quote?.text || 'The only way to do great work is to love what you do.'}"
                </blockquote>
                
                <cite className="text-muted-foreground text-lg mb-8 block">
                  — {quote?.author || 'Steve Jobs'}
                </cite>
                
                <Button
                  onClick={handleRefreshQuote}
                  disabled={isLoading || isRefreshing}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-75 disabled:cursor-not-allowed disabled:transform-none"
                  data-testid="refresh-quote"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${(isLoading || isRefreshing) ? 'animate-spin' : ''}`} />
                  {isRefreshing ? 'Loading...' : 'New Inspiration'}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            onClick={() => scrollToSection("feelings")}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg font-semibold"
            data-testid="button-feelings"
          >
            <Heart className="w-5 h-5 mr-2" />
            Share Your Feelings
          </Button>
          <Button
            onClick={() => scrollToSection("chat")}
            variant="outline"
            className="px-8 py-4 glass-effect text-foreground rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg font-semibold border-0"
            data-testid="button-chat"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start AI Chat
          </Button>
        </div>
      </div>
    </section>
  );
}
