import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const coreSkills = [
  { name: "Data Analysis", level: 90 },
  { name: "Dashboarding", level: 85 },
  { name: "Data Cleaning", level: 88 },
  { name: "Reporting", level: 82 }
];

const technicalSkills = [
  "Excel", "Power BI", "SQL", "Python", "Firebase", "Flutter", "DAX", "Django"
];

const softSkills = [
  "Communication", "Problem-Solving", "Detail-Oriented", "Team Collaboration", 
  "Critical Thinking", "Time Management"
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 right-10 w-80 h-80 bg-accent rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-teal rounded-full blur-3xl animate-float-delayed" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 w-16" />
                <span className="text-accent font-medium text-sm tracking-widest uppercase">Skills</span>
                <div className="h-px bg-gradient-to-l from-transparent via-accent to-transparent flex-1 w-16" />
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-poppins mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
              My <span className="text-accent">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive set of technical and analytical skills to deliver impactful data solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {/* Ensure all cards have uniform height */}
            {/* Core Skills */}
            <Card className="relative shadow-medium hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border-0 bg-card/50 backdrop-blur-sm animate-fade-in animation-delay-200 group h-full flex flex-col">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/50 to-teal/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-2xl">📊</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-center group-hover:text-accent transition-colors">
                    Core <span className="text-accent">Skills</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {coreSkills.map((skill, index) => (
                    <div key={skill.name} className="space-y-3 group/skill">
                      <div className="flex justify-between items-center">
                        <span className="font-medium group-hover/skill:text-accent transition-colors">{skill.name}</span>
                        <span className="text-accent font-semibold text-lg">{skill.level}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={skill.level} className="h-3 bg-muted/50" />
                        <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-teal/20 rounded-full opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </div>
            </Card>

            {/* Technical Skills */}
            <Card className="relative shadow-medium hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border-0 bg-card/50 backdrop-blur-sm animate-fade-in animation-delay-400 group h-full flex flex-col">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/50 to-pink-500/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-2xl">⚙️</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-center group-hover:text-accent transition-colors">
                    Technical <span className="text-accent">Tools</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {technicalSkills.map((skill, index) => (
                      <div 
                        key={skill} 
                        className="flex items-center p-3 bg-muted/30 rounded-xl hover:bg-accent/10 transition-all duration-300 hover:scale-105 group/item animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mr-4 group-hover/item:scale-125 transition-transform duration-300"></div>
                        <span className="font-medium group-hover/item:text-accent transition-colors">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Soft Skills */}
            <Card className="relative shadow-medium hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border-0 bg-card/50 backdrop-blur-sm animate-fade-in animation-delay-600 group h-full flex flex-col">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/50 to-emerald-500/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-2xl">🧠</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-center group-hover:text-accent transition-colors">
                    Soft <span className="text-accent">Skills</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {softSkills.map((skill, index) => (
                      <div 
                        key={skill} 
                        className="flex items-center p-3 bg-muted/30 rounded-xl hover:bg-accent/10 transition-all duration-300 hover:scale-105 group/item animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-accent to-teal rounded-full mr-4 group-hover/item:scale-125 transition-transform duration-300"></div>
                        <span className="font-medium group-hover/item:text-accent transition-colors">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>

          {/* Enhanced Additional Info */}
          <div className="mt-16 text-center animate-fade-in animation-delay-1000">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent via-teal to-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <Card className="relative bg-dark-surface border border-border/50 text-foreground shadow-card">
                <CardContent className="py-12">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-analytics-cyan/20 border border-analytics-cyan/30 rounded-full flex items-center justify-center">
                      <span className="text-4xl">🚀</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold mb-6 text-foreground">Always Learning</h3>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Continuously expanding my skill set in emerging data technologies, 
                    machine learning, and advanced analytics to stay ahead in the rapidly evolving data landscape.
                  </p>
                  <div className="flex justify-center space-x-4 mt-8">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-analytics-cyan rounded-full animate-pulse" />
                      <span className="text-muted-foreground text-sm">Learning</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-analytics-cyan rounded-full animate-pulse animation-delay-200" />
                      <span className="text-muted-foreground text-sm">Growing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-analytics-cyan rounded-full animate-pulse animation-delay-400" />
                      <span className="text-muted-foreground text-sm">Innovating</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}