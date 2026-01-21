import { Programme, LocationPreference, Internship } from './types';

// Majors specific to UTP departments
export const DEPARTMENT_MAJORS: Record<Programme, string[]> = {
  [Programme.COMPUTING]: [
    'Software Engineering', 'Data Analytics', 'Cybersecurity', 'System Networking', 'Enterprise Systems', 'General Computing'
  ],
  [Programme.CHEM_ENG]: [
    'Process Plant Engineering', 'Process Safety', 'Petrochemicals', 'Sustainable Energy', 'Material Science', 'General Chemical Eng.'
  ],
  [Programme.CIVIL_ENG]: [
    'Structural Engineering', 'Geotechnical Engineering', 'Highway & Transportation', 'Water Resources', 'Construction Management', 'Environmental Eng.'
  ],
  [Programme.EE_ENG]: [
    'Power Systems', 'Control & Instrumentation', 'Electronics & Drives', 'Computer Engineering', 'Telecommunications', 'Nanotechnology'
  ],
  [Programme.MECH_ENG]: [
    'Energy Systems', 'Advanced Manufacturing', 'Automotive Engineering', 'Material Engineering', 'Asset Integrity', 'Thermal Engineering'
  ],
  [Programme.PETRO_ENG]: [
    'Reservoir Engineering', 'Drilling Engineering', 'Production Engineering', 'Geo-Energy'
  ],
  [Programme.MANAGEMENT]: [
    'Business Management', 'Financial Management', 'Marketing & Branding', 'Human Resource Management', 'Supply Chain & Operations'
  ],
  [Programme.APPLIED_SCI]: [
    'Applied Chemistry', 'Applied Physics', 'Material Science', 'Nanotechnology'
  ],
  [Programme.GEOSCIENCE]: [
    'Petroleum Geology', 'Exploration Geophysics', 'Environmental Geoscience'
  ]
};

// Map specific skills to each programme to improve user experience
export const DEPARTMENT_SKILLS: Record<Programme, string[]> = {
  [Programme.COMPUTING]: [
    'Python', 'Java', 'C++', 'JavaScript', 'React', 'Node.js', 'SQL', 'Flutter', 'HTML/CSS',
    'Machine Learning', 'Deep Learning', 'Data Visualization', 'Tableau', 'Power BI',
    'Cybersecurity Analysis', 'Penetration Testing', 'Network Security', 'Cryptography',
    'Cloud Computing', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'DevOps',
    'UI/UX Design', 'Figma', 'Agile/Scrum', 'Git', 'Project Management'
  ],
  [Programme.CHEM_ENG]: [
    'Aspen HYSYS', 'Aspen Plus', 'Process Simulation', 'Thermodynamics', 'Fluid Mechanics', 
    'MATLAB', 'Process Safety', 'HAZOP', 'Reaction Engineering', 'Heat Transfer',
    'AutoCAD', 'P&ID Reading', 'Environmental Impact Assessment', 'Waste Management',
    'Polymer Science', 'Material Balance', 'Industrial Chemistry', 'Excel Modeling'
  ],
  [Programme.CIVIL_ENG]: [
    'AutoCAD', 'Civil 3D', 'Revit', 'Structural Analysis', 'STAAD Pro', 'ETABS',
    'Geotechnical Engineering', 'Surveying', 'GIS', 'Concrete Technology',
    'Project Management', 'Primavera P6', 'Microsoft Project', 'Site Supervision',
    'Hydraulics', 'Environmental Engineering', 'Traffic Engineering', 'Cost Estimation'
  ],
  [Programme.EE_ENG]: [
    'Circuit Design', 'PCB Design', 'MATLAB', 'Simulink', 'PSpice', 'Multisim',
    'PLC Programming', 'SCADA', 'Automation', 'Power Systems Analysis', 'ETAP',
    'Microcontrollers', 'Arduino', 'Raspberry Pi', 'Verilog/VHDL', 'FPGA',
    'IoT', 'Signal Processing', 'C Programming', 'AutoCAD Electrical'
  ],
  [Programme.MECH_ENG]: [
    'SolidWorks', 'AutoCAD', 'CATIA', 'Creo', 'Ansys', 'Finite Element Analysis (FEA)',
    'Thermodynamics', 'Heat Transfer', 'Fluid Dynamics (CFD)', 'HVAC Systems',
    'Manufacturing Processes', 'CNC Machining', 'Robotics', 'Mechatronics',
    'Hydraulics & Pneumatics', 'Maintenance Engineering', 'Vibration Analysis', 'Materials Science'
  ],
  [Programme.PETRO_ENG]: [
    'Reservoir Engineering', 'Drilling Engineering', 'Production Technology', 
    'Petrel', 'Eclipse', 'CMG', 'Well Logging', 'Formation Evaluation',
    'Offshore Operations', 'EOR (Enhanced Oil Recovery)', 'Geology', 
    'Reservoir Simulation', 'Well Testing', 'HSE Management', 'Data Analytics'
  ],
  [Programme.MANAGEMENT]: [
    'Project Management', 'Strategic Planning', 'Business Analysis', 'Market Research',
    'Digital Marketing', 'SEO/SEM', 'Social Media Management', 'Content Creation',
    'Financial Modeling', 'Accounting', 'Excel (Advanced)', 'SAP', 'Tableau',
    'Human Resource Management', 'Recruitment', 'Organizational Behavior',
    'Supply Chain Management', 'Logistics', 'Procurement', 'Leadership'
  ],
  [Programme.APPLIED_SCI]: [
    'Lab Analysis', 'Spectroscopy (NMR, IR, UV-Vis)', 'Chromatography (HPLC, GC)', 
    'Data Analysis', 'Research Methodology', 'Scientific Writing', 
    'Materials Characterization', 'Nanotechnology', 'Chemical Synthesis', 
    'Quality Control', 'Microbiology', 'Biochemistry', 'Environmental Monitoring'
  ],
  [Programme.GEOSCIENCE]: [
    'GIS', 'ArcGIS', 'QGIS', 'Seismic Interpretation', 'Petrel', 
    'Geological Mapping', 'Remote Sensing', 'Earth Science', 'Sedimentology',
    'Stratigraphy', 'Mineralogy', 'Field Work', 'Core Logging', 'Geochemistry'
  ]
};

