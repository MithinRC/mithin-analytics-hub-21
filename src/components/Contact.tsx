import { useState } from "react";
import { Mail, Phone, Linkedin, Send, MapPin, Loader2, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mithinchoodappa@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&to=mithinchoodappa@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6369586231",
    href: "tel:+916369586231"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://linkedin.com/in/mithin-rc"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "View my projects",
    href: "https://github.com/MithinRC"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bangalore, India",
    href: "#"
  }
];

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_ftuiiis";
const EMAILJS_TEMPLATE_ID = "template_0ym0s59";
const EMAILJS_PUBLIC_KEY = "LuF0eWx_BWFR2n1ct";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Mithin Choodappa",
          reply_to: formData.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for reaching out. I'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        title: "Failed to Send Message",
        description: "Please try again or contact me directly via email: mithinchoodappa@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 left-1/4 w-80 h-80 bg-accent rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-32 right-1/4 w-96 h-96 bg-teal rounded-full blur-3xl animate-float-delayed" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 w-16" />
                <span className="text-accent font-medium text-sm tracking-widest uppercase">Contact</span>
                <div className="h-px bg-gradient-to-l from-transparent via-accent to-transparent flex-1 w-16" />
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-poppins mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
              Get In <span className="text-accent">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to discuss your data analytics needs? Let's connect and explore how I can help transform your data into actionable insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Enhanced Contact Information */}
            <div className="space-y-8 animate-fade-in animation-delay-200">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-teal/20 rounded-2xl blur opacity-75" />
                <div className="relative bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 shadow-xl">
                  <h3 className="text-2xl font-bold mb-6 flex items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-accent to-teal rounded-full mr-4" />
                    Let's Start a Conversation
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    I'm always excited to discuss new opportunities and challenges in data analytics. 
                    Whether you need help with dashboards, database optimization, or custom analytics solutions, 
                    I'm here to help.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative group animate-fade-in"
                      style={{ animationDelay: `${300 + (index * 100)}ms` }}
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-teal/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center p-6 bg-card/70 backdrop-blur-sm rounded-2xl border border-border/50 shadow-medium hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                        <div className="p-4 bg-gradient-to-br from-accent/20 to-teal/20 rounded-2xl mr-6 group-hover:from-accent group-hover:to-teal group-hover:text-white transition-all duration-300 group-hover:scale-110">
                          <IconComponent className="h-7 w-7 text-accent group-hover:text-white transition-colors duration-300" />
                        </div>
                        <div>
                          <div className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors">{info.label}</div>
                          <div className="text-muted-foreground font-medium">{info.value}</div>
                        </div>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-accent text-xl">→</span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Enhanced Availability */}
              <div className="relative group animate-fade-in animation-delay-800">
                <div className="absolute -inset-1 bg-gradient-to-r from-accent via-teal to-accent rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
                <Card className="relative bg-gradient-accent text-white border-0">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                        <span className="text-2xl">⚡</span>
                      </div>
                      <h4 className="font-bold text-xl">Availability</h4>
                    </div>
                    <p className="opacity-90 text-lg leading-relaxed">
                      Currently available for freelance projects and full-time opportunities. 
                      Response time: Within 24 hours.
                    </p>
                    <div className="flex items-center mt-4 space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-sm opacity-80">Active & Ready</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Enhanced Contact Form */}
            <div className="animate-fade-in animation-delay-400">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-teal/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Card className="relative shadow-glow bg-card/50 backdrop-blur-sm border-0">
                  <CardHeader className="pb-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent to-teal rounded-xl flex items-center justify-center mr-4">
                        <Send className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-2xl font-bold">Send a Message</CardTitle>
                    </div>
                    <p className="text-muted-foreground">Fill out the form below and I'll get back to you as soon as possible.</p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-foreground flex items-center">
                          <span className="w-2 h-2 bg-accent rounded-full mr-2" />
                          Your Name
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          className="h-12 bg-background/50 backdrop-blur-sm border-border/50 focus:border-accent transition-colors"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-foreground flex items-center">
                          <span className="w-2 h-2 bg-accent rounded-full mr-2" />
                          Email Address
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email address"
                          required
                          className="h-12 bg-background/50 backdrop-blur-sm border-border/50 focus:border-accent transition-colors"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-foreground flex items-center">
                          <span className="w-2 h-2 bg-accent rounded-full mr-2" />
                          Message
                        </label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project or requirements..."
                          required
                          rows={6}
                          className="resize-none bg-background/50 backdrop-blur-sm border-border/50 focus:border-accent transition-colors"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-accent to-teal hover:from-teal hover:to-accent text-white font-semibold disabled:opacity-50 h-14 rounded-xl shadow-lg hover:shadow-glow transition-all duration-300 hover:scale-105"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="mr-3 h-5 w-5" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}