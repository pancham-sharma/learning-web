import React from 'react';
import { useApp } from '../../context/AppContext';
import type { AppTab } from '../../context/AppContext';
import { Home, Compass, MessageSquare, GraduationCap, Award } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, user } = useApp();

  const handleTabClick = (tab: AppTab) => {
    setActiveTab(tab);
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900/90 border-t border-glass backdrop-blur-lg px-4 py-2 flex items-center justify-around pb-safe">
      
      {/* Home */}
      <button 
        onClick={() => handleTabClick('landing')}
        className={`flex flex-col items-center justify-center space-y-1 transition-all ${
          activeTab === 'landing' ? 'text-violet-400' : 'text-slate-400'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-medium">Home</span>
      </button>

      {/* Catalog */}
      <button 
        onClick={() => handleTabClick('course-catalog')}
        className={`flex flex-col items-center justify-center space-y-1 transition-all ${
          activeTab === 'course-catalog' || activeTab === 'course-detail' ? 'text-violet-400' : 'text-slate-400'
        }`}
      >
        <Compass className="w-5 h-5" />
        <span className="text-[10px] font-medium">Explore</span>
      </button>

      {/* Floating AI Assistant FAB */}
      <div className="relative -top-4">
        <button 
          onClick={() => handleTabClick(user.role === 'guest' ? 'auth-login' : 'ai-assistant')}
          className="p-3.5 bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-full shadow-lg shadow-violet-500/40 border-2 border-slate-950 active:scale-95 transition-all animate-bounce"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>

      {/* Dashboard */}
      <button 
        onClick={() => handleTabClick(user.role === 'guest' ? 'auth-login' : 'dashboard')}
        className={`flex flex-col items-center justify-center space-y-1 transition-all ${
          activeTab === 'dashboard' ? 'text-violet-400' : 'text-slate-400'
        }`}
      >
        <GraduationCap className="w-5 h-5" />
        <span className="text-[10px] font-medium">Dashboard</span>
      </button>

      {/* Quizzes */}
      <button 
        onClick={() => handleTabClick(user.role === 'guest' ? 'auth-login' : 'quiz-hub')}
        className={`flex flex-col items-center justify-center space-y-1 transition-all ${
          activeTab === 'quiz-hub' || activeTab === 'active-quiz' ? 'text-violet-400' : 'text-slate-400'
        }`}
      >
        <Award className="w-5 h-5" />
        <span className="text-[10px] font-medium">Quizzes</span>
      </button>

    </div>
  );
};
export default BottomNav;
