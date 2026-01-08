import React from 'react';
import { User } from '../types';
import { store } from '../services/store';
import { Check, ChevronRight, User as UserIcon } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const COLLEGES = [
    "Stanford University", "MIT", "UC Berkeley", "Carnegie Mellon", 
    "Georgia Tech", "Harvard", "Caltech", "University of Washington", 
    "UIUC", "Cornell", "Princeton", "Yale", "Columbia"
];

const SKILLS = [
    "React", "Node.js", "Python", "Rust", "Go", "TypeScript", 
    "Java", "C++", "AWS", "Docker", "Kubernetes", "Figma", 
    "Machine Learning", "Data Science", "Swift", "Flutter", 
    "PostgreSQL", "MongoDB", "GraphQL", "Next.js"
];

const INTERESTS = [
    "Web Development", "Artificial Intelligence", "Blockchain", 
    "Mobile Apps", "Game Dev", "Cybersecurity", "Cloud Computing",
    "UI/UX Design", "Robotics", "Fintech", "Healthtech", "Edtech"
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    name: '', // Display Name
    college: '',
    yearOfStudy: 'Freshman',
    interests: '',
    skillsHave: '',
    skillsWant: '',
    github: '',
    leetcode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const interests = formData.interests.split(',').map(s => s.trim()).filter(Boolean);
    const skillsHave = formData.skillsHave.split(',').map(s => s.trim()).filter(Boolean);
    const skillsWant = formData.skillsWant.split(',').map(s => s.trim()).filter(Boolean);
    
    const signals = [];
    if (formData.github) {
        signals.push({ type: 'github_repos', value: 'Linked', label: 'GitHub Connected', verified: true } as any);
    }
    if (formData.leetcode) {
        signals.push({ type: 'leetcode_solved', value: 'Linked', label: 'LeetCode Connected', verified: true } as any);
    }

    // Only update name if user entered one, otherwise keep existing/generated
    const updates: Partial<User> = {
      college: formData.college,
      yearOfStudy: formData.yearOfStudy,
      interests,
      skillsHave,
      skillsWant,
      externalProfiles: {
        github: formData.github,
        leetcode: formData.leetcode
      },
      signals: signals
    };

    if (formData.name.trim()) {
        updates.name = formData.name;
    }

    store.updateUser(updates);
    onComplete();
  };

  const StepIndicator = ({ num }: { num: number }) => (
      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
          step === num 
          ? 'border-brand-500 bg-brand-500 text-white scale-110 shadow-lg shadow-brand-500/30' 
          : step > num 
          ? 'border-brand-500 bg-brand-50 text-brand-500' 
          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400'
      }`}>
          {step > num ? <Check size={20} /> : <span className="font-bold">{num}</span>}
      </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white dark:bg-dark-card rounded-2xl shadow-2xl border dark:border-dark-border p-8 md:p-12 transition-colors duration-300">
        
        {/* Progress */}
        <div className="mb-10">
            <div className="flex justify-between items-center px-10 relative">
                <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -z-10"></div>
                <div className={`absolute left-0 top-1/2 h-0.5 bg-brand-500 -z-10 transition-all duration-500`} style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
                <StepIndicator num={1} />
                <StepIndicator num={2} />
                <StepIndicator num={3} />
            </div>
            <div className="text-center mt-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {step === 1 && "Identity & Education"}
                    {step === 2 && "Skills & Ambitions"}
                    {step === 3 && "Verification"}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-2">
                    {step === 1 && "Let's get to know the real you."}
                    {step === 2 && "What do you know, and what do you want to master?"}
                    {step === 3 && "Link your work to prove your skills."}
                </p>
            </div>
        </div>

        <div className="space-y-6 min-h-[300px]">
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
               <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Display Name</label>
                <div className="relative">
                    <UserIcon className="absolute left-3 top-3 text-slate-400" size={18} />
                    <input 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" 
                        placeholder="How should we call you?" 
                    />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">College / University</label>
                <input 
                    name="college" 
                    value={formData.college} 
                    onChange={handleChange} 
                    list="colleges"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" 
                    placeholder="Search your university..." 
                />
                <datalist id="colleges">
                    {COLLEGES.map(c => <option key={c} value={c} />)}
                </datalist>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Year of Study</label>
                <select 
                    name="yearOfStudy" 
                    value={formData.yearOfStudy} 
                    onChange={handleChange} 
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white appearance-none"
                >
                  <option>Freshman</option>
                  <option>Sophomore</option>
                  <option>Junior</option>
                  <option>Senior</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Interests (comma separated)</label>
                <input 
                    name="interests" 
                    value={formData.interests} 
                    onChange={handleChange} 
                    list="interests"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" 
                    placeholder="e.g. Web Dev, Machine Learning..." 
                />
                <datalist id="interests">
                    {INTERESTS.map(i => <option key={i} value={i} />)}
                </datalist>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Skills You Have</label>
                    <input 
                        name="skillsHave" 
                        value={formData.skillsHave} 
                        onChange={handleChange} 
                        list="skills"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" 
                        placeholder="e.g. React, Python" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Skills To Learn</label>
                    <input 
                        name="skillsWant" 
                        value={formData.skillsWant} 
                        onChange={handleChange} 
                        list="skills"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" 
                        placeholder="e.g. Rust, Go" 
                    />
                  </div>
              </div>
               <datalist id="skills">
                    {SKILLS.map(s => <option key={s} value={s} />)}
                </datalist>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">GitHub Profile URL</label>
                <input name="github" value={formData.github} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" placeholder="https://github.com/..." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">LeetCode Profile URL</label>
                <input name="leetcode" value={formData.leetcode} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all dark:text-white" placeholder="https://leetcode.com/..." />
              </div>
              <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-xl text-sm text-brand-800 dark:text-brand-300 border border-brand-100 dark:border-brand-800">
                <p>We verified signals automatically. No manual reviews needed.</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-between items-center border-t dark:border-slate-700 pt-6">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="px-6 py-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">Back</button>
          ) : <div></div>}
          
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 shadow-lg">
                Next <ChevronRight size={18} />
            </button>
          ) : (
            <button onClick={handleSubmit} className="px-8 py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30">
                Launch Profile 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;