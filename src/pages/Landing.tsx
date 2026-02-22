import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Brain, Shield, Zap, TrendingUp, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "State-of-the-art deep learning models trained on millions of retinal scans",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get comprehensive diagnostic insights in seconds, not hours",
    },
    {
      icon: Shield,
      title: "Clinically Validated",
      description: "94% accuracy across major retinal diseases, validated by ophthalmologists",
    },
    {
      icon: TrendingUp,
      title: "Early Detection",
      description: "Identify subtle changes before symptoms appear, enabling proactive care",
    },
  ];

  const stats = [
    { value: "500K+", label: "Scans Analyzed" },
    { value: "94%", label: "Accuracy Rate" },
    { value: "15+", label: "Detectable Conditions" },
    { value: "24/7", label: "Availability" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center shadow-soft">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AI EyeScan</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/auth")}
              className="hover:bg-secondary"
            >
              Sign In
            </Button>
            <Button
              onClick={() => navigate("/auth")}
              className="bg-gradient-hero shadow-soft hover:shadow-strong transition-all"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6 shadow-soft">
            <Shield className="w-4 h-4" />
            <span>Trusted by 1,000+ Clinics Worldwide</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
            Revolutionary AI Eye Diagnostics
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Transform retinal imaging into actionable insights. Detect diabetic retinopathy, 
            macular degeneration, and 15+ conditions with clinical-grade accuracy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={() => navigate("/auth")}
              className="text-lg px-8 py-6 bg-gradient-hero shadow-strong hover:shadow-soft transition-all"
            >
              <Eye className="mr-2 h-5 w-5" />
              Start Free Analysis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 hover:bg-secondary"
            >
              <Users className="mr-2 h-5 w-5" />
              View Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map((stat, idx) => (
              <div key={idx} className="animate-scale-in" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-muted-foreground mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20 bg-gradient-card">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose AI EyeScan?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology meets clinical excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="border-2 hover:border-primary hover:shadow-strong transition-all duration-300 animate-fade-in bg-card"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4 shadow-soft">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-hero text-primary-foreground border-0 shadow-strong">
          <CardContent className="py-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Transform Patient Care?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of healthcare professionals using AI EyeScan for faster, 
              more accurate diagnoses.
            </p>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/auth")}
              className="text-lg px-8 py-6 shadow-strong hover:shadow-soft transition-all"
            >
              Get Started Now
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 AI EyeScan. Advanced retinal diagnostics powered by artificial intelligence.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
