import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { FeelingsSection } from "@/components/feelings-section";
import { ChatSection } from "@/components/chat-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <FeelingsSection />
      <ChatSection />
      <Footer />
    </div>
  );
}
