import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/50 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 rounded-lg flex items-center justify-center">
              <Mountain className="text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
              HopeRise
            </span>
          </div>
          
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Empowering individuals with AI-driven motivation and life guidance. 
            Rise above challenges, embrace hope, and unlock your potential.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="social-twitter">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="social-instagram">
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="social-youtube">
              <i className="fab fa-youtube text-xl"></i>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="social-linkedin">
              <i className="fab fa-linkedin text-xl"></i>
            </a>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors duration-200" data-testid="privacy-policy">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-200" data-testid="terms-service">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors duration-200" data-testid="contact-support">Contact Support</a>
            <span>© 2024 HopeRise. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
