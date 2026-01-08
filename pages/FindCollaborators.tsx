import React from 'react';
import { store } from '../services/store';
import { User, Project } from '../types';
import { Search, Filter, BookOpen, UserPlus, Eye, X, GraduationCap, Heart, Sparkles, Send } from 'lucide-react';

interface FindCollaboratorsProps {
  onViewProfile: (userId: string) => void;
}

const FindCollaborators: React.FC<FindCollaboratorsProps> = ({ onViewProfile }) => {
  const [collaborators, setCollaborators] = React.useState<User[]>([]);
  const [haveFilter, setHaveFilter] = React.useState('');
  const [wantFilter, setWantFilter] = React.useState('');
  const [collegeFilter, setCollegeFilter] = React.useState('');
  const [interestFilter, setInterestFilter] = React.useState('');
  const [inviteUser, setInviteUser] = React.useState<User | null>(null);
  const [myProjects, setMyProjects] = React.useState<Project[]>([]);
  
  const currentUser = store.getCurrentUser();

  React.useEffect(() => {
    setCollaborators(store.findCollaborators());
    if (currentUser) {
        setMyProjects(store.getProjects().filter(p => p.ownerId === currentUser.id));
    }
  }, [currentUser]);

  // Generate Match Reason Logic
  const getMatchReason = (user: User) => {
      const reasons = [];
      if (haveFilter && user.skillsHave.some(s => s.toLowerCase().includes(haveFilter.toLowerCase()))) {
          reasons.push(`Strong ${haveFilter} skills`);
      }
      if (wantFilter && user.skillsWant.some(s => s.toLowerCase().includes(wantFilter.toLowerCase()))) {
          reasons.push(`Eager to learn ${wantFilter}`);
      }
      if (collegeFilter && user.college?.toLowerCase().includes(collegeFilter.toLowerCase())) {
          reasons.push(`Goes to ${user.college}`);
      }
      if (interestFilter && user.interests.some(i => i.toLowerCase().includes(interestFilter.toLowerCase()))) {
          reasons.push(`Interested in ${interestFilter}`);
      }
      
      // Default heuristic if no filters
      if (reasons.length === 0 && currentUser) {
          const commonInterests = user.interests.filter(i => currentUser.interests.includes(i));
          if (commonInterests.length > 0) reasons.push(`Both like ${commonInterests[0]}`);
          
          const mentorship = user.skillsHave.filter(s => currentUser.skillsWant.includes(s));
          if (mentorship.length > 0) reasons.push(`Can help you learn ${mentorship[0]}`);
      }

      return reasons.length > 0 ? reasons.join(' • ') : "General Match";
  };

  const filteredCollaborators = collaborators.filter(user => {
    const matchesHave = haveFilter === '' || user.skillsHave.some(s => s.toLowerCase().includes(haveFilter.toLowerCase()));
    const matchesWant = wantFilter === '' || user.skillsWant.some(s => s.toLowerCase().includes(wantFilter.toLowerCase()));
    const matchesCollege = collegeFilter === '' || (user.college && user.college.toLowerCase().includes(collegeFilter.toLowerCase()));
    const matchesInterest = interestFilter === '' || user.interests.some(i => i.toLowerCase().includes(interestFilter.toLowerCase()));
    
    return matchesHave && matchesWant && matchesCollege && matchesInterest;
  });

  const handleSendRequest = (projectId: string) => {
    if (inviteUser) {
        store.sendInvitation(projectId, inviteUser.id);
        setInviteUser(null);
        alert(`Request sent to ${inviteUser.name}!`);
    }
  };

  // Datalists for Autocomplete
  const allSkills = Array.from(new Set(collaborators.flatMap(u => [...u.skillsHave, ...u.skillsWant])));
  const allColleges = Array.from(new Set(collaborators.map(u => u.college).filter(Boolean)));
  const allInterests = Array.from(new Set(collaborators.flatMap(u => u.interests)));

  return (
    <div className="space-y-6 relative">
      
      {/* Search Header */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border dark:border-dark-border shadow-sm transition-colors">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Find Collaborators</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
            Discover students who complement your skills.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t dark:border-slate-700">
            <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Has Skill</label>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        value={haveFilter}
                        onChange={(e) => setHaveFilter(e.target.value)}
                        list="skill-suggestions"
                        placeholder="React, Python..." 
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                </div>
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Wants to Learn</label>
                <div className="relative">
                    <BookOpen className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        value={wantFilter}
                        onChange={(e) => setWantFilter(e.target.value)}
                        list="skill-suggestions"
                        placeholder="Rust, Go..." 
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                </div>
            </div>
             <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">College</label>
                <div className="relative">
                    <GraduationCap className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        value={collegeFilter}
                        onChange={(e) => setCollegeFilter(e.target.value)}
                        list="college-suggestions"
                        placeholder="Stanford, MIT..." 
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                </div>
            </div>
             <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Interest</label>
                <div className="relative">
                    <Heart className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        value={interestFilter}
                        onChange={(e) => setInterestFilter(e.target.value)}
                        list="interest-suggestions"
                        placeholder="AI, Web Dev..." 
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                </div>
            </div>
        </div>
        
        {/* Datalists */}
        <datalist id="skill-suggestions">{allSkills.map(s => <option key={s} value={s} />)}</datalist>
        <datalist id="college-suggestions">{allColleges.map(c => <option key={c} value={c as string} />)}</datalist>
        <datalist id="interest-suggestions">{allInterests.map(i => <option key={i} value={i} />)}</datalist>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredCollaborators.map(user => {
            const matchReason = getMatchReason(user);
            
            return (
            <div key={user.id} className="bg-white dark:bg-dark-card rounded-2xl border dark:border-dark-border p-6 hover:shadow-lg hover:border-brand-300 dark:hover:border-brand-700 transition-all flex flex-col h-full group relative overflow-hidden">
                {/* Match Reason Banner */}
                {matchReason && (
                    <div className="absolute top-0 left-0 w-full bg-gradient-to-r from-brand-50 to-white dark:from-brand-900/30 dark:to-dark-card px-4 py-1.5 border-b dark:border-dark-border flex items-center gap-2 text-xs font-medium text-brand-700 dark:text-brand-300">
                        <Sparkles size={12} className="text-brand-500" />
                        {matchReason}
                    </div>
                )}

                <div className="flex items-start gap-4 mb-4 flex-1 pt-6">
                    <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-2xl object-cover bg-slate-100 dark:bg-slate-800" />
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate">{user.name}</h3>
                            <button onClick={() => onViewProfile(user.id)} className="text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 p-1">
                                <Eye size={18} />
                            </button>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user.college} • {user.yearOfStudy}</p>
                        
                        <div className="mt-3">
                            <div className="flex flex-wrap gap-1">
                                {user.skillsHave.slice(0, 4).map(skill => (
                                    <span key={skill} className={`text-xs px-2 py-0.5 rounded-full border ${
                                        haveFilter && skill.toLowerCase().includes(haveFilter.toLowerCase()) 
                                        ? 'bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-300 border-accent-200 dark:border-accent-800' 
                                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-700'
                                    }`}>
                                        {skill}
                                    </span>
                                ))}
                                {user.skillsHave.length > 4 && <span className="text-xs text-slate-400">+ more</span>}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 mb-6 pt-4 border-t border-slate-50 dark:border-slate-800">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Signals</h4>
                    {user.signals.length > 0 ? (
                        <div className="grid grid-cols-2 gap-2">
                            {user.signals.slice(0, 2).map((signal, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs bg-slate-50 dark:bg-slate-800 p-2 rounded border border-slate-100 dark:border-slate-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">{signal.label}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-slate-400 italic">No signals verified yet.</p>
                    )}
                </div>

                <div className="flex gap-3 mt-auto">
                    <button 
                        onClick={() => onViewProfile(user.id)}
                        className="flex-1 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm text-sm"
                    >
                        View Profile
                    </button>
                    <button 
                        onClick={() => setInviteUser(user)}
                        className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-2.5 rounded-xl font-bold hover:opacity-90 transition-colors shadow-sm text-sm flex items-center justify-center gap-2"
                    >
                        <UserPlus size={16} /> Request
                    </button>
                </div>
            </div>
        )})}
        
        {filteredCollaborators.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed dark:border-slate-700">
                <Filter className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-600 mb-3" />
                <p className="font-medium">No collaborators match your filters.</p>
                <button 
                    onClick={() => { setHaveFilter(''); setWantFilter(''); setCollegeFilter(''); setInterestFilter(''); }}
                    className="mt-2 text-brand-600 dark:text-brand-400 font-medium hover:underline"
                >
                    Clear Filters
                </button>
            </div>
        )}
      </div>

      {/* Invite Modal */}
      {inviteUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-dark-card rounded-2xl max-w-md w-full p-6 shadow-2xl border dark:border-dark-border">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold dark:text-white">Request Collaboration</h3>
                    <button onClick={() => setInviteUser(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white"><X size={24} /></button>
                </div>
                
                <div className="mb-6 flex items-center gap-3 p-3 bg-brand-50 dark:bg-brand-900/20 rounded-xl">
                    <img src={inviteUser.avatarUrl} className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white">Invite {inviteUser.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">They will be notified to accept or reject.</p>
                    </div>
                </div>

                {myProjects.length > 0 ? (
                    <div className="space-y-3">
                        <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">Select a project:</p>
                        {myProjects.map(p => {
                            const isMember = p.members.includes(inviteUser.id);
                            return (
                                <button
                                    key={p.id}
                                    disabled={isMember}
                                    onClick={() => handleSendRequest(p.id)}
                                    className={`w-full text-left p-4 rounded-xl border dark:border-slate-700 flex justify-between items-center transition-all ${
                                        isMember 
                                        ? 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500' 
                                        : 'hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/10 dark:text-white'
                                    }`}
                                >
                                    <span className="font-medium">{p.title}</span>
                                    {isMember ? <span className="text-xs">Already Member</span> : <Send size={16} className="text-brand-500" />}
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-6">
                        <p className="text-slate-500 dark:text-slate-400 mb-4">You don't have any projects to invite them to.</p>
                        <button onClick={() => setInviteUser(null)} className="text-brand-600 dark:text-brand-400 font-medium hover:underline">Close</button>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default FindCollaborators;