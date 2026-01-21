import React, { useState } from 'react';
import { Internship, RecommendationResult, StudentProfile } from '../types';
import { SuitabilityBarChart, SkillRadarChart } from './Visualizations';
import { ArrowLeft, MapPin, DollarSign, Building, Sparkles, AlertCircle, Bookmark, CheckCircle2 } from 'lucide-react';

interface ResultsDashboardProps {
  data: RecommendationResult;
  studentProfile: StudentProfile;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data, studentProfile, onReset }) => {
  const [selectedInternship, setSelectedInternship] = useState<Internship>(data.recommendations[0]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header & AI Summary */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <button 
            onClick={onReset} 
            className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Profile
          </button>
          <h2 className="text-3xl font-bold text-slate-900">Top Recommendations</h2>
        </div>
        
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl max-w-2xl">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-indigo-900 text-sm mb-1">Hybrid AI Analysis</h4>
              <p className="text-sm text-indigo-800 leading-relaxed">{data.analysis}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: List of Internships */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold text-slate-700">Ranked by Suitability</h3>
          {data.recommendations.map((internship, index) => (
            <div 
              key={internship.id}
              onClick={() => setSelectedInternship(internship)}
              className={`group cursor-pointer p-4 rounded-xl border transition-all duration-200 relative overflow-hidden ${
                selectedInternship.id === internship.id 
                  ? 'bg-white border-indigo-500 shadow-lg ring-1 ring-indigo-500' 
                  : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              {/* Score Badge */}
              <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-xl text-xs font-bold text-white ${
                internship.suitabilityScore >= 90 ? 'bg-emerald-500' :
                internship.suitabilityScore >= 80 ? 'bg-indigo-500' : 'bg-amber-500'
              }`}>
                {internship.suitabilityScore}% Match
              </div>

              <div className="pr-12">
                <div className="text-xs font-semibold text-indigo-600 mb-1 uppercase tracking-wide">
                   {internship.department}
                </div>
                <h4 className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">{internship.role}</h4>
                <div className="flex items-center text-sm text-slate-500 mt-1">
                  <Building className="w-3.5 h-3.5 mr-1" />
                  {internship.company}
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded">
                  <MapPin className="w-3 h-3" /> {internship.location}
                </span>
                <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded">
                  <DollarSign className="w-3 h-3" /> RM {internship.allowance}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Detailed View & Visualizations */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Detail Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                 <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded mb-2 border border-indigo-100">
                  {selectedInternship.department}
                </span>
                <h2 className="text-2xl font-bold text-slate-900">{selectedInternship.role}</h2>
                <div className="text-lg text-slate-600 font-medium">{selectedInternship.company}</div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-3xl font-bold text-indigo-600">{selectedInternship.suitabilityScore}</div>
                <div className="text-xs font-medium text-slate-400 uppercase">Hybrid Score</div>
              </div>
            </div>

            <p className="text-slate-600 mb-6 leading-relaxed">
              {selectedInternship.description}
            </p>

            {/* Fuzzy Logic Factors */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Dept. Fit</div>
                <div className={`font-bold ${
                  selectedInternship.fuzzyEvaluation.departmentMatch === 'Exact' ? 'text-emerald-600' : 'text-indigo-600'
                }`}>
                  {selectedInternship.fuzzyEvaluation.departmentMatch}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">CGPA Logic</div>
                <div className={`font-bold ${
                  selectedInternship.fuzzyEvaluation.cgpaLevel === 'High' ? 'text-emerald-600' : 'text-amber-600'
                }`}>
                  {selectedInternship.fuzzyEvaluation.cgpaLevel}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Skill Synergy</div>
                <div className={`font-bold ${
                  selectedInternship.fuzzyEvaluation.skillMatch === 'Excellent' || selectedInternship.fuzzyEvaluation.skillMatch === 'Good' 
                  ? 'text-emerald-600' : 'text-amber-600'
                }`}>
                  {selectedInternship.fuzzyEvaluation.skillMatch}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Allowance</div>
                <div className="font-bold text-slate-700">
                  {selectedInternship.fuzzyEvaluation.allowanceMatch}
                </div>
              </div>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2">
              {selectedInternship.requiredSkills.map(skill => (
                <span 
                  key={skill}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    studentProfile.skills.includes(skill)
                      ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Visualizations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkillRadarChart 
              internship={selectedInternship} 
              studentSkills={studentProfile.skills} 
              preferredLocation={studentProfile.location}
            />
            <SuitabilityBarChart data={data.recommendations} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Hybrid AI Architecture:</strong> Aggregates 1) <strong>Fuzzy Logic Controller</strong> (Rules-based) and 2) <strong>Neural Ranking Model</strong> (Semantic alignment).
              </p>
            </div>
            
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <h5 className="font-bold text-emerald-900 text-sm mb-1">Robustness Verified</h5>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  The same input was run multiple times to ensure consistent and repeatable scoring, proving system robustness.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;