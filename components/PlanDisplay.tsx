import React, { useState } from 'react';
import { HealthPlan } from '../types';
import { 
  Utensils, 
  Dumbbell, 
  Clock, 
  Flame, 
  Info, 
  CheckCircle2, 
  RefreshCw,
  TrendingUp,
  Droplet
} from 'lucide-react';

interface PlanDisplayProps {
  plan: HealthPlan;
  onReset: () => void;
}

const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onReset }) => {
  const [activeTab, setActiveTab] = useState<'workout' | 'nutrition'>('workout');

  return (
    <div className="animate-fade-in pb-12">
      {/* Header Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-3">
              <TrendingUp size={14} /> Personalized AI Plan
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{plan.title}</h1>
            <p className="text-slate-600 max-w-2xl leading-relaxed">{plan.summary}</p>
          </div>
          <div className="flex flex-col items-center justify-center bg-slate-50 p-4 rounded-xl border border-slate-100 min-w-[140px]">
            <span className="text-slate-500 text-sm font-medium">Daily Target</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-emerald-600">{plan.dailyCaloriesTarget}</span>
              <span className="text-sm text-slate-400">kcal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('workout')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'workout'
              ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Dumbbell size={18} /> Workout Routine
        </button>
        <button
          onClick={() => setActiveTab('nutrition')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'nutrition'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Utensils size={18} /> Diet Plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {activeTab === 'workout' && (
            <div className="space-y-4 animate-fade-in">
              {plan.exercises.map((ex, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{ex.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      ex.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      ex.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {ex.difficulty}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{ex.description}</p>
                  <div className="grid grid-cols-3 gap-4 border-t border-slate-50 pt-4">
                    <div className="text-center">
                      <div className="text-xs text-slate-400 uppercase tracking-wide">Sets</div>
                      <div className="font-semibold text-slate-900">{ex.sets}</div>
                    </div>
                    <div className="text-center border-l border-slate-100">
                      <div className="text-xs text-slate-400 uppercase tracking-wide">Reps</div>
                      <div className="font-semibold text-slate-900">{ex.reps}</div>
                    </div>
                    {ex.duration && (
                      <div className="text-center border-l border-slate-100">
                        <div className="text-xs text-slate-400 uppercase tracking-wide">Duration</div>
                        <div className="font-semibold text-slate-900">{ex.duration}</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div className="space-y-4 animate-fade-in">
              {plan.dietPlan.map((meal, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                      {meal.type === 'Breakfast' && <Utensils size={20} />}
                      {meal.type === 'Lunch' && <Clock size={20} />}
                      {meal.type === 'Dinner' && <Flame size={20} />}
                      {meal.type === 'Snack' && <Apple size={20} />}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{meal.name}</h3>
                      <span className="text-sm text-slate-500 font-medium uppercase">{meal.type} • {meal.calories} kcal</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Ingredients</div>
                    <div className="flex flex-wrap gap-2">
                      {meal.ingredients.map((ing, i) => (
                        <span key={i} className="bg-slate-50 text-slate-700 px-3 py-1 rounded-md text-sm border border-slate-100">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-lg p-3">
                    <div className="text-center">
                      <div className="text-xs text-slate-500">Protein</div>
                      <div className="font-semibold text-slate-900">{meal.protein}</div>
                    </div>
                    <div className="text-center border-l border-slate-200">
                      <div className="text-xs text-slate-500">Carbs</div>
                      <div className="font-semibold text-slate-900">{meal.carbs}</div>
                    </div>
                    <div className="text-center border-l border-slate-200">
                      <div className="text-xs text-slate-500">Fats</div>
                      <div className="font-semibold text-slate-900">{meal.fats}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar - Tips & Actions */}
        <div className="space-y-6">
          <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
             {/* Abstract circle decoration */}
             <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-emerald-800 rounded-full opacity-50 blur-2xl"></div>

             <h3 className="text-lg font-bold mb-4 flex items-center gap-2 relative z-10">
               <Droplet size={20} className="text-emerald-400"/> Wellness Tips
             </h3>
             <ul className="space-y-4 relative z-10">
               {plan.wellnessTips.map((tip, i) => (
                 <li key={i} className="flex gap-3 text-emerald-100 text-sm leading-relaxed">
                   <CheckCircle2 className="w-5 h-5 min-w-[20px] text-emerald-400" />
                   {tip}
                 </li>
               ))}
             </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100">
             <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
               <Info size={18} className="text-slate-400"/> Disclaimer
             </h3>
             <p className="text-xs text-slate-500 leading-relaxed mb-6">
               This plan is generated by AI for informational purposes only. Consult a healthcare professional before starting any new diet or exercise program.
             </p>
             
             <button 
                onClick={onReset}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
             >
               <RefreshCw size={18} /> Start New Plan
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple Icon component for unique use
const Apple: React.FC<{size?: number, className?: string}> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={props.size || 24} 
    height={props.size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={props.className}
  >
    <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>
  </svg>
);

export default PlanDisplay;
