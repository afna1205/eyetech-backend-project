import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Upload, Activity, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center shadow-soft">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <span className="text-xl font-bold text-foreground">EyeTech</span>
              <p className="text-xs text-muted-foreground">Smart Eye Disease Detector</p>
            </div>
          </div>
          <Link to="/auth">
            <Button className="bg-gradient-hero">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              AI-Powered Eye Disease Detection
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8 animate-fade-in">
              Upload retinal scans and get instant AI analysis for 15+ eye conditions. 
              Fast, accurate, and designed for healthcare professionals.
            </p>
            <div className="flex gap-4 flex-wrap justify-center">
              <Link to="/auth">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 shadow-strong">
                  <Eye className="mr-2 h-5 w-5" />
                  Get Started
                </Button>
              </Link>
              <Link to="/app">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-background/20 hover:bg-background/30 border-primary-foreground/30">
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose EyeTech?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="shadow-strong hover:shadow-stronger transition-all animate-fade-in">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Easy Upload</h3>
                <p className="text-muted-foreground">
                  Simple drag-and-drop interface. Upload fundus or OCT scans in seconds. 
                  Supports PNG and JPEG formats up to 10MB.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-strong hover:shadow-stronger transition-all animate-fade-in">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center">
                  <Activity className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Advanced mock AI detects diabetic retinopathy, glaucoma, macular degeneration, 
                  and more with high confidence scores.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-strong hover:shadow-stronger transition-all animate-fade-in">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Instant Results</h3>
                <p className="text-muted-foreground">
                  Get comprehensive diagnostic reports in seconds. View findings, 
                  recommendations, and maintain patient history.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Upload Eye Scan</h3>
                <p className="text-muted-foreground">
                  Drag and drop or select a retinal image (fundus or OCT scan) from your device.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Run AI Diagnosis</h3>
                <p className="text-muted-foreground">
                  Click "Run AI Diagnosis" and our mock AI analyzes the scan for multiple eye conditions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Review Results</h3>
                <p className="text-muted-foreground">
                  View detailed diagnosis, confidence scores, key findings, and personalized recommendations.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Track History</h3>
                <p className="text-muted-foreground">
                  All analyses are automatically saved to your history for easy reference and tracking.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-hero text-lg px-8 py-6">
                Sign Up Now - It's Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Detect Eye Diseases with AI?
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Start analyzing retinal scans instantly. No signup required for this demo.
            </p>
            <Link to="/auth">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6">
                <Eye className="mr-2 h-5 w-5" />
                Launch EyeTech
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p className="mb-2">EyeTech • Mock AI Prototype • For demonstration purposes only</p>
          <p>Not for actual medical diagnosis. Consult healthcare professionals for medical advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