export const PROGRAMME_OPTIONS = Object.values(Programme);
export const LOCATION_OPTIONS = Object.values(LocationPreference);

// Fallback data for testing without API Key or on error
export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: '1',
    company: 'PETRONAS Digital',
    role: 'Software Engineer Intern',
    department: 'Computing / IT',
    location: 'Kuala Lumpur',
    allowance: 1200,
    suitabilityScore: 94,
    requiredSkills: ['React', 'Cloud Computing', 'Agile'],
    description: 'Join the digital transformation team to build next-gen applications for the energy sector.',
    fuzzyEvaluation: {
      cgpaLevel: 'High',
      skillMatch: 'Excellent',
      allowanceMatch: 'High',
      departmentMatch: 'Exact'
    }
  },
  {
    id: '2',
    company: 'Shell Malaysia',
    role: 'Process Engineering Intern',
    department: 'Chemical Engineering',
    location: 'Sarawak',
    allowance: 1500,
    suitabilityScore: 88,
    requiredSkills: ['Aspen HYSYS', 'Process Safety', 'Thermodynamics'],
    description: 'Support upstream operations optimization and process safety reviews in Miri.',
    fuzzyEvaluation: {
      cgpaLevel: 'High',
      skillMatch: 'Good',
      allowanceMatch: 'High',
      departmentMatch: 'Exact'
    }
  },
  {
    id: '3',
    company: 'Gamuda Berhad',
    role: 'Civil Engineering Trainee',
    department: 'Civil Engineering',
    location: 'Selangor',
    allowance: 1100,
    suitabilityScore: 82,
    requiredSkills: ['AutoCAD', 'Site Supervision', 'Project Management'],
    description: 'On-site exposure to major infrastructure projects including MRT construction.',
    fuzzyEvaluation: {
      cgpaLevel: 'Medium',
      skillMatch: 'Good',
      allowanceMatch: 'Medium',
      departmentMatch: 'Exact'
    }
  },
  {
    id: '4',
    company: 'Intel Malaysia',
    role: 'Chip Design Intern',
    department: 'Electrical & Electronics',
    location: 'Penang',
    allowance: 1600,
    suitabilityScore: 90,
    requiredSkills: ['Verilog', 'Circuit Design', 'Python'],
    description: 'Work with the design team on next-generation processor validation and testing.',
    fuzzyEvaluation: {
      cgpaLevel: 'High',
      skillMatch: 'Excellent',
      allowanceMatch: 'High',
      departmentMatch: 'Exact'
    }
  },
  {
    id: '5',
    company: 'Maybank',
    role: 'Business Analyst Intern',
    department: 'Business Management',
    location: 'Kuala Lumpur',
    allowance: 1300,
    suitabilityScore: 78,
    requiredSkills: ['Excel Analytics', 'Communication', 'Financial Modeling'],
    description: 'Assist in strategic planning and performance analysis for the group strategy team.',
    fuzzyEvaluation: {
      cgpaLevel: 'Medium',
      skillMatch: 'Fair',
      allowanceMatch: 'Medium',
      departmentMatch: 'High'
    }
  }
];