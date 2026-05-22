import React from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Zap, BookOpen, X } from 'lucide-react';

export const LevelUpModal: React.FC = () => {
  const { user, showLevelUp, setShowLevelUp } = useApp();

  if (!showLevelUp) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      
      <div className="relative max-w-md w-full bg-slate-900 border-2 border-violet-500/40 rounded-3xl p-6 shadow-2xl text-center backdrop-blur-2xl bg-gradient-to-b from-violet-950/20 via-slate-900 to-slate-900 overflow-hidden transform transition-all scale-100">
        
        {/* Glow effect */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-600/30 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button 
          onClick={() => setShowLevelUp(false)}
          className="absolute top-4 right-4 p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-all border border-glass"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Trophy Burst */}
        <div className="relative mx-auto w-24 h-24 mb-4 flex items-center justify-center">
          <div className="absolute inset-0 bg-violet-500/20 rounded-full animate-ping" />
          <div className="relative p-5 bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 rounded-2xl shadow-xl flex items-center justify-center transform rotate-6 animate-bounce">
            <Award className="w-12 h-12" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-violet-400 to-cyan-400 mb-1">
          LEVEL UP!
        </h2>
        <p className="text-slate-400 text-sm mb-6">You have mastered key topics and earned a higher status.</p>

        {/* Level Badge details */}
        <div className="bg-slate-950/60 border border-glass rounded-2xl p-4 mb-6 flex items-center justify-around">
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase">Old Level</p>
            <p className="text-xl font-bold text-slate-400">Level {user.level - 1}</p>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div>
            <p className="text-[10px] font-bold text-amber-400 uppercase">Current Level</p>
            <p className="text-2xl font-black text-amber-300">Level {user.level}</p>
          </div>
        </div>

        {/* Rewards Unlocks */}
        <div className="text-left space-y-3 mb-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide px-1">Mastery Perks Unlocked:</p>
          
          <div className="flex items-center space-x-3 bg-slate-800/40 border border-glass/40 p-2.5 rounded-xl">
            <div className="p-1.5 bg-violet-500/20 text-violet-400 rounded-lg">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Advanced AI Chat Modules</p>
              <p className="text-[10px] text-slate-400">AI Tutor now offers code debugging compilation tools.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-slate-800/40 border border-glass/40 p-2.5 rounded-xl">
            <div className="p-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Expert Quiz Modules</p>
              <p className="text-[10px] text-slate-400">Unlock expert-level interactive exams and certifications.</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => setShowLevelUp(false)}
          className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-violet-500/30 transition-all transform active:scale-95"
        >
          Awesome, Continue Learning!
        </button>

      </div>
    </div>
  );
};
export default LevelUpModal;
