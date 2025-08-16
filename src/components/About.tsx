export function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl animate-float-delayed" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 w-16" />
                <span className="text-accent font-medium text-sm tracking-widest uppercase">About</span>
                <div className="h-px bg-gradient-to-l from-transparent via-accent to-transparent flex-1 w-16" />
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-poppins mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
              About <span className="text-accent">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate about transforming raw data into meaningful insights that drive business decisions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Enhanced Profile Section */}
            <div className="relative animate-fade-in animation-delay-200">
              <div className="relative group -translate-y-48">
                {/* Main Profile Card */}
                <div className="relative aspect-square bg-gradient-accent rounded-3xl shadow-glow max-w-md mx-auto flex items-center justify-center overflow-hidden border border-white/10 backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-transparent to-teal/20" />
                  
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img 
                      src="https://i.postimg.cc/435Qj9Q8/Chat-GPT-Image-Aug-4-2025-12-27-52-PM.png" 
                      alt="Background" 
                      className="w-full h-full object-cover object-top rounded-3xl"
                    />
                  </div>
                </div>
                
                {/* Floating Icon */}
                <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-gradient-to-br from-accent to-teal rounded-full flex items-center justify-center shadow-2xl animate-float border-4 border-background group-hover:scale-110 transition-transform duration-500">
                  <img 
                    src="/src/assets/data-analyst-icon.jpg" 
                    alt="Data Analytics" 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced Content */}
            <div className="space-y-8 animate-fade-in animation-delay-400">
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-teal/20 rounded-2xl blur opacity-75" />
                  <div className="relative bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 shadow-xl">
                    <h3 className="text-2xl font-bold mb-4 flex items-center">
                      <div className="w-1 h-8 bg-gradient-to-b from-accent to-teal rounded-full mr-4" />
                      Who I Am
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Mithin R C is a result-driven and certified Data Analyst with practical skills in Excel, SQL, Python, Power BI, and dashboarding. With hands-on project experience and an internship in AI research from Taiwan, he thrives on translating data into meaningful strategies.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Education Card */}
                  <div className="bg-card/70 backdrop-blur-sm p-6 rounded-2xl border border-border/50 shadow-medium hover:shadow-glow transition-all duration-300 hover:-translate-y-1 group">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold group-hover:text-accent transition-colors">Education</h3>
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-lg">🎓</span>
                      </div>
                    </div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">B.E. Computer Science and Engineering</h4>
                    <p className="text-accent font-medium">Paavai Engineering College</p>
                    <p className="text-muted-foreground">Class of 2025</p>
                  </div>

                  {/* Certification Card */}
                  <div className="bg-card/70 backdrop-blur-sm p-6 rounded-2xl border border-border/50 shadow-medium hover:shadow-glow transition-all duration-300 hover:-translate-y-1 group">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold group-hover:text-accent transition-colors">Certifications</h3>
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-lg">🏆</span>
                      </div>
                    </div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">Data Analyst Certification</h4>
                    <p className="text-accent font-medium">Besant Technologies, Bangalore</p>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 pt-6">
                  {[
                    { number: "2025", label: "Graduate", icon: "🎯", color: "from-purple-500 to-purple-600" },
                    { number: "1+", label: "Year Experience", icon: "⚡", color: "from-orange-500 to-orange-600" },
                    { number: "5+", label: "Technologies", icon: "🚀", color: "from-cyan-500 to-cyan-600" }
                  ].map((stat, index) => (
                    <div key={index} className="group">
                      <div className="bg-card/70 backdrop-blur-sm p-4 rounded-2xl border border-border/50 text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                        <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                          <span className="text-white font-bold text-lg">{stat.icon}</span>
                        </div>
                        <div className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                        <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}