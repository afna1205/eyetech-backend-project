import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Eye,
  ArrowLeft,
  Download,
  Share2,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { getUser } from "@/lib/auth";
import { PatientRecord } from "@/lib/mockData";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const Results = () => {
  const { recordId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [record, setRecord] = useState<PatientRecord | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      if (!user) {
        navigate("/auth");
        return;
      }
    };
    fetchUser();

    // Load record from localStorage
    const storedRecords = localStorage.getItem('patient_records');
    if (storedRecords) {
      const records: PatientRecord[] = JSON.parse(storedRecords);
      const foundRecord = records.find((r) => r.id === recordId);
      if (foundRecord) {
        setRecord(foundRecord);
      } else {
        navigate("/dashboard");
      }
    }
  }, [navigate, recordId]);

  const getSeverityIcon = (severity: PatientRecord['severity']) => {
    switch (severity) {
      case 'normal':
        return <CheckCircle2 className="w-6 h-6 text-success" />;
      case 'mild':
        return <AlertCircle className="w-6 h-6 text-warning" />;
      case 'moderate':
        return <AlertTriangle className="w-6 h-6 text-warning" />;
      case 'severe':
      case 'critical':
        return <AlertTriangle className="w-6 h-6 text-destructive" />;
    }
  };

  const getSeverityColor = (severity: PatientRecord['severity']) => {
    switch (severity) {
      case 'normal':
        return 'text-success';
      case 'mild':
        return 'text-warning';
      case 'moderate':
        return 'text-warning';
      case 'severe':
      case 'critical':
        return 'text-destructive';
    }
  };

  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: "Full diagnostic report is being prepared.",
    });
  };

  const handleShare = () => {
    toast({
      title: "Share Report",
      description: "Secure sharing link has been copied to clipboard.",
    });
  };

  if (!record) {
    return null;
  }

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
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-6 hover:bg-secondary animate-fade-in"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        {/* Patient Info */}
        <Card className="mb-6 shadow-soft animate-fade-in">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{record.patientName}</CardTitle>
                <CardDescription className="mt-1">
                  {record.patientId} • {format(new Date(record.date), 'MMMM dd, yyyy • h:mm a')}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-sm">
                {record.scanType} Scan
              </Badge>
            </div>
          </CardHeader>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Diagnosis Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Primary Diagnosis */}
            <Card className="shadow-strong animate-scale-in border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  {getSeverityIcon(record.severity)}
                  <span>Primary Diagnosis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h2 className={`text-4xl font-bold mb-2 ${getSeverityColor(record.severity)}`}>
                    {record.diagnosis}
                  </h2>
                  <p className="text-muted-foreground">
                    Severity: <span className="font-semibold capitalize">{record.severity}</span>
                  </p>
                </div>

                <Separator />

                {/* Confidence Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">AI Confidence Score</span>
                    <span className="text-2xl font-bold text-primary">
                      {record.confidence.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      className="bg-gradient-hero h-3 rounded-full transition-all shadow-soft"
                      style={{ width: `${record.confidence}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Based on analysis of retinal features and comparison with validated clinical datasets
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Findings */}
            <Card className="shadow-soft animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Clinical Findings
                </CardTitle>
                <CardDescription>
                  Key observations from AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {record.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-foreground">{finding}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {record.notes && (
            <Card className="shadow-soft animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Additional Notes
                </CardTitle>
                <CardDescription>
                  Extra information about this scan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{record.notes}</p>
              </CardContent>
            </Card>
            )}
            
            {/* Recommendations */}
            <Card className="shadow-soft animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-accent" />
                  Recommendations
                </CardTitle>
                <CardDescription>
                  Suggested next steps and clinical actions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {record.recommendations.map((recommendation, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent text-xs font-bold">{idx + 1}</span>
                      </div>
                      <p className="text-foreground">{recommendation}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Scan Visualization */}
          <div className="space-y-6">
            {/* Scan Image */}
            <Card className="shadow-soft animate-fade-in">
              <CardHeader>
                <CardTitle>Scan Analysis</CardTitle>
                <CardDescription>
                  AI attention heatmap overlay
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-border relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                  <Eye className="w-24 h-24 text-muted-foreground/30" />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/20 to-transparent animate-scan-line" />
                </div>
                <p className="text-xs text-muted-foreground mt-3 text-center">
                  Heatmap shows areas of AI focus during analysis
                </p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-soft animate-fade-in">
              <CardHeader>
                <CardTitle>Analysis Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Scan Type</span>
                  <Badge variant="outline">{record.scanType}</Badge>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Processing Time</span>
                  <span className="text-sm font-medium">4.8 seconds</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Model Version</span>
                  <span className="text-sm font-medium">v3.2.1</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Quality Score</span>
                  <span className="text-sm font-medium">Excellent</span>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card className="shadow-soft animate-fade-in bg-gradient-card">
              <CardContent className="pt-6 space-y-3">
                <Button
                  className="w-full bg-gradient-hero shadow-soft hover:shadow-strong transition-all"
                  onClick={() => navigate("/upload")}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Analyze New Scan
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigate("/dashboard")}>
                  View All Records
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Results;
