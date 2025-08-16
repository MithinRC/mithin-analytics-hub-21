import { ExternalLink, Github, Database, BarChart3, Calculator, Smartphone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Library Management System",
    description: "Track book availability, status, and pricing using automated queries and dashboards.",
    icon: Database,
    tools: ["SQL", "Database Design", "Query Optimization"],
    category: "Database",
    color: "bg-blue-500",
    githubUrl: "https://github.com/MithinRC/Library-Management-Subsystem",
    viewUrl: "https://github.com/MithinRC/Library-Management-Subsystem"
  },
  {
    id: 2,
    title: "Electric Vehicle Analytics Dashboard",
    description: "Interactive Power BI dashboard analyzing Electric Vehicle (EV) adoption trends across states, manufacturers, and models — includes KPIs, CAFV eligibility, and regional insights.",
    icon: BarChart3,
    tools: ["Power BI", "DAX", "Data Visualization"],
    category: "Analytics",
    color: "bg-green-500",
    githubUrl: "https://github.com/MithinRC/Electric-Vehicle-Analysis",
    viewUrl: "https://github.com/MithinRC/Electric-Vehicle-Analysis"
  },
  {
    id: 3,
    title: "Personal Finance Dashboard",
    description: "Monthly budget, trends, and transaction logs visualized interactively.",
    icon: Calculator,
    tools: ["Excel", "Pivot Tables", "Charts"],
    category: "Finance",
    color: "bg-purple-500",
    githubUrl: "https://github.com/MithinRC/Personal-Financial-Dashboard",
    viewUrl: "https://1drv.ms/x/c/d65016be5a2cc144/EfCfgmHIMpFFqYW41jTikjIBEGG3HegJMYSQ5wuDm9vbww?e=aA7lGJ&nav=MTVfezlGQjRDQzlFLTJBRDctNDRGRi05Qjk3LUU3N0U4NEEyODhGMX0"
  },
  {
    id: 4,
    title: "Linkup - Community Service App",
    description: "Flutter + Django-based app to connect customers with local laborers for services.",
    icon: Smartphone,
    tools: ["Flutter", "Django", "Firebase"],
    category: "Mobile App",
    color: "bg-orange-500",
    githubUrl: "https://github.com/MithinRC/LinkUp---Community-Service-Mobile-Application",
    viewUrl: "https://github.com/MithinRC/LinkUp---Community-Service-Mobile-Application"
  },
  {
    id: 5,
    title: "AgroGuard - AI Animal Detection",
    description: "A real-time alert system using Flutter and Firebase for crop and wildlife safety.",
    icon: Shield,
    tools: ["Flutter", "Firebase", "AI/ML"],
    category: "IoT/AI",
    color: "bg-red-500",
    githubUrl: "https://github.com/MithinRC/AgroGuard-Crop-Protection-Using-AI-to-Detect-and-Deter-Animals",
    viewUrl: "https://github.com/MithinRC/AgroGuard-Crop-Protection-Using-AI-to-Detect-and-Deter-Animals"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-teal rounded-full blur-3xl animate-float" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 w-16" />
                <span className="text-accent font-medium text-sm tracking-widest uppercase">Projects</span>
                <div className="h-px bg-gradient-to-l from-transparent via-accent to-transparent flex-1 w-16" />
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-poppins mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A showcase of data-driven solutions and applications I've built to solve real-world problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <Card 
                  key={project.id} 
                  className="relative group hover:shadow-glow transition-all duration-500 hover:-translate-y-3 border-0 shadow-medium bg-card/50 backdrop-blur-sm animate-fade-in overflow-hidden"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Gradient border effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-teal/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative bg-card rounded-2xl">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-6">
                        <div className={`p-4 rounded-2xl ${project.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs border-accent/30 text-accent bg-accent/10 font-medium px-3 py-1"
                        >
                          {project.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold group-hover:text-accent transition-colors duration-300 leading-tight">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <p className="text-muted-foreground leading-relaxed text-base">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool, toolIndex) => (
                          <Badge 
                            key={tool} 
                            variant="secondary" 
                            className="text-xs px-3 py-1 hover:bg-accent hover:text-accent-foreground transition-all duration-300 cursor-default hover:scale-105 animate-fade-in"
                            style={{ animationDelay: `${(index * 150) + (toolIndex * 50)}ms` }}
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => project.viewUrl && window.open(project.viewUrl, "_blank")}
                          disabled={!project.viewUrl}
                          className="flex-1 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => project.githubUrl && window.open(project.githubUrl, "_blank")}
                          disabled={!project.githubUrl}
                          className="hover:bg-accent/10 hover:text-accent transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Github className="h-5 w-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>

                  {/* Hover particles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-accent/50 rounded-full animate-float-particle"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${Math.random() * 3}s`,
                          animationDuration: `${3 + Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Enhanced Call to Action */}
          <div className="text-center mt-16 animate-fade-in animation-delay-1000">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-teal rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-teal rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-2xl">🔍</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                  Interested in seeing more of my work?
                </h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Explore my complete portfolio and discover how I solve complex data challenges.
                </p>
                <Button 
                  size="lg" 
                  onClick={() => window.open("https://github.com/MithinRC?tab=repositories", "_blank")}
                  className="bg-gradient-to-r from-accent to-teal hover:from-teal hover:to-accent text-white font-semibold shadow-lg hover:shadow-glow transition-all duration-300 hover:scale-105 px-8 py-3"
                >
                  View All Projects
                  <ExternalLink className="ml-3 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}