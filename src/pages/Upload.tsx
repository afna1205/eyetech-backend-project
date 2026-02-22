import { Textarea } from "@/components/ui/textarea";

const Upload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<string>("");

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      if (!user) {
        navigate("/auth");
      }
    };
    fetchUser();
  }, [navigate]);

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

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);

    // Simulate upload progress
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

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);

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

      // Create new patient record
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
        notes: notes,
      };

      // Store in localStorage
      const existingRecords = JSON.parse(localStorage.getItem('patient_records') || '[]');
      existingRecords.unshift(newRecord);
      localStorage.setItem('patient_records', JSON.stringify(existingRecords));

      toast({
        title: "Analysis Complete",
        description: "Diagnostic results are ready for review.",
      });

      // Navigate to results
      navigate(`/results/${newRecord.id}`);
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

  const handleRemoveFile = () => {
    setFile(null);
    setPreview(null);
    setUploadProgress(0);
    setError(null);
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
            <span className="text-xl font-bold text-foreground">AI EyeScan</span>
          </div>
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">Upload Eye Scan</h1>
          <p className="text-muted-foreground">
            Upload OCT or Fundus photography for AI-powered analysis
          </p>
        </div>

        {/* Upload Card */}
        <Card className="shadow-strong animate-fade-in mb-6">
          <CardHeader>
            <CardTitle>Scan Upload</CardTitle>
            <CardDescription>
              Drag and drop your image or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!file ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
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
                {/* Preview */}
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
                    onClick={handleRemoveFile}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Upload Progress */}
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

            {/* Error Alert */}
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Notes Section */}
        {file && uploadProgress === 100 && (
          <Card className="shadow-strong animate-fade-in mb-6">
            <CardHeader>
              <CardTitle>Additional Notes</CardTitle>
              <CardDescription>
                Add any relevant notes for this scan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter notes here... e.g., patient history, specific concerns."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px]"
              />
            </CardContent>
          </Card>
        )}

        {/* Analysis Section */}
        {file && uploadProgress === 100 && (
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
                      AI is processing the image... This may take a few seconds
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
                  <Button
                    onClick={handleAnalyze}
                    className="w-full bg-gradient-hero shadow-soft hover:shadow-strong transition-all text-lg py-6"
                    size="lg"
                  >
                    <Eye className="mr-2 h-5 w-5" />
                    Run AI Diagnosis
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Upload;
