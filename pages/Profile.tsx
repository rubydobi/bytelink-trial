import React from 'react';
import { store } from '../services/store';
import SignalCard from '../components/SignalCard';
import { Edit2, ExternalLink, ArrowLeft, X, Save, Plus } from 'lucide-react';
import { User } from '../types';

interface ProfileProps {
  userId?: string | null;
  onBack?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ userId, onBack }) => {
  const [user, setUser] = React.useState(userId ? store.getUser(userId) : store.getCurrentUser());
  const [isEditing, setIsEditing] = React.useState(false);
  const [editForm, setEditForm] = React.useState<Partial<User>>({});
  
  // Custom Signal State
  const [newSignal, setNewSignal] = React.useState({ label: '', value: '' });
  
  const isCurrentUser = !userId || (store.getCurrentUser()?.id === userId);
  const currentUser = store.getCurrentUser();

  React.useEffect(() => {
    if (userId) {
      setUser(store.getUser(userId));
    } else {
      setUser(store.getCurrentUser());
    }
  }, [userId]);

  const handleEditClick = () => {
    if (user) {
        setEditForm({ ...user });
        setIsEditing(true);
    }
  };

  const handleSave = () => {
    if (editForm && isCurrentUser) {
        const updatedUser = store.updateUser(editForm);
        setUser(updatedUser);
        setIsEditing(false);
    }
  };

  const handleChange = (field: keyof User, value: any) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: 'interests' | 'skillsHave' | 'skillsWant', value: string) => {
      setEditForm(prev => ({ ...prev, [field]: value.split(',').map(s => s.trim()) }));
  };

  const handleAddSignal = () => {
      if (newSignal.label && newSignal.value) {
          const signals = editForm.signals || [];
          const updatedSignals = [...signals, {
              type: 'custom',
              label: newSignal.label,
              value: newSignal.value,
              verified: false
          }];
          setEditForm(prev => ({ ...prev, signals: updatedSignals }));
          setNewSignal({ label: '', value: '' });
      }
  };

  const handleVerifySignal = (index: number) => {
      if (user) {
          store.verifySignal(user.id, index);
          setUser({...user, signals: user.signals.map((s, i) => i === index ? {...s, verified: true} : s)});
      }
  };

  if (!user) return <div className="text-center p-8 text-slate-500 dark:text-slate-400">User not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative pb-12">
        {onBack && (
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ArrowLeft size={20} /> Back to Search
            </button>
        )}

        {/* Header */}
        <div className="bg-white dark:bg-dark-card rounded-2xl p-8 border dark:border-slate-700 shadow-sm relative overflow-hidden transition-colors">
            {/* Banner Gradient */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-brand-500 to-purple-600 opacity-20 dark:opacity-30"></div>
            
            <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 pt-16">
                <div className="relative">
                    <img src={user.avatarUrl} alt={user.name} className="w-32 h-32 rounded-full border-4 border-white dark:border-dark-card shadow-lg object-cover bg-slate-200 dark:bg-slate-700" />
                    {isCurrentUser && (
                        <button 
                            onClick={handleEditClick}
                            className="absolute bottom-1 right-1 bg-slate-900 dark:bg-slate-700 text-white p-2 rounded-full hover:bg-slate-800 dark:hover:bg-slate-600 transition-transform hover:scale-105 border-2 border-white dark:border-dark-card"
                            title="Edit Profile"
                        >
                            <Edit2 size={16} />
                        </button>
                    )}
                </div>
                <div className="flex-1 text-center md:text-left mb-2">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{user.name}</h1>
                    <p className="text-slate-600 dark:text-slate-300 text-lg font-medium mb-2">{user.college} • {user.yearOfStudy}</p>
                    <p className="text-slate-500 dark:text-slate-400">{user.interests.join(' • ')}</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    {user.externalProfiles.github && (
                        <a href={user.externalProfiles.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border dark:border-slate-700 transition-colors">
                            GitHub <ExternalLink size={14} />
                        </a>
                    )}
                     {user.externalProfiles.leetcode && (
                        <a href={user.externalProfiles.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border dark:border-slate-700 transition-colors">
                            LeetCode <ExternalLink size={14} />
                        </a>
                    )}
                </div>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {/* Skills */}
            <div className="md:col-span-1 space-y-6">
                <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border dark:border-slate-700 shadow-sm transition-colors h-full">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-6 text-lg">Skills</h3>
                    <div className="space-y-6">
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-bold mb-3">Have</p>
                            <div className="flex flex-wrap gap-2">
                                {user.skillsHave.map(s => (
                                    <span key={s} className="px-3 py-1.5 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium rounded-lg border border-green-100 dark:border-green-800">{s}</span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-bold mb-3">Want to Learn</p>
                            <div className="flex flex-wrap gap-2">
                                {user.skillsWant.map(s => (
                                    <span key={s} className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-lg border border-blue-100 dark:border-blue-800">{s}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Signals & Stats */}
            <div className="md:col-span-2 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                    {user.signals.map((signal, idx) => (
                        <SignalCard 
                            key={idx} 
                            signal={signal} 
                            onVerify={(!isCurrentUser && !signal.verified) ? () => handleVerifySignal(idx) : undefined}
                        />
                    ))}
                    {user.signals.length === 0 && <p className="text-slate-500 dark:text-slate-400 col-span-2 text-center py-4 bg-slate-50 dark:bg-slate-800 rounded-xl border dark:border-slate-700">No signals added yet.</p>}
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/50 rounded-2xl p-6 mt-8 transition-colors">
                    <h3 className="font-bold text-amber-900 dark:text-amber-100 mb-2">Transparency & Ethics</h3>
                    <p className="text-sm text-amber-800 dark:text-amber-200/80 leading-relaxed">
                        ByteLink encourages transparent use of AI. This profile's contribution metrics across projects are available to teammates to foster trust.
                    </p>
                </div>
            </div>
        </div>

        {/* Edit Modal */}
        {isEditing && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-dark-card rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto border dark:border-slate-700 shadow-2xl">
                    <div className="flex justify-between items-center mb-6 border-b dark:border-slate-700 pb-4">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Edit Profile</h2>
                        <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white"><X size={24} /></button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                                <input value={editForm.name || ''} onChange={e => handleChange('name', e.target.value)} className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">College</label>
                                <input value={editForm.college || ''} onChange={e => handleChange('college', e.target.value)} className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Year of Study</label>
                                <select value={editForm.yearOfStudy || ''} onChange={e => handleChange('yearOfStudy', e.target.value)} className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none">
                                    <option>Freshman</option>
                                    <option>Sophomore</option>
                                    <option>Junior</option>
                                    <option>Senior</option>
                                    <option>Graduate</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Avatar URL</label>
                                <input value={editForm.avatarUrl || ''} onChange={e => handleChange('avatarUrl', e.target.value)} className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
                            </div>
                        </div>

                        <div className="space-y-4">
                             <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Interests (comma separated)</label>
                                <input 
                                    value={editForm.interests?.join(', ') || ''} 
                                    onChange={e => handleArrayChange('interests', e.target.value)} 
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Skills Have (comma separated)</label>
                                <input 
                                    value={editForm.skillsHave?.join(', ') || ''} 
                                    onChange={e => handleArrayChange('skillsHave', e.target.value)} 
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Skills Want (comma separated)</label>
                                <input 
                                    value={editForm.skillsWant?.join(', ') || ''} 
                                    onChange={e => handleArrayChange('skillsWant', e.target.value)} 
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t dark:border-slate-700">
                         <h3 className="font-semibold text-slate-800 dark:text-white mb-4">External Links</h3>
                         <div className="grid md:grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">GitHub URL</label>
                                <input 
                                    value={editForm.externalProfiles?.github || ''} 
                                    onChange={e => setEditForm(prev => ({...prev, externalProfiles: {...prev.externalProfiles, github: e.target.value}}))} 
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                             </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">LeetCode URL</label>
                                <input 
                                    value={editForm.externalProfiles?.leetcode || ''} 
                                    onChange={e => setEditForm(prev => ({...prev, externalProfiles: {...prev.externalProfiles, leetcode: e.target.value}}))} 
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                             </div>
                         </div>
                    </div>

                    <div className="mt-8 pt-6 border-t dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 -mx-8 px-8 pb-4">
                         <h3 className="font-semibold text-slate-800 dark:text-white mb-4 pt-4">Add Custom Signal</h3>
                         <div className="flex gap-3 items-end">
                             <div className="flex-1">
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Label (e.g. Design Portfolio)</label>
                                <input 
                                    value={newSignal.label}
                                    onChange={e => setNewSignal({...newSignal, label: e.target.value})}
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    placeholder="Signal Name"
                                />
                             </div>
                             <div className="flex-1">
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Value (e.g. Link or Score)</label>
                                <input 
                                    value={newSignal.value}
                                    onChange={e => setNewSignal({...newSignal, value: e.target.value})}
                                    className="w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    placeholder="Value"
                                />
                             </div>
                             <button onClick={handleAddSignal} className="bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 p-2.5 rounded-xl text-white transition-colors">
                                 <Plus size={20} />
                             </button>
                         </div>
                         <div className="mt-4 flex flex-wrap gap-2">
                             {editForm.signals?.filter(s => s.type === 'custom').map((s, i) => (
                                 <span key={i} className="text-xs bg-white dark:bg-slate-700 border dark:border-slate-600 dark:text-slate-300 px-2 py-1 rounded shadow-sm">{s.label}: {s.value}</span>
                             ))}
                         </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8 pt-4 border-t dark:border-slate-700">
                        <button onClick={() => setIsEditing(false)} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">Cancel</button>
                        <button onClick={handleSave} className="px-6 py-2.5 bg-brand-600 text-white font-medium rounded-xl hover:bg-brand-700 shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-colors">
                            <Save size={18} /> Save Changes
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Profile;