import React, { useState, useEffect } from 'react';
import { StudentProfile, Programme, LocationPreference } from '../types';
import { PROGRAMME_OPTIONS, LOCATION_OPTIONS, DEPARTMENT_SKILLS, DEPARTMENT_MAJORS } from '../constants';
import { Briefcase, GraduationCap, MapPin, DollarSign, Code2, ArrowRight, BookOpen } from 'lucide-react';

interface InputFormProps {
  onSubmit: (profile: StudentProfile) => void;
  isLoading: boolean;
}

const MAX_SKILLS = 5;

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [profile, setProfile] = useState<StudentProfile>({
    cgpa: 3.5,
    skills: [],
    minAllowance: 500,
    maxAllowance: 2000,
    programme: Programme.COMPUTING, // Default
    major: DEPARTMENT_MAJORS[Programme.COMPUTING][0], // Default Major
    location: LocationPreference.SELANGOR
  });

  const [availableSkills, setAvailableSkills] = useState<string[]>([]);
  const [availableMajors, setAvailableMajors] = useState<string[]>([]);

  // Update available majors and skills when programme changes
  useEffect(() => {
    const majors = DEPARTMENT_MAJORS[profile.programme] || [];
    const skills = DEPARTMENT_SKILLS[profile.programme] || [];
    
    setAvailableMajors(majors);
    setAvailableSkills(skills);
    
    // Reset major and clear skills when department changes
    setProfile(prev => ({ 
      ...prev, 
      major: majors[0] || '', 
      skills: [] 
    }));
  }, [profile.programme]);

  const handleSkillToggle = (skill: string) => {
    setProfile(prev => {
      const exists = prev.skills.includes(skill);
      if (exists) {
        return { ...prev, skills: prev.skills.filter(s => s !== skill) };
      }
      if (prev.skills.length >= MAX_SKILLS) return prev; // Limit max skills
      return { ...prev, skills: [...prev.skills, skill] };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 px-8 py-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6" />
            Student Profile
          </h2>
          <p className="text-indigo-100 mt-2">Enter your academic details to get AI-powered recommendations.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Programme & Major */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-500" /> UTP Department
              </label>
              <select
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
                value={profile.programme}
                onChange={e => setProfile({ ...profile, programme: e.target.value as Programme })}
              >
                {PROGRAMME_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-500" /> Major / Specialization
              </label>
              <select
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
                value={profile.major}
                onChange={e => setProfile({ ...profile, major: e.target.value })}
              >
                {availableMajors.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>

          {/* CGPA */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <span className="font-serif italic font-bold text-indigo-500">4.0</span> Current CGPA
            </label>
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
               <input
                type="range"
                min="0"
                max="4.0"
                step="0.01"
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                value={profile.cgpa}
                onChange={e => setProfile({ ...profile, cgpa: parseFloat(e.target.value) })}
              />
              <span className="text-lg font-bold text-slate-700 w-16 text-center bg-white py-1 rounded shadow-sm border border-slate-100">
                {profile.cgpa.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Location & Allowance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-500" /> Preferred State
              </label>
              <select
                 className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={profile.location}
                onChange={e => setProfile({ ...profile, location: e.target.value as LocationPreference })}
              >
                {LOCATION_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-indigo-500" /> Allowance (RM)
              </label>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-indigo-500 outline-none"
                  value={profile.minAllowance}
                  onChange={e => setProfile({...profile, minAllowance: parseInt(e.target.value)})}
                />
                <span className="font-medium text-slate-400">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-indigo-500 outline-none"
                  value={profile.maxAllowance}
                  onChange={e => setProfile({...profile, maxAllowance: parseInt(e.target.value)})}
                />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-500" /> Top Skills (Max {MAX_SKILLS})
              </label>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                profile.skills.length === MAX_SKILLS ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
              }`}>
                Selected: {profile.skills.length} / {MAX_SKILLS}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-xl border border-slate-200 min-h-[120px] max-h-[240px] overflow-y-auto">
              {availableSkills.map(skill => {
                const isSelected = profile.skills.includes(skill);
                const isDisabled = !isSelected && profile.skills.length >= MAX_SKILLS;
                
                return (
                  <button
                    key={skill}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleSkillToggle(skill)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                      isSelected 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                        : isDisabled
                          ? 'bg-slate-100 text-slate-300 border-slate-100 cursor-not-allowed'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400 hover:text-indigo-600'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
              {availableSkills.length === 0 && (
                <p className="text-sm text-slate-400 italic w-full text-center py-4">
                  Select a department to see relevant skills.
                </p>
              )}
            </div>
            <p className="text-xs text-slate-400 text-right">
              * Pick up to {MAX_SKILLS} skills that best describe your expertise.
            </p>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
                isLoading 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl transform hover:-translate-y-0.5'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Running Matching Engine...
                </>
              ) : (
                <>
                  Find Internships <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputForm;