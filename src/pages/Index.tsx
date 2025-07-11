import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  ChevronDown, 
  Sparkles, 
  Zap, 
  Eye, 
  Users, 
  Target, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter,
  ArrowRight,
  Star,
  Palette,
  Code,
  Lightbulb,
  Rocket,
  Globe
} from "lucide-react";
import founderHero from "@/assets/founder-hero.jpg";
import templatesShowcase from "@/assets/templates-showcase.jpg";
import techBg from "@/assets/tech-bg.jpg";

const Index = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-space relative overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-glass-border/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold gradient-text">Neonfolio</div>
            <div className="hidden md:flex items-center space-x-8">
              {["About", "Showcase", "Vision", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-foreground/80 hover:text-neon-blue transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </div>
            <Button variant="neon" size="sm">Hire Me</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with parallax effect */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${techBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        />
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="floating absolute top-1/4 left-1/4 w-4 h-4 bg-neon-blue rounded-full blur-sm opacity-60" />
          <div className="floating-delayed absolute top-3/4 right-1/4 w-6 h-6 bg-neon-pink rounded-full blur-sm opacity-40" />
          <div className="floating absolute bottom-1/4 left-1/3 w-3 h-3 bg-neon-purple rounded-full blur-sm opacity-50" />
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8 animate-on-scroll in-view">
              <div className="space-y-4">
                <Badge variant="secondary" className="glass-card text-neon-blue">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Neonfolio Founder
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="gradient-text">Building</span> the Future of{" "}
                  <span className="text-neon-pink">Digital Portfolios</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Founding a revolutionary startup that's reimagining portfolio experiences through 
                  cutting-edge design and immersive technology. Join me on this journey to transform 
                  digital presence.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" onClick={() => scrollToSection("showcase")}>
                  Explore Templates <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="glass" size="xl" onClick={() => scrollToSection("contact")}>
                  Hire Me <Mail className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                {[Github, Linkedin, Twitter].map((Icon, index) => (
                  <div key={index} className="glass-card-hover p-3 rounded-full cursor-pointer">
                    <Icon className="w-5 h-5 text-neon-blue" />
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-on-scroll in-view">
              <div className="relative glass-card p-6 neon-glow-blue">
                <img 
                  src={founderHero} 
                  alt="Neonfolio Founder" 
                  className="w-full h-auto rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-lg" />
              </div>
              {/* Floating stats */}
              <div className="absolute -top-4 -right-4 glass-card p-4 floating">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-blue">25+</div>
                  <div className="text-sm text-muted-foreground">Templates Designed</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card p-4 floating-delayed">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-pink">2024</div>
                  <div className="text-sm text-muted-foreground">Founded</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-neon-blue" />
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6 animate-on-scroll">
              <h2 className="text-4xl lg:text-5xl font-bold">
                About <span className="gradient-text">The Founder</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                I'm a passionate entrepreneur and designer who saw a gap in the portfolio template market. 
                After years of creating custom portfolio designs for clients, I realized the need for 
                premium, futuristic templates that truly stand out. That's how Neonfolio was born in 2024 - 
                a startup dedicated to revolutionizing digital portfolios.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Palette, title: "Design Excellence", desc: "Crafting visually stunning interfaces that captivate and inspire" },
                { icon: Code, title: "Technical Innovation", desc: "Pushing the boundaries of what's possible with modern web technology" },
                { icon: Lightbulb, title: "Creative Vision", desc: "Transforming ideas into immersive digital experiences" }
              ].map((item, index) => (
                <Card key={index} className="glass-card-hover animate-on-scroll p-6">
                  <CardContent className="p-0 text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto neon-glow-blue">
                      <item.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold">
              <span className="gradient-text">Premium Templates</span> Showcase
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our collection of cutting-edge portfolio templates that blend artistry with technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-on-scroll">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold">Revolutionary Design System</h3>
                <p className="text-lg text-muted-foreground">
                  Each template is crafted with meticulous attention to detail, featuring glassmorphism effects, 
                  neon accents, and fluid animations that create truly immersive experiences.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Dark-themed glassmorphism aesthetics",
                  "Responsive design for all devices",
                  "Advanced micro-interactions",
                  "Customizable neon color schemes",
                  "Performance-optimized animations"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-neon-blue rounded-full neon-glow-blue" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button variant="neon" size="lg">
                View All Templates <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="relative animate-on-scroll">
              <div className="glass-card p-6 neon-glow-purple">
                <img 
                  src={templatesShowcase} 
                  alt="Neonfolio Templates" 
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Neonfolio Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Why Choose <span className="gradient-text">Neonfolio?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Eye, title: "Future-Ready Design", desc: "Stay ahead with cutting-edge aesthetics" },
              { icon: Zap, title: "Lightning Fast", desc: "Optimized for peak performance" },
              { icon: Users, title: "User-Centric", desc: "Designed for maximum engagement" },
              { icon: Target, title: "Conversion Focused", desc: "Turn visitors into opportunities" }
            ].map((item, index) => (
              <Card key={index} className="glass-card-hover animate-on-scroll text-center p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto neon-glow-pink">
                    <item.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Client <span className="gradient-text">Testimonials</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Chen", role: "UX Designer", company: "TechFlow", rating: 5, text: "Working with the Neonfolio founder was incredible. The early templates showcase such innovative thinking and design excellence." },
              { name: "Marcus Rodriguez", role: "Creative Director", company: "Digital Dreams", rating: 5, text: "As an early collaborator, I've seen the vision come to life. The attention to detail and future-forward approach is remarkable." },
              { name: "Emma Thompson", role: "Frontend Developer", company: "Code Craft", rating: 5, text: "The prototype templates already look stunning. Can't wait to see where this startup takes portfolio design." }
            ].map((testimonial, index) => (
              <Card key={index} className="glass-card-hover animate-on-scroll p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-neon-blue fill-current" />
                    ))}
                  </div>
                  <p className="text-foreground italic">"{testimonial.text}"</p>
                  <div className="space-y-1">
                    <div className="font-semibold gradient-text">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12 animate-on-scroll">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Vision & <span className="gradient-text">Future</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We're not just creating templates – we're building the future of digital storytelling. 
                Our roadmap includes AI-powered customization, immersive 3D elements, and next-generation 
                web technologies that will redefine what's possible in portfolio design.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: Rocket, title: "AI-Powered Design", desc: "Smart templates that adapt to your content and style preferences" },
                { icon: Globe, title: "Web3 Integration", desc: "Blockchain-verified portfolios and NFT showcase capabilities" }
              ].map((item, index) => (
                <Card key={index} className="glass-card-hover p-6">
                  <CardContent className="p-0 text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto neon-glow-purple">
                      <item.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-16 animate-on-scroll">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Let's Create <span className="gradient-text">Something Amazing</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Ready to transform your digital presence? Let's discuss your vision.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8 animate-on-scroll">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Get in Touch</h3>
                  <p className="text-muted-foreground">
                    Whether you need a custom portfolio template or want to collaborate on 
                    a unique project, I'm here to bring your vision to life.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Email", value: "founder@neonfolio.com" },
                    { label: "Response Time", value: "Within 24 hours" },
                    { label: "Availability", value: "Monday - Friday, 9AM - 6PM PST" }
                  ].map((info, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-glass-border/30">
                      <span className="text-muted-foreground">{info.label}</span>
                      <span className="font-medium">{info.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Card className="glass-card animate-on-scroll p-6">
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <Input className="input-glass" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input className="input-glass" type="email" placeholder="your.email@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Project Type</label>
                      <Input className="input-glass" placeholder="Custom portfolio, template, consultation..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <Textarea className="input-glass resize-none" rows={4} placeholder="Tell me about your vision..." />
                    </div>
                  </div>
                  <Button variant="neon" size="lg" className="w-full">
                    Send Message <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-glass-border/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-2xl font-bold gradient-text mb-4 md:mb-0">Neonfolio</div>
            <div className="text-muted-foreground">
              © 2024 Neonfolio. Designing the future of digital portfolios.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;