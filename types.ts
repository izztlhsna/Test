export enum Programme {
  CHEM_ENG = 'Chemical Engineering',
  CIVIL_ENG = 'Civil & Environmental Engineering',
  EE_ENG = 'Electrical & Electronics Engineering',
  MECH_ENG = 'Mechanical Engineering',
  PETRO_ENG = 'Petroleum Engineering',
  COMPUTING = 'Computer & Information Sciences',
  MANAGEMENT = 'Business Management',
  APPLIED_SCI = 'Applied Sciences',
  GEOSCIENCE = 'Geoscience',
}

export enum LocationPreference {
  KUALA_LUMPUR = 'Kuala Lumpur',
  SELANGOR = 'Selangor',
  PENANG = 'Penang',
  JOHOR = 'Johor',
  MELAKA = 'Melaka',
  PERAK = 'Perak',
  NEGERI_SEMBILAN = 'Negeri Sembilan',
  SABAH = 'Sabah',
  SARAWAK = 'Sarawak',
  PAHANG = 'Pahang',
  KEDAH = 'Kedah',
  TERENGGANU = 'Terengganu',
  KELANTAN = 'Kelantan',
  PERLIS = 'Perlis',
  PUTRAJAYA = 'Putrajaya',
  REMOTE = 'Remote / Any',
}

export interface StudentProfile {
  cgpa: number;
  skills: string[];
  minAllowance: number;
  maxAllowance: number;
  programme: Programme;
  major: string; // Added major/specialization
  location: LocationPreference;
}

// Fuzzy logic logic breakdown provided by AI
export interface FuzzyEvaluation {
  cgpaLevel: 'Low' | 'Medium' | 'High';
  skillMatch: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  allowanceMatch: 'Low' | 'Medium' | 'High';
  departmentMatch: 'Low' | 'Medium' | 'High' | 'Exact';
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  department: string; // The specific department/field this internship belongs to
  location: string;
  allowance: number;
  suitabilityScore: number; // 0-100
  requiredSkills: string[];
  description: string;
  fuzzyEvaluation: FuzzyEvaluation;
}

export interface RecommendationResult {
  recommendations: Internship[];
  analysis: string;
}