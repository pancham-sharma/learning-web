import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { AppTab } from '../../context/AppContext';
import { 
  Bell, Sun, Moon, LogOut, ChevronDown, User, Shield, BookOpen, GraduationCap, Award, Compass, MessageSquare, Sprout
} from 'lucide-react';


export const Navbar: React.FC = () => {
  const { 
    theme, toggleTheme, activeTab, setActiveTab, user, logout, loginAs, notifications, markNotificationsAsRead, teachersList 
  } = useApp();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const currentLevelProgress = (user.xp % 1000) / 10; // e.g. 2450 % 1000 = 450 -> 45%

  const handleTabClick = (tab: AppTab) => {
    setActiveTab(tab);
    setShowNotifDropdown(false);
    setShowProfileDropdown(false);
  };

  const getRoleBadgeColor = () => {
    if (user.role === 'admin') return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    if (user.role === 'teacher') return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    return 'bg-violet-500/20 text-violet-400 border-violet-500/30';
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-glass border-b border-glass backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleTabClick('landing')}>
          <div className="p-2 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-xl shadow-lg shadow-violet-500/25 flex items-center justify-center">
            <Sprout className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 font-sans tracking-wide">
            Earthbound Intelligence
          </span>
        </div>

        {/* Navigation Tabs (Hidden on mobile - handled by BottomNav) */}
        <nav className="hidden md:flex space-x-1 items-center">
          <button
            onClick={() => handleTabClick('landing')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'landing' 
                ? 'text-violet-400 bg-violet-500/10' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            Home
          </button>
          
          <button
            onClick={() => handleTabClick('course-catalog')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
              activeTab === 'course-catalog' || activeTab === 'course-detail'
                ? 'text-violet-400 bg-violet-500/10' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Explore</span>
          </button>

          {user.role !== 'guest' && (
            <>
              <button
                onClick={() => handleTabClick('dashboard')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
                  activeTab === 'dashboard' 
                    ? 'text-violet-400 bg-violet-500/10' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>My Dashboard</span>
              </button>

              <button
                onClick={() => handleTabClick('quiz-hub')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
                  activeTab === 'quiz-hub' || activeTab === 'active-quiz'
                    ? 'text-violet-400 bg-violet-500/10' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Quizzes</span>
              </button>

              <button
                onClick={() => handleTabClick('ai-assistant')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
                  activeTab === 'ai-assistant' 
                    ? 'text-violet-400 bg-violet-500/10' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <MessageSquare className="w-4 h-4 animate-pulse text-violet-400" />
                <span className="font-semibold text-violet-300">AI Tutor</span>
              </button>
            </>
          )}

          {user.role === 'teacher' && (
            <button
              onClick={() => handleTabClick('teacher-dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'teacher-dashboard' 
                  ? 'text-amber-400 bg-amber-500/10' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              Teacher Portal
            </button>
          )}

          {user.role === 'admin' && (
            <button
              onClick={() => handleTabClick('admin-panel')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
                activeTab === 'admin-panel' 
                  ? 'text-rose-400 bg-rose-500/10' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </button>
          )}
        </nav>

        {/* Right Side Buttons */}
        <div className="flex items-center space-x-4">
          
          {/* Gamified XP Indicator (Shown for Authenticated Users) */}
          {user.role !== 'guest' && (
            <div className="hidden lg:flex items-center space-x-2 bg-slate-900/50 dark:bg-slate-950/60 border border-glass rounded-full px-3 py-1.5 cursor-pointer hover:border-violet-500/30 transition-all" onClick={() => handleTabClick('dashboard')}>
              <div className="flex items-center justify-center bg-gradient-to-tr from-amber-500 to-yellow-500 text-slate-950 font-bold text-xs w-6 h-6 rounded-full">
                L{user.level}
              </div>
              <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full transition-all duration-500" 
                  style={{ width: `${currentLevelProgress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-300">
                {user.xp} XP
              </span>
            </div>
          )}

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 rounded-xl transition-all border border-transparent hover:border-glass"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
          </button>

          {/* Notification Button */}
          {user.role !== 'guest' && (
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifDropdown(!showNotifDropdown);
                  setShowProfileDropdown(false);
                  if (!showNotifDropdown) markNotificationsAsRead();
                }}
                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 rounded-xl transition-all border border-transparent hover:border-glass relative"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                )}
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-slate-900/95 border border-glass rounded-2xl shadow-2xl p-4 z-50 backdrop-blur-xl">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-sm text-slate-200">Real-Time Alerts</h3>
                    <span className="text-xs text-violet-400 font-medium cursor-pointer" onClick={markNotificationsAsRead}>Mark all read</span>
                  </div>
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No notifications yet.</p>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          className={`p-2.5 rounded-xl border border-glass/40 text-xs transition-all ${
                            !n.read ? 'bg-violet-950/20 border-violet-500/25' : 'bg-slate-800/30'
                          }`}
                        >
                          <div className="flex justify-between mb-1">
                            <span className="font-semibold text-slate-300">
                              {n.type === 'xp' ? '⭐ XP Earned' : n.type === 'success' ? '🏆 Achievement' : '📢 Notice'}
                            </span>
                            <span className="text-[10px] text-slate-500">{n.time}</span>
                          </div>
                          <p className="text-slate-400 leading-relaxed">{n.title}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Profile Dropdown / Login Button */}
          {user.role === 'guest' ? (
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleTabClick('auth-login')}
                className="hidden sm:block px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-all"
              >
                Sign In
              </button>
              <button 
                onClick={() => handleTabClick('auth-signup')}
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet-500/20 transition-all transform hover:scale-105 shimmer-btn"
              >
                Get Started
              </button>
            </div>
          ) : (
            <div className="relative">
              <button 
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotifDropdown(false);
                }}
                className="flex items-center space-x-2 p-1.5 hover:bg-slate-800/40 rounded-xl transition-all border border-glass"
              >
                <img 
                  src={user.role === 'teacher' ? (teachersList[0]?.avatar || 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&auto=format&fit=crop&q=80') : user.role === 'admin' ? 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'} 
                  alt="avatar" 
                  className="w-7 h-7 rounded-full object-cover border border-violet-500/30"
                />
                <span className="hidden sm:block text-xs font-semibold text-slate-300 max-w-[90px] truncate">{user.name}</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* Profile Dropdown */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-3 w-64 bg-slate-900/95 border border-glass rounded-2xl shadow-2xl p-3 z-50 backdrop-blur-xl">
                  <div className="px-3 py-2 border-b border-glass/60 mb-2">
                    <p className="text-xs font-bold text-slate-200 truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-400 truncate mb-1">@{user.username}</p>
                    <span className={`inline-block text-[9px] px-2 py-0.5 rounded-full border ${getRoleBadgeColor()}`}>
                      {user.role.toUpperCase()}
                    </span>
                  </div>

                  {/* Demo Role Switcher */}
                  <div className="bg-slate-950/60 border border-glass p-2 rounded-xl mb-2">
                    <p className="text-[10px] font-bold text-slate-400 mb-1">DEMO ROLE CHANGER</p>
                    <div className="grid grid-cols-3 gap-1">
                      <button 
                        onClick={() => loginAs('student')}
                        className={`text-[9px] py-1 font-semibold rounded ${user.role === 'student' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >
                        Student
                      </button>
                      <button 
                        onClick={() => loginAs('teacher')}
                        className={`text-[9px] py-1 font-semibold rounded ${user.role === 'teacher' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >
                        Teacher
                      </button>
                      <button 
                        onClick={() => loginAs('admin')}
                        className={`text-[9px] py-1 font-semibold rounded ${user.role === 'admin' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  {/* Profile Menu links */}
                  <div className="space-y-1">
                    <button 
                      onClick={() => handleTabClick('dashboard')}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/40 rounded-xl transition-all"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>My Profile & Stats</span>
                    </button>
                    <button 
                      onClick={() => handleTabClick('course-catalog')}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/40 rounded-xl transition-all"
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>Enrolled Courses</span>
                    </button>
                    <button 
                      onClick={() => {
                        logout();
                        setShowProfileDropdown(false);
                      }}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all border border-transparent hover:border-rose-500/10"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </header>
  );
};
export default Navbar;
