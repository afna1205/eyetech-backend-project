import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, LogOut, Upload, Search, ArrowUpDown } from "lucide-react";
import { mockPatientRecords, mockDiagnoses, PatientRecord } from "@/lib/mockData";
import { getUser, logout } from "@/lib/auth";
import { format } from "date-fns";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [records, setRecords] = useState<PatientRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<PatientRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [diagnosisFilter, setDiagnosisFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
    key: 'date',
    direction: 'desc',
  });

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      if (!user) {
        navigate("/auth");
        return;
      }
      setUser(user);

      // Load records from localStorage or use mock data
      const storedRecords = localStorage.getItem('patient_records');
      if (storedRecords) {
        setRecords(JSON.parse(storedRecords));
      } else {
        setRecords(mockPatientRecords);
        localStorage.setItem('patient_records', JSON.stringify(mockPatientRecords));
      }
    };
    fetchUser();
  }, [navigate]);

  useEffect(() => {
    // Apply filters and sorting
    let filtered = [...records];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (record) =>
          record.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          record.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          record.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Diagnosis filter
    if (diagnosisFilter !== "all") {
      filtered = filtered.filter((record) => record.diagnosis === diagnosisFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      const aValue = sortConfig.key === 'date' ? new Date(a.date).getTime() : a.confidence;
      const bValue = sortConfig.key === 'date' ? new Date(b.date).getTime() : b.confidence;
      
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    });

    setFilteredRecords(filtered);
  }, [records, searchQuery, diagnosisFilter, sortConfig]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const getSeverityBadge = (severity: PatientRecord['severity']) => {
    const variants = {
      normal: 'default',
      mild: 'secondary',
      moderate: 'default',
      severe: 'default',
      critical: 'destructive',
    } as const;

    const colors = {
      normal: 'bg-success text-success-foreground',
      mild: 'bg-warning/20 text-warning-foreground',
      moderate: 'bg-warning text-warning-foreground',
      severe: 'bg-destructive/70 text-destructive-foreground',
      critical: 'bg-destructive text-destructive-foreground',
    };

    return (
      <Badge variant={variants[severity]} className={colors[severity]}>
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </Badge>
    );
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
              <span className="text-xl font-bold text-foreground">AI EyeScan</span>
              <p className="text-xs text-muted-foreground">Welcome, {user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/upload")}
              className="bg-gradient-hero shadow-soft hover:shadow-strong transition-all"
            >
              <Upload className="mr-2 h-4 w-4" />
              New Scan
            </Button>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">Patient Records</h1>
          <p className="text-muted-foreground">
            Manage and review all diagnostic scans
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-soft animate-fade-in">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Search and filter patient records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by patient name, ID, or diagnosis..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={diagnosisFilter} onValueChange={setDiagnosisFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by diagnosis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Diagnoses</SelectItem>
                  {mockDiagnoses.map((diagnosis) => (
                    <SelectItem key={diagnosis} value={diagnosis}>
                      {diagnosis}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Records Table */}
        <Card className="shadow-strong animate-fade-in">
          <CardHeader>
            <CardTitle>Recent Scans ({filteredRecords.length})</CardTitle>
            <CardDescription>
              Click on a record to view detailed analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('date')}
                        className="flex items-center gap-1 hover:bg-secondary"
                      >
                        Date
                        <ArrowUpDown className="h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead>Diagnosis</TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('confidence')}
                        className="flex items-center gap-1 hover:bg-secondary"
                      >
                        Confidence
                        <ArrowUpDown className="h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Scan Type</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow
                      key={record.id}
                      className="cursor-pointer hover:bg-secondary/50 transition-colors"
                      onClick={() => navigate(`/results/${record.id}`)}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium">{record.patientName}</div>
                          <div className="text-sm text-muted-foreground">
                            {record.patientId}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {format(new Date(record.date), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell>{record.diagnosis}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-secondary rounded-full h-2">
                            <div
                              className="bg-gradient-hero h-2 rounded-full transition-all"
                              style={{ width: `${record.confidence}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">
                            {record.confidence.toFixed(1)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(record.severity)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.scanType}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/results/${record.id}`);
                          }}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
