import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { AppTab } from '../../context/AppContext';
import { 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  Search, 
  Sparkles, 
  LogOut, 
  ChevronDown,
  Shield,
  GraduationCap,
  Activity
} from 'lucide-react';

interface HeaderProps {
  setMobileSidebarOpen: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ setMobileSidebarOpen }) => {
  const { 
    theme, 
    toggleTheme, 
    activeTab, 
    setActiveTab, 
    user, 
    logout, 
    loginAs, 
    notifications, 
    markNotificationsAsRead 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'course-catalog': return 'Course Catalog';
      case 'course-detail': return 'Course Syllabus';
      case 'quiz-hub': return 'Assessment Center';
      case 'active-quiz': return 'Active Exam';
      case 'ai-assistant': return 'AI Tutor Hub';
      case 'video-learning': return 'Video Console';
      case 'teacher-dashboard': return 'Instructor Portal';
      case 'admin-panel': return 'System Administration';
      default: return 'LearnifyAI';
    }
  };

  const handleTabClick = (tab: AppTab) => {
    setActiveTab(tab);
    setShowProfileMenu(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-surface/75 backdrop-blur-[20px] border-b border-glass flex items-center justify-between px-6 transition-all duration-300">
      
      {/* Left side: Hamburger (Mobile) + Page Title (Desktop) */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setMobileSidebarOpen(true)}
          className="md:hidden p-2 rounded-xl border border-glass hover:bg-glass text-secondary"
          aria-label="Toggle Navigation Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Mini Logo */}
        <div 
          onClick={() => handleTabClick('landing')}
          className="flex md:hidden items-center space-x-2 cursor-pointer"
        >
          <div className="p-1.5 bg-gradient-to-tr from-primary to-accent-cyan rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Page Title */}
        <h2 className="hidden md:block text-display-md text-primary tracking-tight select-none">
          {getPageTitle()}
        </h2>
      </div>

      {/* Middle: Search/Command bar */}
      <div className="hidden sm:block flex-1 max-w-md mx-6 relative">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted group-focus-within:text-primary transition-colors duration-300">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Search dashboard, courses, and AI tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-12 rounded-xl bg-glass border border-glass text-sm text-primary placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 rounded border border-glass bg-glass font-mono text-[10px] text-muted">
              Ctrl+K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right side: Actions & Controls */}
      <div className="flex items-center space-x-4">
        
        {/* Theme toggle */}
        <button 
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center border border-glass bg-glass text-secondary hover:text-primary hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Dropdown Toggle */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-glass bg-glass text-secondary hover:text-primary hover:scale-110 active:scale-95 transition-all duration-300 relative"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-danger text-[10px] font-mono font-bold text-white flex items-center justify-center border border-surface animate-pulse-glow-danger">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 max-h-96 overflow-y-auto glass-card p-4 z-50 animate-scale-in">
              <div className="flex items-center justify-between border-b border-glass pb-2 mb-2">
                <span className="text-xs font-mono text-white">Notifications</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={() => {
                      markNotificationsAsRead();
                      setShowNotifications(false);
                    }}
                    className="text-[10px] font-mono text-primary hover:underline uppercase tracking-wider"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {notifications.length > 0 ? (
                  notifications.map(notif => (
                    <div 
                      key={notif.id}
                      className={`p-2.5 rounded-lg border border-glass/40 text-xs transition-colors ${
                        notif.read ? 'bg-glass/10 text-secondary' : 'bg-glass/30 text-white font-medium border-primary/20'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                          notif.type === 'success' ? 'bg-success/20 text-success' : 
                          notif.type === 'xp' ? 'bg-accent-amber/20 text-accent-amber' : 
                          notif.type === 'warning' ? 'bg-danger/20 text-danger' : 
                          'bg-primary/20 text-primary-light'
                        }`}>
                          {notif.type}
                        </span>
                        <span className="text-[9px] font-mono text-muted">{notif.time}</span>
                      </div>
                      <p className="line-clamp-2 leading-relaxed">{notif.title}</p>
                    </div>
                  ))
                ) : (
                  <div className="py-6 text-center text-muted font-mono text-xs">
                    No new alerts
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User XP & Profile Dropdown */}
        {user.role !== 'guest' ? (
          <div className="relative">
            <button 
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center space-x-2 p-1.5 rounded-xl border border-glass bg-glass hover:border-primary/30 transition-all duration-300"
            >
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-primary-dark text-white text-xs font-display flex items-center justify-center border border-primary/30 font-semibold select-none">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-surface" />
              </div>
              <ChevronDown className="w-4 h-4 text-muted" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-64 glass-card p-4 z-50 animate-scale-in">
                {/* User info */}
                <div className="border-b border-glass pb-3 mb-3">
                  <p className="text-sm font-semibold text-primary">{user.name}</p>
                  <p className="text-[10px] font-mono text-muted">@{user.username}</p>
                  
                  {/* XP Level Bar */}
                  <div className="mt-3.5 space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-accent-amber uppercase tracking-wider">Level {user.level}</span>
                      <span className="text-primary-light">{(user.xp % 1000)} / 1000 XP</span>
                    </div>
                    <div className="w-full h-1.5 bg-glass border border-glass rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full transition-all duration-500"
                        style={{ width: `${(user.xp % 1000) / 10}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Role Switcher Section */}
                <div className="space-y-1 mb-3">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-muted block mb-1">
                    Quick Role Switcher
                  </span>
                  
                  <button 
                    onClick={() => { loginAs('student'); setShowProfileMenu(false); }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      user.role === 'student' ? 'bg-primary/20 text-white border border-primary/30' : 'hover:bg-glass text-secondary'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Student</span>
                    </div>
                    {user.role === 'student' && <div className="w-1.5 h-1.5 rounded-full bg-success" />}
                  </button>

                  <button 
                    onClick={() => { loginAs('teacher'); setShowProfileMenu(false); }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      user.role === 'teacher' ? 'bg-accent-amber/20 text-white border border-accent-amber/30' : 'hover:bg-glass text-secondary'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Teacher</span>
                    </div>
                    {user.role === 'teacher' && <div className="w-1.5 h-1.5 rounded-full bg-success" />}
                  </button>

                  <button 
                    onClick={() => { loginAs('admin'); setShowProfileMenu(false); }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      user.role === 'admin' ? 'bg-rose-500/20 text-white border border-rose-500/30' : 'hover:bg-glass text-secondary'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      <span>Administrator</span>
                    </div>
                    {user.role === 'admin' && <div className="w-1.5 h-1.5 rounded-full bg-success" />}
                  </button>
                </div>

                {/* Log out */}
                <button 
                  onClick={() => {
                    logout();
                    setShowProfileMenu(false);
                  }}
                  className="w-full border-t border-glass pt-3 mt-1 flex items-center space-x-2 text-xs font-mono text-danger hover:text-red-400 text-left transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={() => handleTabClick('auth-login')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent-cyan text-white text-xs font-mono uppercase tracking-wider hover:scale-[1.02] shadow-lg shadow-primary/20 active:scale-[0.98] transition-all duration-300"
          >
            Sign In
          </button>
        )}

      </div>
    </header>
  );
};
export default Header;
