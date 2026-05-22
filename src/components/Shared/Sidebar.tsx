import React from 'react';
import { useApp } from '../../context/AppContext';
import type { AppTab } from '../../context/AppContext';
import { 
  Compass, 
  Award, 
  MessageSquare, 
  Video, 
  Shield, 
  ChevronLeft, 
  ChevronRight, 
  LogOut,
  Sparkles,
  User,
  Settings,
  LayoutDashboard
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  collapsed, 
  setCollapsed, 
  mobileOpen, 
  setMobileOpen 
}) => {
  const { activeTab, setActiveTab, user, logout } = useApp();

  const handleTabClick = (tab: AppTab) => {
    setActiveTab(tab);
    setMobileOpen(false); // Close mobile drawer when navigating
  };

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      roles: ['student', 'teacher', 'admin'],
      tab: 'dashboard' as AppTab,
    },
    {
      id: 'course-catalog',
      label: 'Explore Courses',
      icon: Compass,
      roles: ['student', 'teacher', 'admin', 'guest'],
      tab: 'course-catalog' as AppTab,
    },
    {
      id: 'quiz-hub',
      label: 'Quizzes & Badges',
      icon: Award,
      roles: ['student', 'teacher', 'admin'],
      tab: 'quiz-hub' as AppTab,
    },
    {
      id: 'ai-assistant',
      label: 'AI Tutor',
      icon: MessageSquare,
      roles: ['student', 'teacher', 'admin'],
      tab: 'ai-assistant' as AppTab,
      glow: true,
    },
    {
      id: 'video-learning',
      label: 'Video Console',
      icon: Video,
      roles: ['student', 'teacher', 'admin'],
      tab: 'video-learning' as AppTab,
    },
    {
      id: 'teacher-dashboard',
      label: 'Teacher Portal',
      icon: Settings,
      roles: ['teacher'],
      tab: 'teacher-dashboard' as AppTab,
    },
    {
      id: 'admin-panel',
      label: 'Admin Control',
      icon: Shield,
      roles: ['admin'],
      tab: 'admin-panel' as AppTab,
    }
  ];

  // Filter items based on user role
  const visibleItems = navItems.filter(item => item.roles.includes(user.role));

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-surface border-r border-glass text-secondary">
      {/* Top Section */}
      <div>
        {/* Logo Area (Fixed Top, doesn't scroll) */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-glass bg-surface/50 backdrop-blur-md sticky top-0 z-10">
          <div 
            onClick={() => handleTabClick('landing')}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div className="p-2 bg-gradient-to-tr from-primary to-accent-cyan rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            {!collapsed && (
              <span className="font-display font-bold text-lg bg-clip-text text-transparent bg-grad-brand tracking-tight">
                LearnifyAI
              </span>
            )}
          </div>
          
          {/* Collapse toggle (desktop only) */}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1.5 rounded-lg border border-glass hover:bg-glass text-muted hover:text-primary transition-all duration-300"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* User Info (Mini) */}
        {!collapsed && user.role !== 'guest' && (
          <div className="px-6 py-4 border-b border-glass/50 bg-glass/20 flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary-dark text-white flex items-center justify-center font-display font-semibold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface animate-pulse-glow" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-primary truncate">{user.name}</p>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary-light border border-primary/20">
                {user.role}
              </span>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="p-3 space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)]">
          {visibleItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab || 
                             (item.tab === 'course-catalog' && activeTab === 'course-detail') ||
                             (item.tab === 'quiz-hub' && activeTab === 'active-quiz');
            
            return (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => handleTabClick(item.tab)}
                  className={`w-full flex items-center rounded-xl py-3 px-4 text-left transition-all duration-300 ${
                    isActive 
                      ? 'bg-glass text-white border-l-[3px] border-primary font-medium' 
                      : 'hover:bg-glass/50 hover:text-white border-l-[3px] border-transparent font-normal'
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${
                    isActive 
                      ? 'text-primary' 
                      : item.glow 
                      ? 'text-accent-cyan animate-pulse' 
                      : 'text-muted group-hover:text-secondary'
                  }`} />
                  
                  {!collapsed && (
                    <span className="ml-3 text-sm font-body truncate">
                      {item.label}
                    </span>
                  )}
                </button>

                {/* Collapsed Tooltip */}
                {collapsed && (
                  <div className="absolute left-20 top-1/2 -translate-y-1/2 bg-card border border-glass px-3 py-1.5 rounded-lg text-xs font-mono text-white opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300 z-50 whitespace-nowrap shadow-xl">
                    {item.label}
                    <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-card border-l border-b border-glass rotate-45" />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-glass">
        {user.role !== 'guest' ? (
          <div className="relative group">
            <button
              onClick={() => {
                logout();
                setMobileOpen(false);
              }}
              className="w-full flex items-center rounded-xl py-3 px-4 text-left hover:bg-danger/10 hover:text-danger text-muted transition-all duration-300"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="ml-3 text-sm font-body font-medium truncate">
                  Log Out
                </span>
              )}
            </button>
            {collapsed && (
              <div className="absolute left-20 top-1/2 -translate-y-1/2 bg-danger border border-danger/20 px-3 py-1.5 rounded-lg text-xs font-mono text-white opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300 z-50 whitespace-nowrap shadow-xl">
                Log Out
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-danger rotate-45" />
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => handleTabClick('auth-login')}
            className="w-full flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent-cyan p-2.5 text-center text-xs font-mono text-white uppercase tracking-wider hover:opacity-90 transition-all"
          >
            {!collapsed ? 'Sign In' : <User className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (visible md+) */}
      <aside 
        style={{ width: collapsed ? '72px' : '260px' }}
        className="hidden md:block h-screen fixed left-0 top-0 z-30 transition-all duration-300 ease-spring"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (visible <md, overlay) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Overlay backdrop */}
          <div 
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          />
          
          {/* Drawer Panel */}
          <div className="relative flex flex-col w-72 h-full bg-surface shadow-2xl animate-slide-right z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
export default Sidebar;
