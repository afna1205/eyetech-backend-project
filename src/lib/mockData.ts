export interface PatientRecord {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  diagnosis: string;
  confidence: number;
  severity: 'normal' | 'mild' | 'moderate' | 'severe' | 'critical';
  scanType: 'OCT' | 'Fundus';
  imageUrl?: string;
  findings: string[];
  recommendations: string[];
  symptoms?: {
    pain: string;
    blurriness: string;
    redness: string;
    dryness: string;
  };
  healthTips?: string[];
  doctorRecommendations?: {
    specialist: string;
    hospital: string;
    urgency: string;
  };
  nextScanDate?: string;
  notes?: string;
}

export const mockPatientRecords: PatientRecord[] = [
  {
    id: 'scan-001',
    patientId: 'PT-2024-001',
    patientName: 'Sarah Mitchell',
    date: '2024-10-15T14:30:00',
    diagnosis: 'Diabetic Retinopathy',
    confidence: 94.8,
    severity: 'moderate',
    scanType: 'Fundus',
    findings: [
      'Microaneurysms detected in superior temporal quadrant',
      'Cotton wool spots observed near optic disc',
      'Mild macular edema present',
    ],
    recommendations: [
      'Schedule follow-up in 3 months',
      'Consider anti-VEGF therapy consultation',
      'Monitor blood glucose levels closely',
    ],
    notes: 'Patient has a history of type 2 diabetes for 10 years.',
  },
  {
    id: 'scan-002',
    patientId: 'PT-2024-002',
    patientName: 'James Anderson',
    date: '2024-10-14T09:15:00',
    diagnosis: 'Age-related Macular Degeneration',
    confidence: 91.2,
    severity: 'severe',
    scanType: 'OCT',
    findings: [
      'Drusen accumulation in macular region',
      'Retinal pigment epithelium changes',
      'Geographic atrophy detected',
    ],
    recommendations: [
      'Immediate ophthalmology referral',
      'AREDS2 supplementation recommended',
      'Weekly monitoring advised',
    ],
    notes: 'Patient reports a family history of AMD.',
  },
  {
    id: 'scan-003',
    patientId: 'PT-2024-003',
    patientName: 'Maria Garcia',
    date: '2024-10-13T16:45:00',
    diagnosis: 'Healthy Retina',
    confidence: 98.5,
    severity: 'normal',
    scanType: 'Fundus',
    findings: [
      'No pathological findings detected',
      'Optic disc appears normal',
      'Macula shows healthy structure',
    ],
    recommendations: [
      'Continue routine annual screenings',
      'Maintain healthy lifestyle',
    ],
    notes: 'No specific concerns reported by the patient.',
  },
  {
    id: 'scan-004',
    patientId: 'PT-2024-004',
    patientName: 'David Chen',
    date: '2024-10-12T11:20:00',
    diagnosis: 'Glaucoma Suspect',
    confidence: 87.3,
    severity: 'mild',
    scanType: 'OCT',
    findings: [
      'Cup-to-disc ratio slightly elevated at 0.6',
      'Retinal nerve fiber layer thinning detected',
      'No visual field defects noted',
    ],
    recommendations: [
      'Schedule visual field testing',
      'Monitor intraocular pressure',
      'Follow-up in 2 months',
    ],
    notes: 'Patient has high intraocular pressure.',
  },
  {
    id: 'scan-005',
    patientId: 'PT-2024-005',
    patientName: 'Emily Thompson',
    date: '2024-10-11T13:00:00',
    diagnosis: 'Retinal Detachment',
    confidence: 96.7,
    severity: 'critical',
    scanType: 'OCT',
    findings: [
      'Neurosensory retinal detachment in inferior quadrant',
      'Retinal tear detected at 5 o\'clock position',
      'Subretinal fluid accumulation',
    ],
    recommendations: [
      'URGENT: Immediate surgical consultation required',
      'Patient advised to avoid physical activity',
      'Emergency referral initiated',
    ],
    notes: 'Patient experienced sudden flashes and floaters.',
  },
];

export const mockDiagnoses = [
  'Diabetic Retinopathy',
  'Age-related Macular Degeneration',
  'Glaucoma Suspect',
  'Retinal Detachment',
  'Healthy Retina',
  'Cataracts',
  'Hypertensive Retinopathy',
];

export interface AnalysisResult {
  success: boolean;
  diagnosis?: string;
  confidence?: number;
  severity?: PatientRecord['severity'];
  findings?: string[];
  recommendations?: string[];
  error?: string;
}

