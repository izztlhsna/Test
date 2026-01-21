import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  Legend,
  CartesianGrid
} from 'recharts';
import { Internship, StudentProfile } from '../types';

interface VisualizationProps {
  internships: Internship[];
  studentProfile: StudentProfile;
}

export const SuitabilityBarChart: React.FC<{ data: Internship[] }> = ({ data }) => {
  return (
    <div className="h-96 w-full bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Suitability Comparison</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis 
            dataKey="company" 
            type="category" 
            width={100} 
            tick={{ fontSize: 10, fill: '#64748b' }} 
            interval={0}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey="suitabilityScore" radius={[0, 4, 4, 0]} barSize={20}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.suitabilityScore > 85 ? '#4f46e5' : entry.suitabilityScore > 70 ? '#818cf8' : '#cbd5e1'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const SkillRadarChart: React.FC<{ internship: Internship; studentSkills: string[]; preferredLocation: string }> = ({ internship, studentSkills, preferredLocation }) => {
  // Mock data generation for the radar chart to visualize "Fuzzy Logic" dimensions
  // In a real system, these values would be computed mathematically.
  // Here we derive them for visualization from the fuzzy tags.

  const getFuzzyValue = (level: string) => {
    switch (level) {
      case 'High': case 'Excellent': case 'Exact': return 100;
      case 'Medium': case 'Good': return 75;
      case 'Fair': return 50;
      case 'Low': case 'Poor': return 25;
      default: return 50;
    }
  };

  // Simple fuzzy logic for location matching visualization
  const getLocationScore = (internshipLoc: string, preferred: string) => {
     if (internshipLoc.toLowerCase().includes(preferred.toLowerCase())) return 100;
     if (internshipLoc.includes('Remote')) return 90;
     if (preferred.includes('Kuala Lumpur') && internshipLoc.includes('Selangor')) return 80; // Close proximity logic
     if (preferred.includes('Selangor') && internshipLoc.includes('Kuala Lumpur')) return 80;
     return 40;
  };

  const data = [
    { subject: 'CGPA Match', A: getFuzzyValue(internship.fuzzyEvaluation.cgpaLevel), fullMark: 100 },
    { subject: 'Skill Overlap', A: getFuzzyValue(internship.fuzzyEvaluation.skillMatch), fullMark: 100 },
    { subject: 'Allowance', A: getFuzzyValue(internship.fuzzyEvaluation.allowanceMatch), fullMark: 100 },
    { subject: 'Location', A: getLocationScore(internship.location, preferredLocation), fullMark: 100 },
    { subject: 'Dept. Fit', A: getFuzzyValue(internship.fuzzyEvaluation.departmentMatch), fullMark: 100 }, // Added Department Fit
  ];

  return (
    <div className="h-64 w-full bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wider">Fuzzy Match Analysis</h3>
      <p className="text-xs text-slate-400 mb-2 text-center">{internship.company}</p>
      <ResponsiveContainer width="100%" height="85%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Match"
            dataKey="A"
            stroke="#4f46e5"
            strokeWidth={2}
            fill="#6366f1"
            fillOpacity={0.3}
          />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};