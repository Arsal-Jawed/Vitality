import React, { useState } from 'react';
import { UserProfile, HealthPlan } from './types';
import { generateHealthPlan } from './services/geminiService';
import Onboarding from './components/Onboarding';
import PlanDisplay from './components/PlanDisplay';
import { HeartPulse } from 'lucide-react';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [plan, setPlan] = useState<HealthPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleProfileComplete = async (userProfile: UserProfile) => {
    setProfile(userProfile);
    setLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateHealthPlan(userProfile);
      setPlan(generatedPlan);
    } catch (err) {
      setError("Failed to generate plan. Please verify your API Key and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setProfile(null);
    setPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600">
            <div className="bg-emerald-600 text-white p-1.5 rounded-lg">
               <HeartPulse size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">Vitality<span className="text-emerald-600">AI</span></span>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Your Personal AI Health Advisor
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-8 flex items-center justify-between animate-fade-in">
             <span>{error}</span>
             <button onClick={() => setError(null)} className="text-sm font-bold underline">Dismiss</button>
          </div>
        )}

        {!plan ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <Onboarding onComplete={handleProfileComplete} isLoading={loading} />
            
            {loading && (
               <div className="mt-8 text-center text-slate-500 animate-pulse text-sm">
                 <p>Consulting nutritional databases...</p>
                 <p className="mt-1">Designing exercise regimen...</p>
               </div>
            )}
          </div>
        ) : (
          <PlanDisplay plan={plan} onReset={resetApp} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} VitalityAI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
