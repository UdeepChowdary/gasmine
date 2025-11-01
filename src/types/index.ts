export type UserRole = 'worker' | 'supervisor' | 'management' | 'admin';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  createdAt: Date;
}

export interface Worker extends User {
  employeeId: string;
  zone?: string;
  shift?: string;
  department?: string;
}

export type PPEItem = 'helmet' | 'capLamp' | 'safetyBoots' | 'reflectiveVest' | 'gasDetector' | 'selfRescuer';

export interface PPECompliance {
  workerId: string;
  timestamp: Date;
  status: 'compliant' | 'non-compliant';
  missingItems: PPEItem[];
  items: {
    [key in PPEItem]: boolean;
  };
  location?: {
    latitude: number;
    longitude: number;
    zone: string;
  };
}

export interface VitalSigns {
  workerId: string;
  timestamp: Date;
  heartRate: number; // bpm
  temperature: number; // celsius
  oxygenSaturation: number; // percentage
  fatigueLevel: number; // 0-100
  stressLevel?: number; // 0-100
}

export interface EnvironmentalData {
  zoneId: string;
  timestamp: Date;
  gasLevels: {
    methane: number; // ppm
    carbonMonoxide: number; // ppm
    oxygen: number; // percentage
  };
  temperature: number; // celsius
  humidity: number; // percentage
  airQuality: number; // 0-100
}

export interface SafetyScore {
  workerId: string;
  score: number; // 0-100
  factors: {
    complianceRate: number;
    healthStatus: number;
    incidentCount: number;
    trainingCompletion: number;
  };
  lastUpdated: Date;
}

export interface Alert {
  id: string;
  type: 'ppe' | 'health' | 'environmental' | 'emergency';
  severity: 'low' | 'medium' | 'high' | 'critical';
  workerId?: string;
  zoneId?: string;
  message: string;
  timestamp: Date;
  acknowledged: boolean;
  acknowledgedBy?: string;
}

export interface EmergencyAlert {
  id: string;
  workerId: string;
  type: 'panic' | 'incident' | 'evacuation';
  location: {
    latitude: number;
    longitude: number;
    zone: string;
  };
  timestamp: Date;
  status: 'active' | 'resolved';
  description?: string;
}

export interface IncidentReport {
  id: string;
  workerId: string;
  type: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
    zone: string;
  };
  timestamp: Date;
  status: 'pending' | 'investigating' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface ComplianceReport {
  period: 'daily' | 'weekly' | 'monthly';
  startDate: Date;
  endDate: Date;
  totalWorkers: number;
  complianceRate: number;
  nonComplianceCount: number;
  violations: Array<{
    workerId: string;
    workerName: string;
    violationCount: number;
    missingItems: PPEItem[];
  }>;
}

export interface MineZone {
  id: string;
  name: string;
  coordinates: {
    latitude: number;
    longitude: number;
  }[];
  level: number;
  status: 'active' | 'inactive' | 'restricted';
}

