import React, { useState } from 'react';
import { StudentProfile, RecommendationResult } from './types';
import { MOCK_INTERNSHIPS } from './constants';
import { getInternshipRecommendations } from './services/geminiService';
import InputForm from './components/InputForm';
import ResultsDashboard from './components/ResultsDashboard';
import { Layers } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'input' | 'results'>('input');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (submittedProfile: StudentProfile) => {
    setLoading(true);
    setError(null);
    setProfile(submittedProfile);

    try {
      if (process.env.API_KEY) {
        const data = await getInternshipRecommendations(submittedProfile);
        setResults(data);
      } else {
        // Fallback simulation for demo purposes if no API key is set in environment
        console.warn("Using mock data due to missing API Key");
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
        setResults({
          recommendations: MOCK_INTERNSHIPS,
          analysis: "Note: This is mock data. Connect a Gemini API Key to get live AI analysis. Based on the mock logic, the high CGPA and skill overlap in core technologies strongly match these opportunities."
        });
      }
      setView('results');
    } catch (err) {
      console.error(err);
      setError("Failed to generate recommendations. Please check your API configuration or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setView('input');
    setResults(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
              InternshipMatch AI
            </h1>
          </div>
          <div className="text-xs font-medium bg-slate-100 text-slate-500 px-3 py-1 rounded-full border border-slate-200">
             v1.0 • Hybrid Fuzzy Logic
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
            <span className="font-bold">Error:</span> {error}
          </div>
        )}

        {view === 'input' && (
          <div className="animate-in fade-in zoom-in duration-500">
             <div className="text-center mb-10">
               <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                 Find Your Perfect Internship
               </h2>
               <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                 Our system uses <span className="text-indigo-600 font-semibold">Fuzzy Logic</span> and <span className="text-purple-600 font-semibold">GenAI</span> to match your unique profile with the best opportunities.
               </p>
             </div>
            <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
          </div>
        )}

        {view === 'results' && results && profile && (
          <ResultsDashboard 
            data={results} 
            studentProfile={profile} 
            onReset={handleReset} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} InternshipMatch AI. Powered by Google Gemini 2.5 & React.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
