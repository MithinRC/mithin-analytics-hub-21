import { BarChart3, Database, PieChart, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: BarChart3,
    title: "Data Visualization & Reporting",
    description: "Transform complex data into clear, actionable insights through interactive dashboards and comprehensive reports.",
    features: ["Interactive Dashboards", "Custom Reports", "Data Storytelling", "Executive Summaries"],
    color: "bg-blue-500"
  },
  {
    icon: PieChart,
    title: "Dashboard Development",
    description: "Build powerful Power BI and Excel dashboards that help you monitor KPIs and make data-driven decisions.",
    features: ["Power BI Dashboards", "Excel Analytics", "Real-time Monitoring", "Mobile Responsive"],
    color: "bg-green-500"
  },
  {
    icon: Database,
    title: "SQL Database Projects",
    description: "Design efficient database structures and write optimized queries for data extraction and analysis.",
    features: ["Database Design", "Query Optimization", "Data Migration", "Performance Tuning"],
    color: "bg-purple-500"
  },
  {
    icon: Settings,
    title: "Custom Analytics Solutions",
    description: "Develop tailored analytics solutions that address your specific business challenges and objectives.",
    features: ["Business Intelligence", "Predictive Analytics", "Process Automation", "Data Integration"],
    color: "bg-orange-500"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-1/3 w-72 h-72 bg-accent rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-teal rounded-full blur-3xl animate-float-delayed" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 w-16" />
                <span className="text-accent font-medium text-sm tracking-widest uppercase">Services</span>
                <div className="h-px bg-gradient-to-l from-transparent via-accent to-transparent flex-1 w-16" />
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-poppins mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
              My <span className="text-accent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive data analytics services to help your business unlock the power of data
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={index} 
                  className="relative group hover:shadow-glow transition-all duration-500 border-0 shadow-medium hover:-translate-y-2 bg-card/50 backdrop-blur-sm animate-fade-in overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Gradient border effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-teal/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative bg-card rounded-2xl">
                    <CardHeader className="pb-6">
                      <div className="flex items-center mb-6">
                        <div className={`p-5 rounded-2xl ${service.color} text-white mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="h-10 w-10" />
                        </div>
                        <CardTitle className="text-2xl font-bold group-hover:text-accent transition-colors duration-300 leading-tight">
                          {service.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-8">
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {service.description}
                      </p>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center">
                          <div className="w-1 h-6 bg-gradient-to-b from-accent to-teal rounded-full mr-3" />
                          Key Features:
                        </h4>
                        <ul className="space-y-3">
                          {service.features.map((feature, featureIndex) => (
                            <li 
                              key={featureIndex} 
                              className="flex items-center text-muted-foreground hover:text-accent transition-colors group/item animate-fade-in"
                              style={{ animationDelay: `${(index * 200) + (featureIndex * 100)}ms` }}
                            >
                              <div className="w-3 h-3 bg-gradient-to-r from-accent to-teal rounded-full mr-4 group-hover/item:scale-125 transition-transform duration-300"></div>
                              <span className="font-medium">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </div>

                  {/* Hover particles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-accent/50 rounded-full animate-float-particle"
                        style={{
                          left: `${25 + Math.random() * 50}%`,
                          top: `${25 + Math.random() * 50}%`,
                          animationDelay: `${Math.random() * 4}s`,
                          animationDuration: `${4 + Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Enhanced Bottom CTA */}
          <div className="mt-20 text-center animate-fade-in animation-delay-1000">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent via-teal to-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <Card className="relative bg-gradient-accent text-white shadow-glow border-0">
                <CardContent className="py-16">
                  <div className="flex items-center justify-center mb-8">
                    <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <span className="text-5xl">🚀</span>
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold mb-6">Ready to Transform Your Data?</h3>
                  <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Let's discuss how I can help you unlock insights from your data and drive your business forward.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button className="group px-10 py-4 bg-white text-accent font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                      <span className="flex items-center">
                        Get Free Consultation
                        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </button>
                    <button className="group px-10 py-4 border-2 border-white text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                      <span className="flex items-center">
                        View Portfolio
                        <span className="ml-2 group-hover:translate-x-1 transition-transform">🔍</span>
                      </span>
                    </button>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-10 right-10 w-4 h-4 bg-white/20 rounded-full animate-float" />
                  <div className="absolute bottom-10 left-10 w-6 h-6 bg-white/20 rounded-full animate-float-delayed" />
                  <div className="absolute top-1/2 left-8 w-3 h-3 bg-white/20 rounded-full animate-float-slow" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}