export const simulateAIAnalysis = async (file: File): Promise<AnalysisResult> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 5000));

  // Random success/failure (90% success rate)
  const isSuccess = Math.random() > 0.1;

  if (!isSuccess) {
    return {
      success: false,
      error: 'Image quality insufficient for analysis. Please upload a clearer scan.',
    };
  }

  // Random diagnosis
  const diagnoses = [
    {
      name: 'Diabetic Retinopathy',
      confidence: 92 + Math.random() * 7,
      severity: 'moderate' as const,
      findings: [
        'Microaneurysms detected',
        'Hemorrhages observed in retinal layers',
        'Possible macular edema',
      ],
      recommendations: [
        'Schedule endocrinology consultation',
        'Consider laser photocoagulation',
        'Monitor blood sugar levels',
      ],
    },
    {
      name: 'Healthy Retina',
      confidence: 96 + Math.random() * 3,
      severity: 'normal' as const,
      findings: [
        'No pathological findings',
        'Normal optic disc structure',
        'Healthy macula',
      ],
      recommendations: [
        'Continue annual screenings',
        'Maintain healthy lifestyle',
      ],
    },
    {
      name: 'Age-related Macular Degeneration',
      confidence: 88 + Math.random() * 8,
      severity: 'severe' as const,
      findings: [
        'Drusen accumulation detected',
        'RPE changes observed',
        'Geographic atrophy present',
      ],
      recommendations: [
        'Urgent ophthalmology referral',
        'Consider anti-VEGF therapy',
        'AREDS2 supplementation',
      ],
    },
    {
      name: 'Glaucoma',
      confidence: 89 + Math.random() * 7,
      severity: 'severe' as const,
      findings: [
        'Elevated intraocular pressure',
        'Optic nerve cupping detected',
        'Retinal nerve fiber layer thinning',
      ],
      recommendations: [
        'Immediate ophthalmology referral required',
        'Consider pressure-lowering medications',
        'Visual field testing recommended',
      ],
    },
  ];

  const result = diagnoses[Math.floor(Math.random() * diagnoses.length)];

  return {
    success: true,
    diagnosis: result.name,
    confidence: result.confidence,
    severity: result.severity,
    findings: result.findings,
    recommendations: result.recommendations,
  };
};

export const getHealthTips = (severity: string): string[] => {
  if (severity === 'normal') {
    return [
      'Take regular breaks from screen time every 20 minutes',
      'Eat foods rich in omega-3 fatty acids and vitamins A, C, and E',
      'Wear sunglasses with UV protection when outdoors',
      'Stay hydrated by drinking plenty of water',
      'Get adequate sleep (7-8 hours per night)',
      'Exercise regularly to maintain healthy blood circulation',
      'Avoid smoking and limit alcohol consumption',
      'Maintain a healthy diet with leafy greens and colorful vegetables',
    ];
  }
  return [];
};

export const getDoctorRecommendations = (severity: string, diagnosis: string) => {
  if (severity === 'severe' || severity === 'critical') {
    const hospitals = [
      'City Eye Hospital, 123 Medical Center Drive',
      'Metropolitan Vision Center, 456 Healthcare Blvd',
      'Regional Eye Institute, 789 Specialist Lane',
      'Advanced Retina Clinic, 321 Ophthalmology Ave',
    ];

    const specialists = {
      'Diabetic Retinopathy': 'Retinal Specialist (Diabetic Eye Disease)',
      'Age-related Macular Degeneration': 'Retinal Specialist (AMD Expert)',
      'Glaucoma': 'Glaucoma Specialist',
      'Retinal Detachment': 'Retinal Surgeon (Emergency)',
    };

    return {
      specialist: specialists[diagnosis as keyof typeof specialists] || 'Ophthalmologist',
      hospital: hospitals[Math.floor(Math.random() * hospitals.length)],
      urgency: severity === 'critical' ? 'URGENT - Within 24 hours' : 'High Priority - Within 1 week',
    };
  }
  return null;
};

export const getNextScanDate = (severity: string): string => {
  const now = new Date();
  let monthsToAdd = 12;

  switch (severity) {
    case 'critical':
      monthsToAdd = 1;
      break;
    case 'severe':
      monthsToAdd = 2;
      break;
    case 'moderate':
      monthsToAdd = 3;
      break;
    case 'mild':
      monthsToAdd = 6;
      break;
    default:
      monthsToAdd = 12;
  }

  const nextDate = new Date(now.setMonth(now.getMonth() + monthsToAdd));
  return nextDate.toISOString();
};
