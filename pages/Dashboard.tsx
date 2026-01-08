import React from 'react';
import { Plus, Folder, LayoutTemplate, Bell, Check, X, Clock, MessageCircle } from 'lucide-react';
import { store } from '../services/store';
import { Project, Notification } from '../types';

interface DashboardProps {
  onSelectProject: (id: string) => void;
  onViewProfile?: (userId: string) => void;
}

const PROJECT_TEMPLATES = [
  { name: 'Web App', title: 'New Web Application', description: 'A full-stack web application with React frontend and Node.js backend.', techStack: 'React, Node.js, PostgreSQL', tags: 'Web, Fullstack' },
  { name: 'Mobile App', title: 'New Mobile App', description: 'Cross-platform mobile application for iOS and Android.', techStack: 'Flutter, Firebase', tags: 'Mobile, iOS, Android' },
  { name: 'Data Analysis', title: 'Data Analysis Project', description: 'Analyzing dataset to extract insights using Python libraries.', techStack: 'Python, Pandas, Jupyter', tags: 'Data Science, Python' },
];

const Dashboard: React.FC<DashboardProps> = ({ onSelectProject, onViewProfile }) => {
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const [showCreateModal, setShowCreateModal] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [newProject, setNewProject] = React.useState({ title: '', description: '', techStack: '', tags: '' });
  
  const currentUser = store.getCurrentUser();

  const refreshData = () => {
      if (currentUser) {
        const allProjects = store.getProjects();
        const myProjects = allProjects.filter(p => p.members.includes(currentUser.id));
        setProjects(myProjects);
        setNotifications(store.getNotifications(currentUser.id));
      }
  };

  React.useEffect(() => {
    refreshData();
    // Simple poll for demo updates
    const interval = setInterval(refreshData, 3000);
    return () => clearInterval(interval);
  }, [currentUser]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const created = store.createProject({
      title: newProject.title,
      description: newProject.description,
      techStack: newProject.techStack.split(',').map(s => s.trim()),
      tags: newProject.tags.split(',').map(s => s.trim())
    });
    setProjects([...projects, created]);
    setShowCreateModal(false);
  };

  const handleResponse = (notificationId: string, response: 'accepted' | 'rejected') => {
      store.respondToInvitation(notificationId, response);
      refreshData();
  };

  const handleMessageClick = (notification: Notification) => {
      store.markNotificationRead(notification.id);
      onSelectProject(notification.resourceId);
  };

  const applyTemplate = (template: typeof PROJECT_TEMPLATES[0]) => {
      setNewProject({
          title: template.title,
          description: template.description,
          techStack: template.techStack,
          tags: template.tags
      });
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your projects and incoming requests.</p>
        </div>
        <div className="flex gap-3">
            <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-2.5 rounded-xl border transition-all ${
                    showNotifications 
                    ? 'bg-brand-50 border-brand-200 text-brand-600 dark:bg-brand-900/30 dark:border-brand-700 dark:text-brand-300' 
                    : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
            >
                <Bell size={20} />
                {notifications.some(n => !n.isRead) && (
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
            </button>
            <button 
                onClick={() => setShowCreateModal(true)}
                className="bg-brand-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-brand-700 shadow-lg shadow-brand-500/20 font-medium transition-transform active:scale-95"
            >
                <Plus size={20} /> New Project
            </button>
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
          <div className="bg-white dark:bg-dark-card border dark:border-dark-border rounded-xl p-6 shadow-xl animate-fadeIn mb-6">
              <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white flex items-center gap-2">
                  <Bell size={18} className="text-brand-500" /> Notifications
              </h3>
              {notifications.length === 0 ? (
                  <p className="text-slate-500 dark:text-slate-400 text-sm">No new notifications.</p>
              ) : (
                  <div className="space-y-3">
                      {notifications.map(notif => {
                          const project = store.getProject(notif.resourceId);
                          const sender = store.getUser(notif.senderId);
                          
                          if (notif.type === 'invite') {
                            return (
                              <div key={notif.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border dark:border-slate-700">
                                  <div className="flex items-center gap-3">
                                      <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
                                          <Clock size={20} />
                                      </div>
                                      <div>
                                          <p className="font-medium text-slate-900 dark:text-white text-sm">
                                              <button onClick={() => sender && onViewProfile && onViewProfile(sender.id)} className="font-bold hover:underline">{sender?.name}</button> invited you to <span className="font-bold">{project?.title}</span>
                                          </p>
                                          <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(notif.createdAt).toLocaleDateString()}</p>
                                      </div>
                                  </div>
                                  <div className="flex gap-2">
                                      <button onClick={() => handleResponse(notif.id, 'rejected')} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                          <X size={20} />
                                      </button>
                                      <button onClick={() => handleResponse(notif.id, 'accepted')} className="p-2 text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm transition-colors">
                                          <Check size={20} />
                                      </button>
                                  </div>
                              </div>
                            );
                          } else {
                              return (
                                <div key={notif.id} onClick={() => handleMessageClick(notif)} className="cursor-pointer flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                                  <div className="flex items-center gap-3">
                                      <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-400">
                                          <MessageCircle size={20} />
                                      </div>
                                      <div>
                                          <p className="font-medium text-slate-900 dark:text-white text-sm">
                                              <span className="font-bold">{sender?.name}</span>: <span className="text-slate-600 dark:text-slate-300">{notif.content || 'Sent a message'}</span>
                                          </p>
                                          <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(notif.createdAt).toLocaleDateString()}</p>
                                      </div>
                                  </div>
                                  {!notif.isRead && <div className="w-2 h-2 bg-brand-500 rounded-full"></div>}
                                </div>
                              );
                          }
                      })}
                  </div>
              )}
          </div>
      )}

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} onClick={() => onSelectProject(project.id)} className="bg-white dark:bg-dark-card p-6 rounded-2xl border dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-xl dark:hover:shadow-brand-900/10 transition-all cursor-pointer group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 dark:bg-brand-900/10 rounded-bl-full -mr-12 -mt-12 transition-transform group-hover:scale-150"></div>
            
            <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="p-3 bg-brand-50 dark:bg-brand-900/30 rounded-xl group-hover:bg-brand-100 dark:group-hover:bg-brand-900/50 transition-colors">
                    <Folder className="text-brand-600 dark:text-brand-400" size={24} />
                </div>
                <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full border dark:border-slate-700">
                    {project.members.length} members
                </span>
            </div>
            
            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2 relative z-10">{project.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2 relative z-10">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                {project.techStack.slice(0, 3).map(t => (
                    <span key={t} className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300 font-medium">{t}</span>
                ))}
                {project.techStack.length > 3 && <span className="text-xs text-slate-400 dark:text-slate-500">+ more</span>}
            </div>

            <div className="pt-4 border-t dark:border-slate-800 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 relative z-10">
                <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                <span className="text-brand-600 dark:text-brand-400 font-bold group-hover:translate-x-1 transition-transform">Open Project →</span>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed dark:border-slate-700 flex flex-col items-center justify-center">
                <Folder className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
                <p className="font-medium text-lg">No active projects.</p>
                <p className="text-sm mb-4">Create one or find a team to join!</p>
            </div>
        )}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-card rounded-2xl max-w-lg w-full p-8 shadow-2xl border dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Create New Project</h2>
            
            <div className="mb-6">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Start with a template</label>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {PROJECT_TEMPLATES.map(t => (
                        <button 
                            key={t.name}
                            type="button"
                            onClick={() => applyTemplate(t)}
                            className="flex-shrink-0 px-4 py-3 border dark:border-slate-700 rounded-xl hover:bg-brand-50 dark:hover:bg-brand-900/20 text-sm flex items-center gap-2 transition-colors dark:text-slate-300"
                        >
                            <LayoutTemplate size={16} className="text-brand-500" />
                            {t.name}
                        </button>
                    ))}
                </div>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Title</label>
                <input 
                    required 
                    value={newProject.title} 
                    onChange={e => setNewProject({...newProject, title: e.target.value})} 
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" 
                    placeholder="Project Title"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea 
                    required 
                    value={newProject.description} 
                    onChange={e => setNewProject({...newProject, description: e.target.value})} 
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 h-24 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" 
                    placeholder="Describe your project..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Tech Stack</label>
                <input 
                    value={newProject.techStack} 
                    onChange={e => setNewProject({...newProject, techStack: e.target.value})} 
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" 
                    placeholder="React, Node, Postgres" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Tags</label>
                <input 
                    value={newProject.tags} 
                    onChange={e => setNewProject({...newProject, tags: e.target.value})} 
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500" 
                    placeholder="Web, AI, Hackathon" 
                />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-6 py-2.5 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-700">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;