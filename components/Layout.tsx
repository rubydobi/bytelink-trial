import React from 'react';
import { 
  Home, 
  Users, 
  UserCircle, 
  LogOut, 
  Menu,
  X,
  Repeat,
  Moon,
  Sun,
  Bell
} from 'lucide-react';
import { ViewState } from '../types';
import { store } from '../services/store';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, onLogout, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(0);
  const currentUser = store.getCurrentUser();

  React.useEffect(() => {
    // Check initial theme preference
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
    
    // Check notifications
    if (currentUser) {
        const checkNotifs = () => {
            const notifs = store.getNotifications(currentUser.id);
            setUnreadCount(notifs.filter(n => !n.isRead || n.status === 'pending').length);
        };
        checkNotifs();
        const interval = setInterval(checkNotifs, 3000); // Poll for updates
        return () => clearInterval(interval);
    }
  }, [currentUser]);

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

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
        currentView === view
          ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
      {view === ViewState.DASHBOARD && unreadCount > 0 && (
          <span className="ml-auto bg-accent-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex flex-col md:flex-row transition-colors duration-300">
      {/* Mobile Header */}
      <div className="md:hidden bg-white dark:bg-dark-card border-b dark:border-dark-border px-4 py-3 flex items-center justify-between z-30 sticky top-0">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500">ByteLink</h1>
        <div className="flex items-center gap-3">
             <button 
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
                {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-brand-900" />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 dark:text-slate-300">
                {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-0 z-40 transform bg-white dark:bg-dark-card border-r dark:border-dark-border w-72 p-6 flex flex-col transition-transform duration-200 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="hidden md:flex justify-between items-center mb-10">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-10 h-10 bg-gradient-to-br from-brand-500 to-accent-500 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-brand-500/20">B</span>
                ByteLink
            </h1>
        </div>

        <nav className="space-y-3 flex-1">
          <NavItem view={ViewState.DASHBOARD} icon={Home} label="Dashboard" />
          <NavItem view={ViewState.FIND_COLLABORATORS} icon={Users} label="Collaborators" />
          <NavItem view={ViewState.PROFILE} icon={UserCircle} label="My Profile" />
        </nav>

        <div className="pt-8 border-t dark:border-dark-border space-y-3">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
             <div className="flex items-center gap-3">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
             </div>
             <div className={`w-10 h-5 rounded-full relative transition-colors ${isDarkMode ? 'bg-brand-500' : 'bg-slate-300'}`}>
                 <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
             </div>
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 rounded-xl transition-colors"
          >
            <Repeat size={20} />
            <span>Switch Account</span>
          </button>
          
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-[calc(100vh-60px)] md:h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;