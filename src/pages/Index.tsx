import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Upload as UploadIcon, X, Loader2, AlertCircle, CheckCircle2, ArrowRight, Home, Calendar, Hospital, Lightbulb, LogOut, User } from "lucide-react";
import { simulateAIAnalysis, PatientRecord, getHealthTips, getDoctorRecommendations, getNextScanDate } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import SymptomQuestionnaire, { SymptomData } from "@/components/SymptomQuestionnaire";
import { getUser, logout } from "@/lib/auth";

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<PatientRecord | null>(null);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [symptomData, setSymptomData] = useState<SymptomData | null>(null);
  const [history, setHistory] = useState<PatientRecord[]>(() => {
    const saved = localStorage.getItem('patient_records');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
  }, []);

  const validateFile = (file: File): string | null => {
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!validTypes.includes(file.type)) {
      return 'Invalid file type. Please upload a PNG or JPEG image.';
    }

    if (file.size > maxSize) {
      return 'File size exceeds 10MB limit. Please upload a smaller image.';
    }

    return null;
  };

  const handleFileSelect = (selectedFile: File) => {
    const validationError = validateFile(selectedFile);
    
    if (validationError) {
      setError(validationError);
      toast({
        title: "Invalid File",
        description: validationError,
        variant: "destructive",
      });
      return;
    }

    setError(null);
    setFile(selectedFile);
    setCurrentResult(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);

    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleAnalyze = async (symptoms?: SymptomData) => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);
    setShowQuestionnaire(false);

    try {
      const result = await simulateAIAnalysis(file);

      if (!result.success) {
        setError(result.error || 'Analysis failed');
        toast({
          title: "Analysis Failed",
          description: result.error,
          variant: "destructive",
        });
        setAnalyzing(false);
        return;
      }

      const newRecord: PatientRecord = {
        id: `scan-${Date.now()}`,
        patientId: `PT-2024-${String(Math.floor(Math.random() * 9000) + 1000)}`,
        patientName: 'New Patient',
        date: new Date().toISOString(),
        diagnosis: result.diagnosis!,
        confidence: result.confidence!,
        severity: result.severity!,
        scanType: 'Fundus',
        findings: result.findings!,
        recommendations: result.recommendations!,
        symptoms: symptoms || symptomData || undefined,
        healthTips: result.severity === 'normal' ? getHealthTips(result.severity) : undefined,
        doctorRecommendations: (result.severity === 'severe' || result.severity === 'critical') 
          ? getDoctorRecommendations(result.severity, result.diagnosis!) 
          : undefined,
        nextScanDate: getNextScanDate(result.severity!),
      };

      const updatedHistory = [newRecord, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('patient_records', JSON.stringify(updatedHistory));

      setCurrentResult(newRecord);
      setAnalyzing(false);

      toast({
        title: "Analysis Complete",
        description: "Diagnostic results are ready for review.",
      });

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      setError('An unexpected error occurred during analysis.');
      toast({
        title: "Error",
        description: "Failed to complete analysis. Please try again.",
        variant: "destructive",
      });
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setUploadProgress(0);
    setError(null);
    setCurrentResult(null);
    setShowQuestionnaire(false);
    setSymptomData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuestionnaireComplete = (data: SymptomData) => {
    setSymptomData(data);
    handleAnalyze(data);
  };

  const handleQuestionnaireSkip = () => {
    handleAnalyze();
  };

  const handleLogout = async () => {
    await logout();
    navigate("/auth");
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'normal': return 'bg-success/10 text-success border-success';
      case 'mild': return 'bg-blue-500/10 text-blue-500 border-blue-500';
      case 'moderate': return 'bg-warning/10 text-warning border-warning';
      case 'severe': return 'bg-destructive/10 text-destructive border-destructive';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-soft">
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
          <div className="flex items-center gap-2">
            {user && (
              <div className="flex items-center gap-2 mr-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{user.name}</span>
                <Badge variant={user.role === 'admin' ? 'destructive' : user.role === 'optometrist' ? 'default' : 'secondary'}>
                  {user.role === 'admin' ? 'Administrator' : user.role === 'optometrist' ? 'Professional' : 'Patient'}
                </Badge>
              </div>
            )}
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="mr-2 h-4 w-4" />
                Home
              </Button>
            </Link>
            {user && (
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Detect Eye Conditions in Seconds
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-6 animate-fade-in">
            Powered by Mock AI — Upload, Analyze, and Get Instant Results
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Upload Section */}
        <Card className="shadow-strong animate-fade-in mb-6">
          <CardHeader>
            <CardTitle>Upload Eye Scan</CardTitle>
            <CardDescription>
              Drag and drop your fundus or OCT image, or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!file ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                className={`
                  border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
                  transition-all duration-300
                  ${isDragging
                    ? 'border-primary bg-primary/5 scale-105'
                    : 'border-border hover:border-primary hover:bg-secondary/50'
                  }
                `}
              >
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <UploadIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">
                    {isDragging ? 'Drop your file here' : 'Upload Eye Scan'}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Drag and drop or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supported formats: PNG, JPEG • Max size: 10MB
                  </p>
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden border-2 border-border bg-muted">
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  )}
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 shadow-strong"
                    onClick={handleReset}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {uploadProgress < 100 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Uploading...</span>
                      <span className="font-medium">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-gradient-hero h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <Alert className="bg-success/10 border-success text-success-foreground">
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertDescription>
                      Upload complete • {file.name} • {(file.size / 1024 / 1024).toFixed(2)} MB
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}

            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Questionnaire Section */}
        {file && uploadProgress === 100 && !currentResult && !analyzing && showQuestionnaire && (
          <SymptomQuestionnaire
            onComplete={handleQuestionnaireComplete}
            onSkip={handleQuestionnaireSkip}
          />
        )}

        {/* Analysis Section */}
        {file && uploadProgress === 100 && !currentResult && !showQuestionnaire && (
          <Card className="shadow-strong animate-scale-in">
            <CardHeader>
              <CardTitle>AI Analysis</CardTitle>
              <CardDescription>
                Run comprehensive diagnostic analysis on the uploaded scan
              </CardDescription>
            </CardHeader>
            <CardContent>
              {analyzing ? (
                <div className="py-12 text-center space-y-6">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-gradient-hero opacity-20 animate-pulse-slow" />
                    <Eye className="absolute inset-0 m-auto w-12 h-12 text-primary animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Analyzing Retinal Scan</h3>
                    <p className="text-muted-foreground">
                      AI is processing the image... Please wait
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">Processing</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Our AI model will analyze the scan for 15+ retinal conditions including
                    diabetic retinopathy, macular degeneration, glaucoma, and more.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setShowQuestionnaire(true)}
                      className="flex-1 bg-gradient-hero shadow-soft hover:shadow-strong transition-all text-lg py-6"
                      size="lg"
                    >
                      <Eye className="mr-2 h-5 w-5" />
                      Answer Questions & Analyze
                    </Button>
                    <Button
                      onClick={() => handleAnalyze()}
                      variant="outline"
                      className="text-lg py-6"
                      size="lg"
                    >
                      Skip & Analyze
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Results Section */}
        {currentResult && (
          <div id="results-section" className="space-y-6 animate-fade-in">
            <Card className="shadow-strong">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Diagnosis Results</CardTitle>
                    <CardDescription>
                      Patient ID: {currentResult.patientId} • {new Date(currentResult.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Badge className={getSeverityColor(currentResult.severity)}>
                    {currentResult.severity}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Main Diagnosis */}
                <div className="bg-gradient-card p-6 rounded-lg border border-border">
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">PRIMARY DIAGNOSIS</h3>
                  <p className="text-3xl font-bold mb-2">{currentResult.diagnosis}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-secondary rounded-full h-3">
                      <div
                        className="bg-gradient-hero h-3 rounded-full transition-all duration-500"
                        style={{ width: `${currentResult.confidence}%` }}
                      />
                    </div>
                    <span className="text-2xl font-bold text-primary">
                      {currentResult.confidence}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Confidence Score</p>
                </div>

                {/* Image Preview */}
                {preview && (
                  <div className="rounded-lg overflow-hidden border-2 border-border">
                    <img src={preview} alt="Analyzed scan" className="w-full h-auto" />
                  </div>
                )}

                {/* Findings */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Key Findings</h3>
                  <ul className="space-y-2">
                    {currentResult.findings.map((finding, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Recommendations</h3>
                  <ul className="space-y-2">
                    {currentResult.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Health Tips for Normal Cases */}
                {currentResult.healthTips && currentResult.healthTips.length > 0 && (
                  <div className="bg-success/10 border border-success rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-6 h-6 text-success" />
                      <h3 className="text-lg font-semibold text-success">Eye Health Tips</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Your eyes are healthy! Follow these tips to maintain good eye health:
                    </p>
                    <ul className="space-y-2">
                      {currentResult.healthTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Doctor Recommendations for Severe Cases */}
                {currentResult.doctorRecommendations && (
                  <div className="bg-destructive/10 border border-destructive rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Hospital className="w-6 h-6 text-destructive" />
                      <h3 className="text-lg font-semibold text-destructive">Medical Consultation Required</h3>
                    </div>
                    <div className="space-y-3">
                      <Alert className="bg-destructive/5 border-destructive/20">
                        <AlertCircle className="h-4 w-4 text-destructive" />
                        <AlertDescription className="text-destructive font-medium">
                          {currentResult.doctorRecommendations.urgency}
                        </AlertDescription>
                      </Alert>
                      <div>
                        <p className="font-semibold mb-1">Recommended Specialist:</p>
                        <p className="text-muted-foreground">{currentResult.doctorRecommendations.specialist}</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Suggested Healthcare Facility:</p>
                        <p className="text-muted-foreground">{currentResult.doctorRecommendations.hospital}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">
                        Please contact the facility immediately to schedule an appointment.
                      </p>
                    </div>
                  </div>
                )}

                {/* Next Scan Date */}
                {currentResult.nextScanDate && (
                  <div className="bg-primary/10 border border-primary rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-6 h-6 text-primary" />
                      <h3 className="text-lg font-semibold">Next Recommended Scan</h3>
                    </div>
                    <p className="text-2xl font-bold text-primary mb-2">
                      {new Date(currentResult.nextScanDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Based on your diagnosis severity, we recommend a follow-up scan on this date.
                    </p>
                  </div>
                )}

                <Button onClick={handleReset} variant="outline" className="w-full">
                  <UploadIcon className="mr-2 h-4 w-4" />
                  Upload Another Scan
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <Card className="shadow-strong mt-8">
            <CardHeader>
              <CardTitle>Analysis History</CardTitle>
              <CardDescription>
                Previous scans and diagnostic results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {history.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <Badge className={getSeverityColor(record.severity)} variant="outline">
                          {record.severity}
                        </Badge>
                        <span className="font-semibold">{record.diagnosis}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {record.patientId} • {new Date(record.date).toLocaleDateString()} • {record.confidence}% confidence
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>EyeTech • Mock AI Prototype • For demonstration purposes only</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
