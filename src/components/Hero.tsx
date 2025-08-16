import { ArrowRight, Eye, Mail, Sparkles, TrendingUp, Database, Code2, Brain, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadResume = () => {
    // Open Google Drive resume link
    window.open("https://drive.google.com/file/d/1j6bMYfp9QOwI79YeH3BqwDqcw9uwTvsP/view?usp=drive_link", "_blank");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ultra Modern Background with Mesh Gradient */}
      <div className="absolute inset-0">
        {/* Base Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        
        {/* Professional Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-tl from-data-blue/10 via-transparent to-analytics-cyan/10" />
        
        {/* Professional Data Visualization Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-data-blue rounded-full mix-blend-multiply filter blur-xl animate-blob" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-analytics-cyan rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-chart-purple rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000" />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-white/20 rounded-full animate-float-particle`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        {/* Neural Network Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 400">
            <defs>
              <pattern id="neural" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <circle cx="25" cy="25" r="1" fill="currentColor" className="text-white animate-pulse">
                  <animate attributeName="r" values="1;2;1" dur="3s" repeatCount="indefinite" />
                </circle>
                <line x1="25" y1="25" x2="45" y2="15" stroke="currentColor" strokeWidth="0.5" className="text-white/30" />
                <line x1="25" y1="25" x2="35" y2="45" stroke="currentColor" strokeWidth="0.5" className="text-white/30" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#neural)" />
          </svg>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="space-y-12 animate-fade-in animation-delay-200">
              {/* Enhanced Typography */}
              <div className="space-y-8 mt-24">
                {/* Removed header text */}
                
                <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold font-poppins text-white leading-tight">
                  <span className="inline-block animate-slide-up bg-gradient-data bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 cursor-default">
                    Mithin R C
                  </span>
                </h1>
                
                {/* Professional Value Proposition */}
                <div className="space-y-6">
                  <h2 className="text-2xl md:text-4xl text-gray-200 font-light leading-relaxed">
                    <span className="inline-block animate-slide-up animation-delay-200">Transforming Raw Data into</span>
                  </h2>
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-primary rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                    <div className="relative bg-card/20 backdrop-blur-sm px-6 py-4 rounded-lg border border-white/10">
                      <span className="text-xl md:text-2xl font-semibold bg-gradient-data bg-clip-text text-transparent">
                        📊 Actionable Business Insights
                      </span>
                    </div>
                  </div>
                  <p className="text-lg text-gray-300 font-medium">
                    Fresher Data Analyst • SQL Expert • Python Enthusiast • Dashboard Creator
                  </p>
                </div>
              </div>

              {/* Professional Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection("#projects")}
                  className="relative bg-gradient-primary hover:bg-gradient-accent text-white font-semibold group shadow-floating border-0 h-16 px-10 rounded-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center">
                    <TrendingUp className="mr-3 h-5 w-5" />
                    <span>View Data Projects</span>
                    <ArrowRight className="ml-3 h-5 w-5 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                  </div>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={downloadResume}
                  className="border-2 border-analytics-cyan/50 text-white hover:bg-analytics-cyan/10 backdrop-blur-sm font-semibold h-16 px-10 rounded-2xl hover:border-analytics-cyan hover:text-analytics-cyan transition-all duration-300 hover:shadow-glow group"
                >
                  <Eye className="mr-3 h-5 w-5 group-hover:animate-bounce" />
                  View Resume
                </Button>
              </div>

              {/* Professional Contact CTA */}
              <div className="pt-4">
                <Button 
                  variant="link" 
                  onClick={() => scrollToSection("#contact")}
                  className="text-white/80 hover:text-analytics-cyan font-medium p-0 h-auto group text-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/10 rounded-full group-hover:bg-analytics-cyan/20 transition-colors">
                      <Mail className="h-4 w-4" />
                    </div>
                    <span>Ready to discuss data opportunities?</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Content - Ultra Modern Floating Dashboard */}
          <div className="hidden lg:block relative">
            <div className="space-y-6 animate-fade-in animation-delay-400">
              {/* Professional Data Analytics Dashboard */}
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-data rounded-3xl blur-xl opacity-60 animate-pulse" />
                <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-2 border border-white/20 shadow-floating scale-90">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-bold text-xl flex items-center">
                      <Database className="w-5 h-5 mr-2 text-analytics-cyan" />
                      Skills Analytics
                    </h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-success-green rounded-full animate-pulse" />
                      <div className="w-3 h-3 bg-warning-orange rounded-full animate-pulse animation-delay-200" />
                      <div className="w-3 h-3 bg-chart-purple rounded-full animate-pulse animation-delay-400" />
                    </div>
                  </div>
                  
                  {/* Professional Data Metrics */}
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-data-blue mb-1 group-hover:scale-110 transition-transform">5+</div>
                      <div className="text-xs text-white/70">Data Projects</div>
                      <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                        <div className="bg-data-blue h-1 rounded-full w-4/5 animate-pulse" />
                      </div>
                    </div>
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-analytics-cyan mb-1 group-hover:scale-110 transition-transform">8+</div>
                      <div className="text-xs text-white/70">Tech Tools</div>
                      <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                        <div className="bg-analytics-cyan h-1 rounded-full w-5/6 animate-pulse animation-delay-200" />
                      </div>
                    </div>
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-chart-purple mb-1 group-hover:scale-110 transition-transform">100%</div>
                      <div className="text-xs text-white/70">Commitment</div>
                      <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                        <div className="bg-chart-purple h-1 rounded-full w-full animate-pulse animation-delay-400" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Skill Proficiency Chart */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm flex items-center">
                        <Database className="w-4 h-4 mr-2 text-data-blue" />
                        SQL & Database
                      </span>
                      <span className="text-data-blue font-semibold">95%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm flex items-center">
                        <Code2 className="w-4 h-4 mr-2 text-analytics-cyan" />
                        Python & Excel
                      </span>
                      <span className="text-analytics-cyan font-semibold">90%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm flex items-center">
                        <Brain className="w-4 h-4 mr-2 text-chart-purple" />
                        Data Analysis
                      </span>
                      <span className="text-chart-purple font-semibold">92%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-success-green" />
                        Visualization
                      </span>
                      <span className="text-success-green font-semibold">88%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="relative ml-12 animate-float-slow">
                <div className="absolute -inset-2 bg-gradient-to-r from-success-green to-warning-orange rounded-2xl blur opacity-75" />
                <div className="relative bg-gradient-to-r from-success-green to-warning-orange rounded-2xl p-2 shadow-glow">
                  <div className="text-center">
                    <div className="text-4xl mb-2 animate-bounce">📊</div>
                    <div className="text-white font-bold text-sm">Fresh Graduate</div>
                    <div className="text-white/90 text-xs">Ready to Excel</div>
                  </div>
                </div>
              </div>

              {/* Professional Quality Indicator */}
              <div className="relative -ml-8 animate-float-delayed">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-card">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-primary rounded-full">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Fast Learner</div>
                      <div className="text-white/70 text-xs">Problem Solver</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-3 group cursor-pointer" onClick={() => scrollToSection("#about")}>
          <div className="text-white/60 text-xs font-medium tracking-wide uppercase group-hover:text-analytics-cyan transition-colors">Explore Portfolio</div>
          <div className="relative">
            <div className="w-8 h-12 border-2 border-white/30 rounded-full backdrop-blur-sm group-hover:border-analytics-cyan transition-colors">
              <div className="w-1 h-3 bg-gradient-data rounded-full mt-2 mx-auto animate-bounce" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-analytics-cyan/20 to-transparent rounded-full blur-sm group-hover:from-analytics-cyan/40 transition-colors" />
          </div>
        </div>
      </div>
    </section>
  );
}