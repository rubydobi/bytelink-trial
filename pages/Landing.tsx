import React from 'react';
import { store } from '../services/store';
import { User } from '../types';
import { ArrowRight, User as UserIcon, Shield, Sparkles, Zap, Sun, Moon } from 'lucide-react';

interface LandingProps {
  onLogin: (userId?: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [availableUsers, setAvailableUsers] = React.useState<User[]>([]);
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  React.useEffect(() => {
    setAvailableUsers(store.getUsers());
     if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      html.classList.add('light');
      setIsDarkMode(false);
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  const handleLogin = async (userId?: string) => {
    setIsLoading(true);
    await onLogin(userId);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-500 relative overflow-hidden flex flex-col">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-green-500/20 rounded-full blur-[100px]"></div>
      </div>

      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
              <span className="w-10 h-10 bg-gradient-to-br from-brand-500 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/30">B</span>
              <span className="font-bold text-2xl text-slate-800 dark:text-white tracking-tight">ByteLink</span>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:scale-110">
              {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-brand-900" />}
          </button>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
        <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-700/50 text-brand-700 dark:text-brand-300 text-sm font-medium">
                    <Sparkles size={16} />
                    <span>The Future of Student Collaboration</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    Build Projects. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500">Verify Skills.</span> <br />
                    Ship Together.
                </h1>
                
                <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    A next-gen platform for students to find collaborators, manage projects with AI assistance, and signal their true potential through verified achievements.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                     <button onClick={() => handleLogin()} className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-xl shadow-brand-500/20 transition-all hover:scale-105 flex items-center justify-center gap-2">
                         <UserIcon size={20} /> Create Account
                     </button>
                     <a href="#demo" className="px-8 py-4 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-200 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                         View Demo <ArrowRight size={20} />
                     </a>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-center lg:text-left">
                        <div className="font-bold text-2xl text-slate-900 dark:text-white">500+</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Verified Skills</div>
                    </div>
                    <div className="text-center lg:text-left">
                        <div className="font-bold text-2xl text-slate-900 dark:text-white">100%</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">AI Transparency</div>
                    </div>
                     <div className="text-center lg:text-left">
                        <div className="font-bold text-2xl text-slate-900 dark:text-white">Zero</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Arbitrary Rankings</div>
                    </div>
                </div>
            </div>

            {/* Login / Demo Selection Card */}
            <div id="demo" className="glass dark:bg-dark-card/50 p-8 rounded-3xl border border-white/20 dark:border-slate-700 shadow-2xl backdrop-blur-xl">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Explore as a Persona</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Jump straight into the experience.</p>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                    {availableUsers.map(user => (
                        <button 
                            key={user.id}
                            onClick={() => handleLogin(user.id)}
                            disabled={isLoading}
                            className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 transition-all group text-left"
                        >
                            <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 shadow-sm" />
                            <div className="flex-1 min-w-0">
                                <p className="font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-600 dark:group-hover:text-brand-400">{user.name}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.college}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center text-slate-400 group-hover:text-brand-500 group-hover:scale-110 transition-all">
                                <ArrowRight size={16} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Landing;