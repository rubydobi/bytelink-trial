import React from 'react';
import { store } from '../services/store';
import { User, Project } from '../types';
import { Trash2, Edit, Save, Plus, X, Shield, Database, Code, CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = React.useState<'users' | 'projects'>('users');
  const [users, setUsers] = React.useState<User[]>([]);
  const [projects, setProjects] = React.useState<Project[]>([]);
  
  // Editor State
  const [editingItem, setEditingItem] = React.useState<any | null>(null);
  const [showJsonEditor, setShowJsonEditor] = React.useState(false);
  const [jsonText, setJsonText] = React.useState('');
  const [jsonError, setJsonError] = React.useState<string | null>(null);
  const [isNewItem, setIsNewItem] = React.useState(false);

  React.useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setUsers([...store.getUsers()]);
    setProjects([...store.getProjects()]);
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user? This cannot be undone.')) {
      store.adminDeleteUser(id);
      refreshData();
    }
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      store.adminDeleteProject(id);
      refreshData();
    }
  };

  const openEditor = (item: any, isNew: boolean = false) => {
    setEditingItem(JSON.parse(JSON.stringify(item))); // Deep copy
    setIsNewItem(isNew);
    setJsonText(JSON.stringify(item, null, 2));
    setJsonError(null);
    setShowJsonEditor(false); // Default to UI mode
  };

  const handleSave = () => {
    try {
      let dataToSave = editingItem;

      if (showJsonEditor) {
        dataToSave = JSON.parse(jsonText);
      }

      if (activeTab === 'users') {
        if (isNewItem) {
          store.adminAddUser(dataToSave);
        } else {
          store.adminUpdateUser(dataToSave.id, dataToSave);
        }
      } else {
        // Projects
         if (isNewItem) {
             store.adminUpdateProject(dataToSave.id, dataToSave);
         } else {
             store.adminUpdateProject(dataToSave.id, dataToSave);
         }
      }
      setEditingItem(null);
      refreshData();
    } catch (e: any) {
      setJsonError(e.message);
    }
  };

  const handleCreateNewUser = () => {
      const emptyUser: User = {
          id: `user_${Date.now()}`,
          name: "New User",
          email: "",
          avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
          college: "",
          yearOfStudy: "Freshman",
          interests: [],
          skillsHave: [],
          skillsWant: [],
          externalProfiles: {},
          signals: [],
          hackathons: []
      };
      openEditor(emptyUser, true);
  };

  const handleCreateNewProject = () => {
      const emptyProject: Project = {
          id: `proj_${Date.now()}`,
          ownerId: users[0]?.id || 'unknown',
          title: "New Project",
          description: "",
          techStack: [],
          tags: [],
          members: [users[0]?.id || 'unknown'],
          createdAt: new Date().toISOString(),
          stats: { humanTokens: 0, aiTokens: 0 }
      };
      openEditor(emptyProject, true);
  };

  const toggleMode = () => {
      if (showJsonEditor) {
          try {
              const parsed = JSON.parse(jsonText);
              setEditingItem(parsed);
              setJsonError(null);
              setShowJsonEditor(false);
          } catch (e: any) {
              setJsonError("Fix JSON errors before switching to UI: " + e.message);
          }
      } else {
          setJsonText(JSON.stringify(editingItem, null, 2));
          setShowJsonEditor(true);
      }
  };

  // --- UI Form Helpers ---

  const updateField = (field: string, value: any) => {
      setEditingItem((prev: any) => ({ ...prev, [field]: value }));
  };

  const updateNestedField = (parent: string, field: string, value: any) => {
      setEditingItem((prev: any) => ({ 
          ...prev, 
          [parent]: { ...prev[parent], [field]: value } 
      }));
  };

  const updateArray = (field: string, value: string) => {
      setEditingItem((prev: any) => ({ 
          ...prev, 
          [field]: value.split(',').map(s => s.trim()) 
      }));
  };

  // --- Render Functions ---

  const renderUserForm = (user: User) => (
      <div className="space-y-6 overflow-y-auto max-h-[60vh] p-1 pr-2">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Name</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.name} onChange={e => updateField('name', e.target.value)} />
              </div>
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Email</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.email} onChange={e => updateField('email', e.target.value)} />
              </div>
              <div>
                  <label className="block text-xs text-slate-400 mb-1">College</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.college || ''} onChange={e => updateField('college', e.target.value)} />
              </div>
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Year</label>
                  <select className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.yearOfStudy || ''} onChange={e => updateField('yearOfStudy', e.target.value)}>
                      {['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
              </div>
              <div className="col-span-2">
                  <label className="block text-xs text-slate-400 mb-1">Avatar URL</label>
                  <div className="flex gap-2">
                      <img src={user.avatarUrl} className="w-8 h-8 rounded-full bg-slate-700" />
                      <input className="flex-1 bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.avatarUrl} onChange={e => updateField('avatarUrl', e.target.value)} />
                  </div>
              </div>
          </div>

          {/* Arrays */}
          <div className="space-y-3">
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Interests (comma separated)</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.interests.join(', ')} onChange={e => updateArray('interests', e.target.value)} />
              </div>
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Skills Have (comma separated)</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.skillsHave.join(', ')} onChange={e => updateArray('skillsHave', e.target.value)} />
              </div>
              <div>
                  <label className="block text-xs text-slate-400 mb-1">Skills Want (comma separated)</label>
                  <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={user.skillsWant.join(', ')} onChange={e => updateArray('skillsWant', e.target.value)} />
              </div>
          </div>

          {/* External Profiles */}
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
              <h4 className="font-semibold text-sm mb-2 text-slate-300">External Profiles</h4>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="block text-xs text-slate-500 mb-1">GitHub</label>
                      <input className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-xs" value={user.externalProfiles.github || ''} onChange={e => updateNestedField('externalProfiles', 'github', e.target.value)} />
                  </div>
                  <div>
                      <label className="block text-xs text-slate-500 mb-1">LeetCode</label>
                      <input className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-xs" value={user.externalProfiles.leetcode || ''} onChange={e => updateNestedField('externalProfiles', 'leetcode', e.target.value)} />
                  </div>
                  <div>
                      <label className="block text-xs text-slate-500 mb-1">LinkedIn</label>
                      <input className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-xs" value={user.externalProfiles.linkedin || ''} onChange={e => updateNestedField('externalProfiles', 'linkedin', e.target.value)} />
                  </div>
              </div>
          </div>

          {/* Signals */}
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
              <div className="flex justify-between items-center mb-2">
                   <h4 className="font-semibold text-sm text-slate-300">Signals</h4>
                   <button 
                      onClick={() => setEditingItem((prev: User) => ({...prev, signals: [...prev.signals, {type: 'custom', label: 'New Signal', value: '0', verified: true}]}))}
                      className="text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded"
                   >
                       + Add
                   </button>
              </div>
              <div className="space-y-2">
                  {user.signals.map((signal, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-800 p-2 rounded">
                          <input className="flex-1 bg-slate-700 border-none rounded px-2 py-1 text-xs" value={signal.label} onChange={e => {
                              const newSignals = [...user.signals];
                              newSignals[idx].label = e.target.value;
                              updateField('signals', newSignals);
                          }} placeholder="Label" />
                          <input className="w-20 bg-slate-700 border-none rounded px-2 py-1 text-xs" value={signal.value} onChange={e => {
                              const newSignals = [...user.signals];
                              newSignals[idx].value = e.target.value;
                              updateField('signals', newSignals);
                          }} placeholder="Value" />
                           <button onClick={() => {
                              const newSignals = [...user.signals];
                              newSignals[idx].verified = !newSignals[idx].verified;
                              updateField('signals', newSignals);
                          }} title="Toggle Verified">
                              {signal.verified ? <CheckSquare size={16} className="text-green-500" /> : <Square size={16} className="text-slate-500" />}
                          </button>
                          <button onClick={() => {
                              const newSignals = user.signals.filter((_, i) => i !== idx);
                              updateField('signals', newSignals);
                          }} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                      </div>
                  ))}
                  {user.signals.length === 0 && <p className="text-xs text-slate-500 italic">No signals</p>}
              </div>
          </div>

          {/* Hackathons */}
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
              <div className="flex justify-between items-center mb-2">
                   <h4 className="font-semibold text-sm text-slate-300">Hackathons</h4>
                   <button 
                      onClick={() => setEditingItem((prev: User) => ({...prev, hackathons: [...prev.hackathons, {eventName: 'New Event', year: '2025', role: 'Participant', verified: true}]}))}
                      className="text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded"
                   >
                       + Add
                   </button>
              </div>
              <div className="space-y-2">
                  {user.hackathons.map((hack, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-800 p-2 rounded">
                           <input className="flex-1 bg-slate-700 border-none rounded px-2 py-1 text-xs" value={hack.eventName} onChange={e => {
                              const newHacks = [...user.hackathons];
                              newHacks[idx].eventName = e.target.value;
                              updateField('hackathons', newHacks);
                          }} placeholder="Event" />
                           <input className="w-16 bg-slate-700 border-none rounded px-2 py-1 text-xs" value={hack.year} onChange={e => {
                              const newHacks = [...user.hackathons];
                              newHacks[idx].year = e.target.value;
                              updateField('hackathons', newHacks);
                          }} placeholder="Year" />
                           <button onClick={() => {
                              const newHacks = user.hackathons.filter((_, i) => i !== idx);
                              updateField('hackathons', newHacks);
                          }} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                      </div>
                  ))}
                   {user.hackathons.length === 0 && <p className="text-xs text-slate-500 italic">No hackathons</p>}
              </div>
          </div>
      </div>
  );

  const renderProjectForm = (project: Project) => (
      <div className="space-y-6 overflow-y-auto max-h-[60vh] p-1 pr-2">
          <div>
              <label className="block text-xs text-slate-400 mb-1">Title</label>
              <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.title} onChange={e => updateField('title', e.target.value)} />
          </div>
          <div>
              <label className="block text-xs text-slate-400 mb-1">Description</label>
              <textarea className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm h-24" value={project.description} onChange={e => updateField('description', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
              <div>
                   <label className="block text-xs text-slate-400 mb-1">Owner ID</label>
                   <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.ownerId} onChange={e => updateField('ownerId', e.target.value)} />
              </div>
              <div>
                   <label className="block text-xs text-slate-400 mb-1">Created At</label>
                   <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.createdAt} onChange={e => updateField('createdAt', e.target.value)} />
              </div>
          </div>
          <div>
              <label className="block text-xs text-slate-400 mb-1">Tech Stack (comma separated)</label>
              <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.techStack.join(', ')} onChange={e => updateArray('techStack', e.target.value)} />
          </div>
           <div>
              <label className="block text-xs text-slate-400 mb-1">Tags (comma separated)</label>
              <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.tags.join(', ')} onChange={e => updateArray('tags', e.target.value)} />
          </div>
           <div>
              <label className="block text-xs text-slate-400 mb-1">Member IDs (comma separated)</label>
              <input className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm" value={project.members.join(', ')} onChange={e => updateArray('members', e.target.value)} />
          </div>
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
               <h4 className="font-semibold text-sm mb-2 text-slate-300">Token Stats</h4>
               <div className="grid grid-cols-2 gap-4">
                   <div>
                       <label className="block text-xs text-slate-500 mb-1">Human Tokens</label>
                       <input type="number" className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-sm" value={project.stats.humanTokens} onChange={e => updateNestedField('stats', 'humanTokens', parseInt(e.target.value))} />
                   </div>
                   <div>
                       <label className="block text-xs text-slate-500 mb-1">AI Tokens</label>
                       <input type="number" className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-sm" value={project.stats.aiTokens} onChange={e => updateNestedField('stats', 'aiTokens', parseInt(e.target.value))} />
                   </div>
               </div>
          </div>
      </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-slate-700 pb-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-red-600 rounded-lg">
                    <Shield size={24} className="text-white" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Admin Database Panel</h1>
                    <p className="text-slate-400 text-sm">Full read/write access to application data</p>
                </div>
            </div>
            <button 
                onClick={onBack}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
                Exit Admin Mode
            </button>
        </div>

        <div className="flex gap-4">
            <button 
                onClick={() => setActiveTab('users')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'users' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
                <Database size={18} /> Users ({users.length})
            </button>
            <button 
                onClick={() => setActiveTab('projects')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'projects' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
                <Database size={18} /> Projects ({projects.length})
            </button>
        </div>

        {/* Users Table */}
        {activeTab === 'users' && (
            <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex flex-col max-h-[calc(100vh-250px)]">
                <div className="p-4 border-b border-slate-700 flex justify-between items-center shrink-0">
                    <h2 className="font-bold text-lg">User Registry</h2>
                    <button onClick={handleCreateNewUser} className="bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                        <Plus size={16} /> Add User
                    </button>
                </div>
                <div className="overflow-y-auto flex-1">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-900/50 uppercase text-xs font-semibold text-slate-500 sticky top-0 backdrop-blur-sm z-10">
                            <tr>
                                <th className="p-4 bg-slate-900/90">ID</th>
                                <th className="p-4 bg-slate-900/90">Name</th>
                                <th className="p-4 bg-slate-900/90">Email</th>
                                <th className="p-4 bg-slate-900/90">College</th>
                                <th className="p-4 text-right bg-slate-900/90">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="p-4 font-mono text-xs">{user.id}</td>
                                    <td className="p-4 flex items-center gap-2">
                                        <img src={user.avatarUrl} className="w-6 h-6 rounded-full" />
                                        {user.name}
                                    </td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">{user.college}</td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <button onClick={() => openEditor(user)} className="p-2 hover:bg-blue-900/50 text-blue-400 rounded-lg" title="Edit">
                                            <Edit size={16} />
                                        </button>
                                        <button onClick={() => handleDeleteUser(user.id)} className="p-2 hover:bg-red-900/50 text-red-400 rounded-lg" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {/* Projects Table */}
        {activeTab === 'projects' && (
            <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex flex-col max-h-[calc(100vh-250px)]">
                <div className="p-4 border-b border-slate-700 flex justify-between items-center shrink-0">
                    <h2 className="font-bold text-lg">Project Registry</h2>
                    <button onClick={handleCreateNewProject} className="bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                        <Plus size={16} /> Add Project
                    </button>
                </div>
                <div className="overflow-y-auto flex-1">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-900/50 uppercase text-xs font-semibold text-slate-500 sticky top-0 backdrop-blur-sm z-10">
                            <tr>
                                <th className="p-4 bg-slate-900/90">ID</th>
                                <th className="p-4 bg-slate-900/90">Title</th>
                                <th className="p-4 bg-slate-900/90">Owner ID</th>
                                <th className="p-4 bg-slate-900/90">Tech Stack</th>
                                <th className="p-4 text-right bg-slate-900/90">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {projects.map(project => (
                                <tr key={project.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="p-4 font-mono text-xs">{project.id}</td>
                                    <td className="p-4 font-medium text-white">{project.title}</td>
                                    <td className="p-4 font-mono text-xs text-slate-400">{project.ownerId}</td>
                                    <td className="p-4">{project.techStack.slice(0, 3).join(', ')}</td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <button onClick={() => openEditor(project)} className="p-2 hover:bg-blue-900/50 text-blue-400 rounded-lg" title="Edit">
                                            <Edit size={16} />
                                        </button>
                                        <button onClick={() => handleDeleteProject(project.id)} className="p-2 hover:bg-red-900/50 text-red-400 rounded-lg" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}
      </div>

      {/* Editor Modal */}
      {editingItem && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
              <div className="bg-slate-800 rounded-xl w-full max-w-3xl flex flex-col border border-slate-700 shadow-2xl max-h-[90vh]">
                  <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800 rounded-t-xl">
                      <div className="flex items-center gap-4">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Edit size={18} className="text-brand-400" />
                            {isNewItem ? 'Creating' : 'Editing'} {activeTab === 'users' ? 'User' : 'Project'}
                        </h3>
                        <button onClick={toggleMode} className="flex items-center gap-1 text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded text-slate-300">
                            <Code size={12} /> {showJsonEditor ? 'Switch to UI' : 'Switch to JSON'}
                        </button>
                      </div>
                      <button onClick={() => setEditingItem(null)} className="text-slate-400 hover:text-white"><X size={24} /></button>
                  </div>
                  
                  <div className="flex-1 bg-slate-900 relative">
                      {showJsonEditor ? (
                          <textarea 
                            value={jsonText}
                            onChange={(e) => setJsonText(e.target.value)}
                            className="w-full h-full bg-transparent text-green-400 font-mono text-sm p-4 focus:outline-none resize-none"
                            spellCheck="false"
                          />
                      ) : (
                          <div className="h-full p-6">
                              {activeTab === 'users' ? renderUserForm(editingItem as User) : renderProjectForm(editingItem as Project)}
                          </div>
                      )}
                  </div>

                  {jsonError && (
                      <div className="bg-red-900/50 text-red-200 px-4 py-2 text-sm border-t border-red-800">
                          Error: {jsonError}
                      </div>
                  )}

                  <div className="p-4 border-t border-slate-700 flex justify-end gap-3 bg-slate-800 rounded-b-xl">
                      <button onClick={() => setEditingItem(null)} className="px-4 py-2 text-slate-300 hover:text-white">Cancel</button>
                      <button onClick={handleSave} className="px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium flex items-center gap-2">
                          <Save size={18} /> Save Changes
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default AdminPanel;