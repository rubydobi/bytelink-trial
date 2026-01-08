import React from 'react';
import { Send, Bot, User, AlertCircle, Copy, Check, PieChart, Users, X, Settings, Trash2, Save, Lightbulb, CheckSquare, MessageSquare, ChevronUp, ChevronDown, Terminal, Sparkles } from 'lucide-react';
import { store } from '../services/store';
import { generateAIResponse } from '../services/geminiService';
import { Project, Message, Task } from '../types';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
  onViewProfile?: (userId: string) => void;
}

// Improved Markdown Parser
const parseMarkdown = (text: string) => {
    if (!text) return null;
    
    // Regex to split by code blocks (capturing the block including backticks)
    // Supports ```language\n code ``` format
    const parts = text.split(/(```[\w-]*\n[\s\S]*?```)/g);

    return parts.map((part, index) => {
        // Handle Code Blocks
        if (part.startsWith('```')) {
            const match = part.match(/```([\w-]*)\n([\s\S]*?)```/);
            if (match) {
                const language = match[1] || 'code';
                const code = match[2];
                return (
                    <div key={index} className="my-3 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 shadow-sm group">
                        <div className="bg-slate-900 px-3 py-2 text-xs text-slate-400 font-mono flex justify-between items-center border-b border-slate-800">
                            <span className="flex items-center gap-1.5"><Terminal size={12} /> {language}</span>
                            <button 
                                onClick={() => navigator.clipboard.writeText(code)}
                                className="text-[10px] uppercase opacity-50 hover:opacity-100 transition-opacity"
                            >
                                Copy
                            </button>
                        </div>
                        <pre className="p-3 overflow-x-auto text-sm font-mono text-slate-300 leading-relaxed scrollbar-hide">
                            <code>{code}</code>
                        </pre>
                    </div>
                );
            }
        }
        
        // Handle Regular Text
        return part.split('\n').filter(line => line.trim() !== '').map((line, lineIdx) => {
            const key = `${index}-${lineIdx}`;
            
            // Helper for bold text
            const parseBold = (str: string) => {
                const segments = str.split(/(\*\*.*?\*\*)/g);
                return segments.map((seg, i) => {
                    if (seg.startsWith('**') && seg.endsWith('**')) {
                        return <strong key={i} className="font-bold text-slate-900 dark:text-white">{seg.slice(2, -2)}</strong>;
                    }
                    return seg;
                });
            };

            // Headers
            if (line.startsWith('### ')) return <h4 key={key} className="font-bold text-base mt-4 mb-2 text-slate-800 dark:text-white">{line.replace('### ', '')}</h4>;
            if (line.startsWith('## ')) return <h3 key={key} className="font-bold text-lg mt-5 mb-2 text-slate-900 dark:text-white pb-1 border-b dark:border-slate-800">{line.replace('## ', '')}</h3>;
            if (line.startsWith('# ')) return <h2 key={key} className="font-bold text-xl mt-6 mb-3 text-slate-900 dark:text-white">{line.replace('# ', '')}</h2>;

            // Unordered Lists
            if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                return (
                    <div key={key} className="flex gap-2 ml-1 mb-1 items-start">
                        <span className="text-brand-500 mt-1.5 text-[10px] shrink-0">•</span>
                        <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{parseBold(line.trim().substring(2))}</div>
                    </div>
                );
            }

            // Ordered Lists
            const orderedMatch = line.trim().match(/^(\d+)\.\s(.*)/);
            if (orderedMatch) {
                 return (
                    <div key={key} className="flex gap-2 ml-1 mb-2 items-start">
                        <span className="text-slate-900 dark:text-white font-bold text-sm min-w-[20px]">{orderedMatch[1]}.</span>
                        <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{parseBold(orderedMatch[2])}</div>
                    </div>
                );
            }

            // Regular Paragraph
            return <p key={key} className="text-slate-600 dark:text-slate-300 mb-2 text-sm leading-relaxed">{parseBold(line)}</p>;
        });
    });
};

