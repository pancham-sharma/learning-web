import React, { useState, useEffect, useRef } from 'react';
import { Wind, Play, Pause, RotateCcw, X, Info } from 'lucide-react';

type BreathingPhase = 'idle' | 'inhale' | 'hold' | 'exhale';

export const BreathingWidget: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<BreathingPhase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const timerRef = useRef<number | null>(null);

  // Phase durations
  const DURATIONS = {
    inhale: 4,
    hold: 7,
    exhale: 8,
  };

  useEffect(() => {
    if (isActive) {
      // If idle, start inhale
      if (phase === 'idle') {
        setPhase('inhale');
        setSecondsLeft(DURATIONS.inhale);
      }

      timerRef.current = window.setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            // Shift phases
            if (phase === 'inhale') {
              setPhase('hold');
              return DURATIONS.hold;
            } else if (phase === 'hold') {
              setPhase('exhale');
              return DURATIONS.exhale;
            } else {
              // Completed a cycle
              setCycleCount(c => c + 1);
              setPhase('inhale');
              return DURATIONS.inhale;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [isActive, phase]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setPhase('idle');
    setSecondsLeft(4);
    setCycleCount(0);
  };

  // Compute CSS scale and transition classes based on phase
  const getCircleStyles = () => {
    switch (phase) {
      case 'inhale':
        return {
          transform: 'scale(1.8)',
          transition: `transform ${DURATIONS.inhale}s linear`,
          backgroundColor: 'rgba(151, 71, 35, 0.25)', // Terracotta highlight glow
          borderColor: 'rgba(151, 71, 35, 0.6)',
        };
      case 'hold':
        return {
          transform: 'scale(1.8)',
          transition: 'transform 0.5s ease-in-out',
          backgroundColor: 'rgba(40, 56, 39, 0.25)', // Moss green calm hold
          borderColor: 'rgba(40, 56, 39, 0.6)',
          animation: 'pulse-slow 2s infinite ease-in-out',
        };
      case 'exhale':
        return {
          transform: 'scale(1.0)',
          transition: `transform ${DURATIONS.exhale}s linear`,
          backgroundColor: 'rgba(173, 192, 168, 0.15)', // light sage
          borderColor: 'rgba(173, 192, 168, 0.4)',
        };
      default:
        return {
          transform: 'scale(1.0)',
          backgroundColor: 'rgba(74, 88, 71, 0.08)',
          borderColor: 'rgba(74, 88, 71, 0.15)',
        };
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold Breath';
      case 'exhale':
        return 'Breathe Out';
      default:
        return 'Mindful Pause';
    }
  };

  const getInstructionText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe in quietly through your nose';
      case 'hold':
        return 'Keep air in your lungs and settle your mind';
      case 'exhale':
        return 'Exhale completely through mouth with a whoosh';
      default:
        return 'Press play to begin a 4-7-8 breathing exercise';
    }
  };

  return (
    <div className="p-6 rounded-3xl glass-card text-center max-w-sm mx-auto relative overflow-hidden">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-slate-500/10 rounded-full transition-colors text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* Info toggle */}
      <button
        onClick={() => setShowInfo(!showInfo)}
        className="absolute top-4 left-4 p-1 hover:bg-slate-500/10 rounded-full transition-colors text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
        title="About 4-7-8 Breathing"
      >
        <Info className="w-4 h-4" />
      </button>

      {showInfo ? (
        <div className="h-64 flex flex-col justify-between text-left text-xs animate-fade-in py-2">
          <div>
            <h4 className="font-display font-semibold text-sm mb-2 text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              The 4-7-8 Technique
            </h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
              Developed by Dr. Andrew Weil, this technique acts as a natural tranquilizer for the nervous system. By forcing the breath to slow down, it:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-400">
              <li>Triggers the parasympathetic relaxation response</li>
              <li>Lowers heart rate and blood pressure</li>
              <li>Reduces anxiety, clearing mental clutter</li>
              <li>Improves focus and cognitive endurance</li>
            </ul>
          </div>
          <button
            onClick={() => setShowInfo(false)}
            className="w-full btn-outline py-1 px-3 mt-3 text-[11px] h-8 flex items-center justify-center font-bold"
          >
            Back to Exercise
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-between min-h-[16rem]">
          {/* Status Badge */}
          <div className="bg-violet-500/10 text-violet-700 dark:text-violet-300 text-[10px] px-3.5 py-1 rounded-full border border-violet-500/25 font-bold uppercase tracking-wider mb-2">
            {phase !== 'idle' ? `Cycle ${cycleCount + 1}` : '4-7-8 Breathing'}
          </div>

          {/* Animated Circle */}
          <div className="w-44 h-44 flex items-center justify-center relative my-4">
            {/* Background static circle */}
            <div className="w-24 h-24 rounded-full border border-dashed border-slate-600/30 absolute" />

            {/* Expanding/Contracting Circle */}
            <div
              className="w-24 h-24 rounded-full border-2 flex items-center justify-center shadow-lg"
              style={getCircleStyles()}
            >
              <div className="flex flex-col items-center justify-center">
                <span className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-100">
                  {phase !== 'idle' ? secondsLeft : <Wind className="w-7 h-7 text-indigo-600 dark:text-indigo-400 animate-float" />}
                </span>
                {phase !== 'idle' && (
                  <span className="text-[9px] uppercase tracking-widest font-mono text-slate-600 dark:text-slate-400 mt-1">
                    sec
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Instruction */}
          <div className="h-12 flex flex-col justify-center mb-4">
            <h4 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100 transition-colors duration-300">
              {getPhaseText()}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
              {getInstructionText()}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-3">
            <button
              onClick={resetTimer}
              className="p-2.5 rounded-full border border-glass hover:bg-slate-500/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={toggleTimer}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 ${
                isActive
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-violet-600 hover:bg-violet-700 text-white'
              }`}
            >
              {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BreathingWidget;
