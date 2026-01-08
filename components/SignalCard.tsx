import React from 'react';
import { ShieldCheck, GitBranch, Code, Trophy, Star, CheckCircle } from 'lucide-react';
import { User } from '../types';

interface SignalCardProps {
  signal: User['signals'][0];
  onVerify?: () => void;
}

const SignalCard: React.FC<SignalCardProps> = ({ signal, onVerify }) => {
  const getIcon = () => {
    switch (signal.type) {
      case 'github_repos': return <GitBranch className="text-gray-700 dark:text-gray-300" />;
      case 'leetcode_solved': return <Code className="text-yellow-600 dark:text-yellow-400" />;
      case 'hackathons': return <Trophy className="text-brand-600 dark:text-brand-400" />;
      default: return <Star className="text-purple-600 dark:text-purple-400" />;
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border dark:border-slate-700 rounded-lg p-4 flex items-center justify-between shadow-sm transition-colors">
      <div className="flex items-center space-x-4">
        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-full">
            {getIcon()}
        </div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">{signal.label}</p>
            <div className="flex items-center space-x-2">
                <p className="text-xl font-bold text-slate-800 dark:text-white truncate max-w-[150px]">{signal.value}</p>
                {signal.verified && (
                    <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 border border-green-200 dark:border-green-800">
                        <CheckCircle size={10} /> Verified
                    </span>
                )}
            </div>
        </div>
      </div>
      {onVerify && !signal.verified && (
          <button 
            onClick={onVerify} 
            className="text-xs border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-700 dark:hover:text-green-400 hover:border-green-200 dark:hover:border-green-800 px-3 py-1.5 rounded-lg transition-colors"
          >
              Verify
          </button>
      )}
    </div>
  );
};

export default SignalCard;