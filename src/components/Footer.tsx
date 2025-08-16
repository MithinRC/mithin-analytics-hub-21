import { Linkedin, Mail, Github, ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/in/mithin-rc", icon: Linkedin },
  { name: "Email", href: "https://mail.google.com/mail/?view=cm&to=mithinchoodappa@gmail.com", icon: Mail },
  { name: "GitHub", href: "https://github.com/MithinRC", icon: Github },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-br from-primary via-navy to-primary text-primary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal rounded-full blur-3xl animate-float-delayed" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Enhanced Brand */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold font-poppins mb-2 bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
                  Mithin R C
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-accent to-teal rounded-full" />
              </div>
              <p className="text-primary-foreground/90 mb-8 max-w-md text-lg leading-relaxed">
                Passionate Data Analyst transforming complex data into actionable insights 
                that drive business growth and innovation.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => {
                  const IconComponent = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1 animate-fade-in"
                      aria-label={link.name}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <IconComponent className="h-6 w-6 transition-transform group-hover:scale-110" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Enhanced Quick Links */}
            <div>
              <h4 className="font-bold text-xl mb-6 flex items-center">
                <div className="w-1 h-6 bg-gradient-to-b from-accent to-teal rounded-full mr-3" />
                Quick Links
              </h4>
              <nav className="space-y-3">
                {navigation.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="block text-primary-foreground/80 hover:text-accent transition-all duration-300 hover:translate-x-2 font-medium animate-fade-in"
                    style={{ animationDelay: `${200 + (index * 50)}ms` }}
                  >
                    <span className="flex items-center group">
                      <span className="w-2 h-2 bg-accent/50 rounded-full mr-3 group-hover:bg-accent transition-colors" />
                      {item.name}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Enhanced Contact Info */}
            <div>
              <h4 className="font-bold text-xl mb-6 flex items-center">
                <div className="w-1 h-6 bg-gradient-to-b from-accent to-teal rounded-full mr-3" />
                Get In Touch
              </h4>
              <div className="space-y-4 text-primary-foreground/90">
                <div className="flex items-center group animate-fade-in animation-delay-400">
                  <Mail className="h-5 w-5 mr-3 text-accent group-hover:scale-110 transition-transform" />
                  <p className="group-hover:text-accent transition-colors">mithinchoodappa@gmail.com</p>
                </div>
                <div className="flex items-center group animate-fade-in animation-delay-500">
                  <Phone className="h-5 w-5 mr-3 text-accent group-hover:scale-110 transition-transform" />
                  <p className="group-hover:text-accent transition-colors">+91 6369586231</p>
                </div>
                <div className="flex items-center group animate-fade-in animation-delay-600">
                  <div className="w-5 h-5 mr-3 text-accent flex items-center justify-center">📍</div>
                  <p className="group-hover:text-accent transition-colors">Bangalore, India</p>
                </div>
              </div>
              
              {/* Status Badge */}
              <div className="mt-6 inline-flex items-center px-4 py-2 bg-green-500/20 rounded-full border border-green-500/30 animate-fade-in animation-delay-800">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Available for hire</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Bar */}
        <div className="border-t border-white/20 py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-primary-foreground/70 text-sm">
              © 2025 Mithin R C. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-primary-foreground/60 text-xs">
              <span>Built with ❤️ using React & TypeScript</span>
            </div>
          </div>
          
          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="sm"
            className="text-primary-foreground/80 hover:text-accent mt-4 md:mt-0 hover:bg-white/10 rounded-xl group transition-all duration-300 hover:scale-105"
          >
            <ArrowUp className="h-4 w-4 mr-2 group-hover:-translate-y-1 transition-transform" />
            Back to Top
          </Button>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-teal to-accent" />
    </footer>
  );
}