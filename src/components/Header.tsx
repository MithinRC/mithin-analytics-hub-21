import { useState, useEffect } from "react";
import { Menu, X, Mail, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import dataAnalystImage from "@/assets/data-analyst-professional.jpg";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent | null, href: string) => {
    if (e) e.preventDefault();
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-dark-surface/95 backdrop-blur-xl border-b border-border/50 shadow-card' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Professional Logo */}
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-neon group-hover:scale-110 transition-transform duration-300 border-2 border-gradient-primary">
                <img 
                  src={dataAnalystImage} 
                  alt="Professional Data Analyst" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-primary rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-neon-cyan">
                Mithin R C
              </h1>
              <p className="text-xs text-muted-foreground font-medium">Data Analyst</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-card/30 backdrop-blur-lg rounded-2xl px-6 py-3 border border-border/30">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="relative px-4 py-2 text-sm font-medium text-foreground hover:text-analytics-cyan transition-all duration-300 group"
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-analytics-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Button 
              onClick={() => scrollToSection(null, "#contact")}
              className="bg-gradient-primary hover:bg-gradient-accent text-white font-semibold px-6 py-2 rounded-xl shadow-neon transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-4 h-4 mr-2" />
              Hire Me
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-foreground hover:text-analytics-cyan hover:bg-analytics-cyan/10 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-dark-surface/95 backdrop-blur-xl border-b border-border/50 shadow-floating"
            style={{ transform: 'translateY(0)' }}
          >
            <nav className="px-4 py-6 space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    scrollToSection(e, item.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block px-4 py-3 text-base font-medium text-foreground hover:text-analytics-cyan hover:bg-analytics-cyan/10 transition-all duration-300 border-l-2 border-transparent hover:border-analytics-cyan"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            <div className="px-4 py-3 border-t border-border/50">
              <Button 
                onClick={() => {
                  scrollToSection(null, "#contact");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-primary hover:bg-gradient-accent text-white font-semibold py-3 rounded-xl shadow-neon transition-all duration-300"
              >
                <Mail className="w-4 h-4 mr-2" />
                Hire Me
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}