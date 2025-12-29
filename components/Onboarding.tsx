import React, { useState } from 'react';
import { UserProfile, Gender, HealthGoal } from '../types';
import { Activity, Apple, Target, Scale, User, ChevronRight } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  isLoading: boolean;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, isLoading }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    gender: Gender.MALE,
    goal: HealthGoal.GENERAL_WELLBEING
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.age && formData.weight && formData.goal && formData.gender) {
      onComplete(formData as UserProfile);
    }
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const goals = [
    { value: HealthGoal.LOSE_WEIGHT, icon: <Scale className="w-6 h-6" />, label: "Lose Weight", desc: "Burn fat & lean out" },
    { value: HealthGoal.BUILD_MUSCLE, icon: <Activity className="w-6 h-6" />, label: "Build Muscle", desc: "Gain strength & size" },
    { value: HealthGoal.IMPROVE_ENDURANCE, icon: <Target className="w-6 h-6" />, label: "Endurance", desc: "Boost stamina" },
    { value: HealthGoal.GENERAL_WELLBEING, icon: <Apple className="w-6 h-6" />, label: "Well-being", desc: "Feel healthier daily" },
  ];

  return (
    <div className="max-w-2xl mx-auto w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="h-2 bg-emerald-100 w-full">
        <div 
          className="h-full bg-emerald-500 transition-all duration-500 ease-out"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="p-8 md:p-12">
        {step === 1 && (
          <div className="animate-fade-in space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-slate-900">Let's get to know you</h2>
              <p className="text-slate-500">To build the perfect plan, we need some basics.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Alex"
                  value={formData.name || ''}
                  onChange={(e) => updateField('name', e.target.value)}
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    placeholder="25"
                    value={formData.age || ''}
                    onChange={(e) => updateField('age', parseInt(e.target.value))}
                  />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    placeholder="70"
                    value={formData.weight || ''}
                    onChange={(e) => updateField('weight', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
                <div className="flex gap-4">
                  {[Gender.MALE, Gender.FEMALE, Gender.OTHER].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => updateField('gender', g)}
                      className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-all ${
                        formData.gender === g 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                          : 'border-slate-200 text-slate-600 hover:border-emerald-300'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                disabled={!formData.name || !formData.age || !formData.weight}
                onClick={handleNext}
                className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next Step <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-slate-900">What's your main goal?</h2>
              <p className="text-slate-500">We'll tailor the intensity and nutrition to match.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => (
                <button
                  key={goal.value}
                  onClick={() => updateField('goal', goal.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all hover:shadow-md ${
                    formData.goal === goal.value
                      ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500'
                      : 'border-slate-100 hover:border-emerald-200 bg-white'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                    formData.goal === goal.value ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {goal.icon}
                  </div>
                  <div className="font-semibold text-slate-900">{goal.label}</div>
                  <div className="text-sm text-slate-500">{goal.desc}</div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex justify-between">
              <button onClick={handleBack} className="text-slate-500 hover:text-slate-800 font-medium">
                Back
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                Final Step <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in space-y-6">
             <div className="space-y-2">
              <h2 className="text-3xl font-bold text-slate-900">Any dietary preferences?</h2>
              <p className="text-slate-500">Tell us what you love or avoid (optional).</p>
            </div>

            <textarea
              className="w-full h-32 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              placeholder="e.g. Vegetarian, Keto, No nuts, Love pasta..."
              value={formData.dietaryPreferences || ''}
              onChange={(e) => updateField('dietaryPreferences', e.target.value)}
            />

            <div className="pt-4 flex justify-between items-center">
              <button onClick={handleBack} className="text-slate-500 hover:text-slate-800 font-medium">
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-800 disabled:opacity-70 transition-colors shadow-lg shadow-emerald-500/20"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    Generate My Plan <Activity size={20} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