const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack, onViewProfile }) => {
  const [project, setProject] = React.useState<Project | undefined>(store.getProject(projectId));
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [input, setInput] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'chat' | 'tasks'>('chat');
  const [isAiPanelOpen, setIsAiPanelOpen] = React.useState(true);
  const [isAiOutputExpanded, setIsAiOutputExpanded] = React.useState(true);
  const [showMembersModal, setShowMembersModal] = React.useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = React.useState(false);
  
  // Tasks State
  const [newTaskTitle, setNewTaskTitle] = React.useState('');

  // Edit Project State
  const [editProjectForm, setEditProjectForm] = React.useState<Partial<Project>>({});

  // AI Panel State
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [aiResponse, setAiResponse] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);

  const currentUser = store.getCurrentUser();
  const chatEndRef = React.useRef<HTMLDivElement>(null);
  const isOwner = currentUser && project && currentUser.id === project.ownerId;

  const refreshData = () => {
      setMessages(store.getMessages(projectId));
      setTasks(store.getTasks(projectId));
      setProject(store.getProject(projectId));
  };

  React.useEffect(() => {
    refreshData();
    // Live polling for chat/tasks
    const interval = setInterval(refreshData, 3000);
    return () => clearInterval(interval);
  }, [projectId]);

  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeTab]);

  const handleSendMessage = (e: React.FormEvent, isAiAssisted = false) => {
    e.preventDefault();
    if (!input.trim() || !currentUser) return;

    const newMsg = store.addMessage({
      projectId,
      userId: currentUser.id,
      content: input,
      isAiAssisted
    });

    setMessages([...messages, newMsg]);
    const updatedProject = store.getProject(projectId);
    if(updatedProject) setProject({...updatedProject});
    setInput('');
  };

  const handleAddTask = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newTaskTitle.trim()) return;
      const newTask = store.addTask({
          projectId,
          title: newTaskTitle,
          status: 'todo',
          assigneeId: currentUser?.id
      });
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
  };

  const moveTask = (taskId: string, newStatus: Task['status']) => {
      const updated = store.updateTask(taskId, { status: newStatus });
      setTasks(tasks.map(t => t.id === taskId ? updated : t));
  };

  const handleAskAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setIsAiOutputExpanded(true);
    const context = `Project: ${project?.title}. Description: ${project?.description}. Tech Stack: ${project?.techStack.join(', ')}`;
    const response = await generateAIResponse(aiPrompt, context);
    setAiResponse(response);
    setIsGenerating(false);
  };

  const generateInsights = async () => {
      setIsGenerating(true);
      setIsAiOutputExpanded(true);
      const recentChat = messages.slice(-5).map(m => m.content).join('; ');
      const context = `Project: ${project?.title}. Desc: ${project?.description}. Chat History: ${recentChat}`;
      const prompt = "Based on the project description and recent chat, identify 3 potential roadblocks and suggest 3 areas of focus. Provide code snippets where relevant (e.g. python, react).";
      setAiPrompt("Generating project insights...");
      const response = await generateAIResponse(prompt, context);
      setAiResponse(response);
      setAiPrompt(""); // Clear prompt after auto-generation
      setIsAiPanelOpen(true);
      setIsGenerating(false);
  };

  const insertAiResponse = () => {
    setInput(aiResponse);
  };

  const handleEditProjectClick = () => {
    if (project) {
        setEditProjectForm({ ...project });
        setShowEditProjectModal(true);
    }
  };

  const handleSaveProject = () => {
    if (editProjectForm && project) {
        const updated = store.updateProject(project.id, editProjectForm);
        setProject(updated);
        setShowEditProjectModal(false);
    }
  };

  const handleRemoveMember = (userId: string) => {
    if (confirm("Are you sure you want to remove this member?")) {
        store.removeMemberFromProject(projectId, userId);
        refreshData();
    }
  };

  if (!project) return <div>Project not found</div>;

  const chartData = [
    { name: 'Human', value: project.stats.humanTokens || 1 },
    { name: 'AI Assisted', value: project.stats.aiTokens }
  ];
  const COLORS = ['#0ea5e9', '#a855f7'];

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col md:flex-row gap-6 relative overflow-hidden">
      {/* Left Column: Chat/Tasks & Project Info */}
      <div className="flex-1 flex flex-col bg-white dark:bg-dark-card rounded-xl border dark:border-dark-border overflow-hidden shadow-sm transition-colors min-h-0">
        {/* Header */}
        <div className="p-4 border-b dark:border-dark-border flex justify-between items-center bg-slate-50 dark:bg-slate-800 shrink-0">
          <div>
            <h2 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                {project.title}
                {isOwner && (
                    <button onClick={handleEditProjectClick} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <Settings size={16} />
                    </button>
                )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{project.members.length} Members • {project.techStack.join(', ')}</p>
          </div>
          <div className="flex items-center gap-2">
             <div className="flex bg-slate-200 dark:bg-slate-700 rounded-lg p-1 mr-2">
                 <button 
                    onClick={() => setActiveTab('chat')}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'chat' ? 'bg-white dark:bg-dark-card shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                 >
                     <MessageSquare size={16} /> Chat
                 </button>
                 <button 
                    onClick={() => setActiveTab('tasks')}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'tasks' ? 'bg-white dark:bg-dark-card shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                 >
                     <CheckSquare size={16} /> Tasks
                 </button>
             </div>
             <button 
                onClick={() => setShowMembersModal(true)} 
                className="p-2 rounded-lg bg-white dark:bg-slate-700 border dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-colors"
                title="View Members"
             >
                <Users size={20} />
             </button>
             <button 
                onClick={() => setIsAiPanelOpen(!isAiPanelOpen)} 
                className={`p-2 rounded-lg transition-colors ${isAiPanelOpen ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300' : 'bg-white dark:bg-slate-700 border dark:border-slate-600 dark:text-slate-300 hover:bg-slate-50'}`}
                title="AI Assistant"
             >
                <Bot size={20} />
             </button>
             <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 ml-2">Exit</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/50 relative">
          
          {/* Chat Tab */}
          {activeTab === 'chat' && (
              <div className="p-4 space-y-4">
                {messages.map(msg => {
                    const isMe = msg.userId === currentUser?.id;
                    const sender = store.getUser(msg.userId) || currentUser;
                    return (
                    <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                        {!isMe && (
                             <img 
                                src={sender?.avatarUrl} 
                                onClick={() => sender && onViewProfile && onViewProfile(sender.id)}
                                className="w-8 h-8 rounded-full mb-1 cursor-pointer hover:opacity-80 border border-slate-200 dark:border-slate-700" 
                                title="View Profile"
                             />
                        )}
                        <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                            isMe 
                            ? 'bg-brand-600 text-white rounded-br-none' 
                            : 'bg-white dark:bg-slate-700 dark:text-white border dark:border-slate-600 rounded-bl-none'
                        }`}>
                            {!isMe && <p className="text-xs font-bold mb-1 text-slate-500 dark:text-slate-400 cursor-pointer hover:underline" onClick={() => sender && onViewProfile && onViewProfile(sender.id)}>{sender?.name}</p>}
                            <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                            {msg.isAiAssisted && (
                                <div className={`mt-2 text-[10px] flex items-center gap-1 ${isMe ? 'text-brand-200' : 'text-purple-600 dark:text-purple-400'}`}>
                                <Bot size={10} /> AI Assisted
                                </div>
                            )}
                        </div>
                    </div>
                    );
                })}
                <div ref={chatEndRef} />
              </div>
          )}

          {/* Tasks Tab */}
          {activeTab === 'tasks' && (
              <div className="p-4 h-full flex flex-col">
                  <form onSubmit={handleAddTask} className="flex gap-2 mb-6 shrink-0">
                      <input 
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Add a new task..."
                        className="flex-1 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                      <button type="submit" className="bg-slate-800 dark:bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-600">Add</button>
                  </form>
                  
                  <div className="flex-1 grid grid-cols-3 gap-4 overflow-hidden min-h-0">
                      {(['todo', 'in-progress', 'done'] as const).map(status => (
                          <div key={status} className="bg-slate-100 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col border dark:border-slate-700 min-h-0">
                              <h3 className="font-semibold text-slate-600 dark:text-slate-400 uppercase text-xs mb-3 tracking-wide px-1 shrink-0">
                                  {status.replace('-', ' ')}
                              </h3>
                              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                                  {tasks.filter(t => t.status === status).map(task => (
                                      <div key={task.id} className="bg-white dark:bg-dark-card p-3 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 group">
                                          <p className="text-sm font-medium text-slate-800 dark:text-white mb-2">{task.title}</p>
                                          <div className="flex justify-between items-center mt-2">
                                              <div className="text-xs text-slate-400 dark:text-slate-500">
                                                  {store.getUser(task.assigneeId!)?.name.split(' ')[0]}
                                              </div>
                                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                  {status !== 'todo' && (
                                                      <button onClick={() => moveTask(task.id, status === 'done' ? 'in-progress' : 'todo')} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded dark:text-slate-300">←</button>
                                                  )}
                                                  {status !== 'done' && (
                                                      <button onClick={() => moveTask(task.id, status === 'todo' ? 'in-progress' : 'done')} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded dark:text-slate-300">→</button>
                                                  )}
                                              </div>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          )}
        </div>

        {/* Input Area (Only for Chat) */}
        {activeTab === 'chat' && (
            <div className="p-4 bg-white dark:bg-dark-card border-t dark:border-dark-border shrink-0">
            <form onSubmit={(e) => handleSendMessage(e, false)} className="flex gap-2">
                <input 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder="Type a message..." 
                    className="flex-1 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
                <button type="submit" className="bg-brand-600 text-white p-2 rounded-lg hover:bg-brand-700">
                <Send size={20} />
                </button>
            </form>
            {input && input === aiResponse && (
                <div className="mt-2 text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    <span>You are sending AI generated content. It will be tagged.</span>
                </div>
            )}
            </div>
        )}
      </div>

      {/* Right Column: AI Assistant & Stats */}
      {isAiPanelOpen && (
        <div className="w-full md:w-80 flex flex-col gap-4 h-full min-h-0">
            {/* AI Panel */}
            <div className={`bg-white dark:bg-dark-card rounded-xl border dark:border-dark-border shadow-sm p-4 flex flex-col transition-all duration-300 ${isAiOutputExpanded ? 'flex-1 min-h-0' : 'flex-none'}`}>
                <div className="flex items-center justify-between mb-2 shrink-0">
                    <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-semibold">
                        <Bot size={20} /> AI Assistant
                    </div>
                    <div className="flex items-center gap-1">
                        <button 
                            onClick={generateInsights}
                            title="Generate Project Insights"
                            className="p-1.5 text-purple-600 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                        >
                            <Lightbulb size={18} />
                        </button>
                        <button 
                            onClick={() => setIsAiOutputExpanded(!isAiOutputExpanded)}
                            title={isAiOutputExpanded ? "Collapse Output" : "Expand Output"}
                            className="p-1.5 text-purple-600 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                        >
                            {isAiOutputExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                    </div>
                </div>
                
                {isAiOutputExpanded && (
                    <>
                        <div className="flex-1 overflow-y-auto mb-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 text-sm border dark:border-slate-700 min-h-0">
                            {aiResponse ? (
                                <div className="prose prose-sm max-w-none dark:prose-invert">
                                    {parseMarkdown(aiResponse)}
                                    <div className="mt-4 pt-2 border-t dark:border-slate-700 flex gap-2">
                                        <button onClick={insertAiResponse} className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs py-1.5 rounded hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center gap-1">
                                            <Copy size={12} /> Copy to Chat
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-slate-500 text-center gap-2">
                                    <Sparkles size={24} className="opacity-20" />
                                    <p>Ask me for coding help, explanations, or click the 💡 bulb for project insights.</p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-2 shrink-0">
                            <textarea 
                                value={aiPrompt}
                                onChange={(e) => setAiPrompt(e.target.value)}
                                placeholder="Ask the AI..."
                                className="w-full text-sm border border-slate-300 dark:border-slate-600 rounded-lg p-2 h-20 resize-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                            <button 
                                onClick={handleAskAI}
                                disabled={isGenerating}
                                className="w-full bg-purple-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-purple-700 disabled:opacity-70"
                            >
                                {isGenerating ? 'Thinking...' : 'Generate Response'}
                            </button>
                        </div>
                        
                        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 text-xs rounded-lg flex gap-2 border border-amber-100 dark:border-amber-900/50 shrink-0">
                            <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                            <p>Responsible Use: Always verify AI output. Plagiarism is discouraged.</p>
                        </div>
                    </>
                )}
            </div>

            {/* Stats Panel */}
            <div className="bg-white dark:bg-dark-card rounded-xl border dark:border-dark-border shadow-sm p-4 h-1/3 flex flex-col transition-colors min-h-[200px] shrink-0">
                <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Contribution Ratio</h3>
                <div className="flex-1 relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <RechartsPie>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                innerRadius={40}
                                outerRadius={60}
                                paddingAngle={5}
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        </RechartsPie>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 text-xs mt-2 text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-brand-500"></div> Human
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div> AI Assisted
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-dark-card rounded-xl max-w-lg w-full p-6 border dark:border-slate-700 shadow-2xl">
                <div className="flex justify-between items-center mb-4 border-b dark:border-slate-700 pb-2">
                    <h3 className="text-xl font-bold dark:text-white">Edit Project Details</h3>
                    <button onClick={() => setShowEditProjectModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white"><X size={24} /></button>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Title</label>
                        <input 
                            value={editProjectForm.title || ''} 
                            onChange={(e) => setEditProjectForm({...editProjectForm, title: e.target.value})} 
                            className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                        <textarea 
                            value={editProjectForm.description || ''} 
                            onChange={(e) => setEditProjectForm({...editProjectForm, description: e.target.value})} 
                            className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 h-32 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tech Stack (comma separated)</label>
                        <input 
                            value={editProjectForm.techStack?.join(', ') || ''} 
                            onChange={(e) => setEditProjectForm({...editProjectForm, techStack: e.target.value.split(',').map(s=>s.trim())})} 
                            className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tags (comma separated)</label>
                        <input 
                            value={editProjectForm.tags?.join(', ') || ''} 
                            onChange={(e) => setEditProjectForm({...editProjectForm, tags: e.target.value.split(',').map(s=>s.trim())})} 
                            className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button onClick={() => setShowEditProjectModal(false)} className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg">Cancel</button>
                    <button onClick={handleSaveProject} className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Members Modal */}
      {showMembersModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-dark-card rounded-xl max-w-md w-full p-6 border dark:border-slate-700 shadow-2xl">
                <div className="flex justify-between items-center mb-6 border-b dark:border-slate-700 pb-4">
                    <h3 className="text-xl font-bold dark:text-white flex items-center gap-2">
                        <Users size={20} className="text-brand-500" /> Project Members
                    </h3>
                    <button onClick={() => setShowMembersModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white"><X size={24} /></button>
                </div>
                
                <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                    {project.members.map(memberId => {
                        const member = store.getUser(memberId);
                        if (!member) return null;
                        const isMe = member.id === currentUser?.id;
                        return (
                            <div key={member.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border dark:border-slate-700">
                                <div 
                                    className="flex items-center gap-3 cursor-pointer hover:opacity-80"
                                    onClick={() => {
                                        setShowMembersModal(false);
                                        if (onViewProfile) onViewProfile(member.id);
                                    }}
                                >
                                    <img src={member.avatarUrl} className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700" />
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white text-sm hover:underline">{member.name} {isMe && '(You)'}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{member.college}</p>
                                    </div>
                                </div>
                                {isOwner && !isMe && (
                                    <button 
                                        onClick={() => handleRemoveMember(member.id)} 
                                        className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                        title="Remove Member"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;