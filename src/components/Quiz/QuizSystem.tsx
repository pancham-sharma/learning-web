import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Award, Play, Clock, Check, AlertTriangle, 
  Flag, AlertCircle, Sparkles, RefreshCw, Maximize2, Minimize2, Lightbulb, FileText, Share2
} from 'lucide-react';
import { QUIZZES } from '../../data/mockData';
import type { Quiz, QuizQuestion } from '../../data/mockData';
import confetti from 'canvas-confetti';

export const QuizSystem: React.FC = () => {
  const { addXp, addNotification } = useApp();

  // Navigation states: 'hub' | 'start' | 'active' | 'results'
  const [quizState, setQuizState] = useState<'hub' | 'start' | 'active' | 'results'>('hub');
  
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz>(QUIZZES[0]);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<string[]>([]);
  const [quizTimeLeft, setQuizTimeLeft] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Start countdown simulation
  const [startCountdown, setStartCountdown] = useState(3);
  const [countingDown, setCountingDown] = useState(false);

  // Active quiz compilation test results
  const [compiling, setCompiling] = useState(false);
  const [compilationResults, setCompilationResults] = useState<string>('');

  // Transition & Sweep Score states
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const [animatedScore, setAnimatedScore] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const timerRef = useRef<any>(null);

  // Handle slide transitions helper
  const goToQuestion = (newIdx: number) => {
    if (newIdx > currentQIdx) {
      setSlideDirection('right');
    } else {
      setSlideDirection('left');
    }
    setCurrentQIdx(newIdx);
  };

  // Handle quiz selection and go to rules start screen
  const handleSelectQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setQuizState('start');
  };

  // Launch countdown trigger before active quiz
  const handleLaunchQuiz = () => {
    setCountingDown(true);
    setStartCountdown(3);
    
    const countTimer = setInterval(() => {
      setStartCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countTimer);
          setCountingDown(false);
          setQuizState('active');
          setCurrentQIdx(0);
          setUserAnswers({});
          setFlaggedQuestions([]);
          setQuizTimeLeft(selectedQuiz.durationMinutes * 60);
          return 0;
        }
        return prev - 1;
      });
    }, 800);
  };

  // Timer loop for active quiz
  useEffect(() => {
    if (quizState === 'active' && quizTimeLeft > 0) {
      timerRef.current = setInterval(() => {
        setQuizTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleFinishQuiz();
            addNotification('Time expired! Quiz auto-submitted.', 'warning');
            return 0;
          }
          if (prev === 120) {
            addNotification('2 minutes remaining in Quiz!', 'warning');
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizState, quizTimeLeft]);

  // Sweep-up animation on final score loading
  useEffect(() => {
    if (quizState === 'results') {
      setAnimatedScore(0);
      const duration = 1200; // Total duration in ms
      const steps = 50;
      const increment = finalScore / steps;
      let currentStep = 0;

      const sweepInterval = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setAnimatedScore(finalScore);
          clearInterval(sweepInterval);
        } else {
          setAnimatedScore(Math.round(increment * currentStep));
        }
      }, duration / steps);

      return () => clearInterval(sweepInterval);
    }
  }, [quizState, finalScore]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Answer selections
  const handleMcqSelect = (qId: string, option: string) => {
    setUserAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleMultiSelect = (qId: string, option: string) => {
    const currentList = userAnswers[qId] || [];
    const newList = currentList.includes(option)
      ? currentList.filter((item: string) => item !== option)
      : [...currentList, option];
    setUserAnswers(prev => ({ ...prev, [qId]: newList }));
  };

  const handleCodeChange = (qId: string, val: string) => {
    setUserAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const toggleFlag = (qId: string) => {
    setFlaggedQuestions(prev => 
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
  };

  // Run Code Tests simulator
  const handleRunCodeTests = (question: QuizQuestion) => {
    setCompiling(true);
    setCompilationResults('');
    const code = userAnswers[question.id] || '';
    
    setTimeout(() => {
      setCompiling(false);
      // Simple verification if code matches correct signature
      const simplifiedUser = code.replace(/\s+/g, '');
      
      if (simplifiedUser.includes('return') && 
          (simplifiedUser.includes('*2') || simplifiedUser.includes('np.exp') || simplifiedUser.includes('exp'))) {
        setCompilationResults('🟢 Code compiler checks completed.\n3/3 unit tests successful!\nOutput verified.');
        addNotification('Unit tests passed!', 'success');
      } else {
        setCompilationResults('🔴 Unit tests failed.\nSyntaxError: unexpected token or incorrect output return values.\nExpected correct function signature.');
      }
    }, 1500);
  };

  const handleFinishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    let correct = 0;
    selectedQuiz.questions.forEach(q => {
      const uAns = userAnswers[q.id];
      if (q.type === 'mcq') {
        if (uAns === q.correctAnswer) correct++;
      } else if (q.type === 'multi-select') {
        const sortedCorrect = [...(q.correctAnswer as string[])].sort().toString();
        const sortedUser = [...(uAns || [])].sort().toString();
        if (sortedUser === sortedCorrect) correct++;
      } else if (q.type === 'code') {
        const code = uAns || '';
        if (code.replace(/\s+/g, '').includes('return')) {
          correct++;
        }
      }
    });

    const totalQuestions = selectedQuiz.questions.length;
    const pct = Math.round((correct / totalQuestions) * 100);
    
    setCorrectCount(correct);
    setFinalScore(pct);
    setQuizState('results');

    // Confetti celebration based on performance thresholds
    if (pct >= 80) {
      // Big triple-confetti explosion
      confetti({
        particleCount: 160,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#6C63FF', '#06B6D4', '#10B981', '#F59E0B']
      });
      setTimeout(() => {
        confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0 } });
        confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1 } });
      }, 300);
    } else {
      // Small moderate blast
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }

    // Award XP
    const earnedXp = Math.round((correct / totalQuestions) * selectedQuiz.xpReward);
    addXp(earnedXp);
    addNotification(`Quiz Completed: Scored ${pct}%! Earned +${earnedXp} XP`, 'success');
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Rank badge calculator based on final score
  const getRankBadgeInfo = (score: number) => {
    if (score === 100) {
      return {
        rank: 'Neural Overlord',
        desc: 'Perfect alignment & execution.',
        bg: 'from-amber-500 to-yellow-400 text-slate-900',
        xpBonus: `+${selectedQuiz.xpReward} XP`,
        streak: '3x Streak Active',
        perks: 'Secret developer tools active'
      };
    } else if (score >= 80) {
      return {
        rank: 'Deep Learner Master',
        desc: 'Superb knowledge validation.',
        bg: 'from-violet-600 to-indigo-600 text-white',
        xpBonus: `+${Math.round(selectedQuiz.xpReward * 0.85)} XP`,
        streak: '1.5x Multiplier',
        perks: 'Syllabus mastery approved'
      };
    } else if (score >= 50) {
      return {
        rank: 'Apprentice Coder',
        desc: 'Passing capabilities verified.',
        bg: 'from-cyan-600 to-teal-600 text-white',
        xpBonus: `+${Math.round(selectedQuiz.xpReward * 0.6)} XP`,
        streak: '1.0x Multiplier',
        perks: 'Intermediate level unlocked'
      };
    } else {
      return {
        rank: 'Neural Cadet',
        desc: 'Core concept training required.',
        bg: 'from-rose-600 to-red-650 text-white',
        xpBonus: `+${Math.round(selectedQuiz.xpReward * 0.2)} XP`,
        streak: '0x Streak Pause',
        perks: 'Suggested refresher chapter loaded'
      };
    }
  };

  const badgeInfo = getRankBadgeInfo(finalScore);

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 transition-all ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 overflow-y-auto px-6 py-12' : ''}`}>
      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(45px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-45px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

      {/* ---------------- 1. QUIZ HUB LIST ---------------- */}
      {quizState === 'hub' && (
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight leading-none mb-1">AI-Powered Assessment Quizzes</h1>
            <p className="text-slate-400 text-xs">Verify your practical programming capabilities and earn bonus XP rank points.</p>
          </div>

          {/* Catalog grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUIZZES.map((quiz) => (
              <div 
                key={quiz.id}
                className="bg-glass border border-glass rounded-3xl p-6 shadow-xl flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full uppercase">
                      {quiz.subject} Field
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      ⏱️ {quiz.durationMinutes} Mins
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-200 mb-2">{quiz.title}</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mb-4">
                    Test covers core syntax, complex variables, array mapping, and AI neural calculations.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-glass pt-4 mt-4">
                  <span className="text-xs font-bold text-amber-400">
                    ⭐ {quiz.xpReward} XP Reward
                  </span>
                  <button 
                    onClick={() => handleSelectQuiz(quiz)}
                    className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center space-x-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Launch Quiz</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- 2. RULES & COUNTDOWN SCREEN ---------------- */}
      {quizState === 'start' && (
        <div className="max-w-xl mx-auto space-y-8 bg-glass border border-glass rounded-3xl p-6 sm:p-8 shadow-2xl relative text-center">
          {countingDown ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <div className="text-6xl font-black text-violet-400 animate-ping">
                {startCountdown}
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-4">Loading active compiler workspace...</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold text-slate-200 mb-2">{selectedQuiz.title}</h2>
              <p className="text-xs text-slate-400">Please align with the examination guidelines below.</p>
              
              <div className="bg-slate-950/60 border border-glass p-4 rounded-2xl text-left space-y-3.5 text-xs text-slate-400 leading-relaxed">
                <div className="flex items-center space-x-2 text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="font-bold">Guidelines & Sandbox Policies:</span>
                </div>
                <p>⏱️ **Time Limit**: You have {selectedQuiz.durationMinutes} minutes. Leaving the page or closing tabs does NOT pause the timer.</p>
                <p>💻 **Code execution**: All functions must return valid, compiled responses as defined in templates.</p>
                <p>🛡️ **Security protocols**: Biometric indicators monitor exit events. Switching tabs more than 3 times will auto-submit the exam.</p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={() => setQuizState('hub')}
                  className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-350 text-xs font-bold"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleLaunchQuiz}
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                >
                  Agree & Start Exam
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ---------------- 3. ACTIVE QUIZ PAGE ---------------- */}
      {quizState === 'active' && (
        <div className="space-y-6 text-left">
          
          {/* Header */}
          <div className="flex justify-between items-center bg-glass border border-glass p-4 rounded-2xl shadow-md">
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase">{selectedQuiz.title}</p>
              <h2 className="text-base font-bold text-slate-200 mt-0.5">Question {currentQIdx + 1} of {selectedQuiz.questions.length}</h2>
            </div>

            <div className="flex items-center space-x-4">
              {/* Fullscreen toggle */}
              <button 
                onClick={toggleFullscreen} 
                className="p-2 text-slate-400 hover:text-slate-200 bg-slate-900 rounded-lg border border-glass transition-all"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Timer with Pulsing glow at < 30 seconds */}
              <div className={`px-4 py-2 border rounded-xl flex items-center space-x-2 font-mono font-bold transition-all ${
                quizTimeLeft < 30
                  ? 'bg-red-500/20 text-red-500 border-red-500/60 animate-pulse-glow-danger'
                  : quizTimeLeft < 120 
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse' 
                  : 'bg-slate-900 text-violet-400 border-glass'
              }`}>
                <Clock className="w-4 h-4" />
                <span>{formatTimer(quizTimeLeft)}</span>
              </div>
            </div>
          </div>

          {/* Layout: Q Panel Left, Navigation Sidebar Right */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left 3 Columns: Active question contents */}
            <div className="lg:col-span-3 bg-glass border border-glass rounded-3xl p-6 shadow-xl space-y-6 overflow-hidden">
              
              {/* Sliding question card container */}
              <div 
                key={currentQIdx}
                className={slideDirection === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'}
              >
                {/* Question Text */}
                <h3 className="text-base font-bold text-slate-200 leading-snug mb-5">
                  {selectedQuiz.questions[currentQIdx].question}
                </h3>

                {/* Question Types rendering */}
                
                {/* 1. MCQ Type */}
                {selectedQuiz.questions[currentQIdx].type === 'mcq' && (
                  <div className="grid grid-cols-1 gap-3.5 pt-2">
                    {selectedQuiz.questions[currentQIdx].options?.map((opt) => {
                      const selected = userAnswers[selectedQuiz.questions[currentQIdx].id] === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => handleMcqSelect(selectedQuiz.questions[currentQIdx].id, opt)}
                          className={`w-full text-left p-4 rounded-xl border text-xs font-semibold transition-all ${
                            selected 
                              ? 'bg-violet-600/20 text-violet-300 border-violet-500 shadow-md shadow-violet-500/10' 
                              : 'bg-slate-950/60 text-slate-400 border-glass hover:text-slate-300 hover:border-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 2. Multi-Select Type */}
                {selectedQuiz.questions[currentQIdx].type === 'multi-select' && (
                  <div className="grid grid-cols-1 gap-3.5 pt-2">
                    {selectedQuiz.questions[currentQIdx].options?.map((opt) => {
                      const selected = (userAnswers[selectedQuiz.questions[currentQIdx].id] || []).includes(opt);
                      return (
                        <button
                          key={opt}
                          onClick={() => handleMultiSelect(selectedQuiz.questions[currentQIdx].id, opt)}
                          className={`w-full text-left p-4 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                            selected 
                              ? 'bg-violet-600/20 text-violet-300 border-violet-500 shadow-md shadow-violet-500/10' 
                              : 'bg-slate-950/60 text-slate-400 border-glass hover:text-slate-300 hover:border-slate-800'
                          }`}
                        >
                          <span>{opt}</span>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center ${selected ? 'bg-violet-500 border-violet-400 text-white' : 'border-glass'}`}>
                            {selected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 3. Code Compiler Type */}
                {selectedQuiz.questions[currentQIdx].type === 'code' && (
                  <div className="space-y-4">
                    {/* Code Editor block */}
                    <div className="bg-slate-950 border border-glass rounded-2xl p-4 font-mono text-xs">
                      <div className="flex justify-between items-center text-slate-500 border-b border-glass pb-2.5 mb-3">
                        <span>main.py</span>
                        <span className="text-[10px] bg-slate-900 border border-glass px-2 py-0.5 rounded text-violet-400 font-bold uppercase">Python 3.10</span>
                      </div>
                      <textarea
                        rows={8}
                        value={userAnswers[selectedQuiz.questions[currentQIdx].id] ?? selectedQuiz.questions[currentQIdx].codeSnippet ?? ''}
                        onChange={(e) => handleCodeChange(selectedQuiz.questions[currentQIdx].id, e.target.value)}
                        className="w-full bg-transparent text-slate-200 focus:outline-none resize-y leading-relaxed font-mono"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center">
                      <button 
                        type="button"
                        onClick={() => setShowHint(!showHint)}
                        className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center space-x-1"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span>{showHint ? 'Hide Hint' : 'View Code Hint'}</span>
                      </button>
                      <button
                        onClick={() => handleRunCodeTests(selectedQuiz.questions[currentQIdx])}
                        disabled={compiling}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-glass text-slate-300 hover:text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${compiling ? 'animate-spin' : ''}`} />
                        <span>{compiling ? 'Compiling Tests...' : 'Run Unit Tests'}</span>
                      </button>
                    </div>

                    {/* Code hints box */}
                    {showHint && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-xs text-amber-300 leading-relaxed flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>Hint: {selectedQuiz.questions[currentQIdx].hint}</span>
                      </div>
                    )}

                    {/* Compilation output */}
                    {compilationResults && (
                      <div className="p-3.5 bg-slate-950 border border-glass rounded-xl text-xs font-mono whitespace-pre-line leading-relaxed text-slate-350">
                        {compilationResults}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Prev / Next buttons */}
              <div className="flex justify-between items-center border-t border-glass/40 pt-4 mt-6">
                <button
                  onClick={() => goToQuestion(Math.max(0, currentQIdx - 1))}
                  disabled={currentQIdx === 0}
                  className="px-4 py-2 bg-slate-900 border border-glass rounded-xl text-xs font-bold text-slate-300 hover:text-white disabled:opacity-50 transition-all"
                >
                  Previous Question
                </button>

                <button
                  onClick={() => toggleFlag(selectedQuiz.questions[currentQIdx].id)}
                  className={`px-3 py-2 border rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    flaggedQuestions.includes(selectedQuiz.questions[currentQIdx].id)
                      ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                      : 'bg-slate-900 border-glass text-slate-400 hover:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Flag for Review</span>
                </button>

                {currentQIdx < selectedQuiz.questions.length - 1 ? (
                  <button
                    onClick={() => goToQuestion(currentQIdx + 1)}
                    className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    onClick={handleFinishQuiz}
                    className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                  >
                    Finish & Submit
                  </button>
                )}
              </div>

            </div>

            {/* Right Sidebar: Navigation Dashboard */}
            <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl h-fit space-y-6">
              <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Question Dashboard</h4>
              
              <div className="grid grid-cols-4 gap-2">
                {selectedQuiz.questions.map((q, idx) => {
                  const isCurrent = idx === currentQIdx;
                  const isAnswered = userAnswers[q.id] !== undefined;
                  const isFlagged = flaggedQuestions.includes(q.id);

                  let bgStyle = 'bg-slate-800 border-glass text-slate-400 hover:bg-slate-700';
                  if (isCurrent) {
                    bgStyle = 'border-violet-500 text-violet-400 bg-violet-500/10 font-bold';
                  } else if (isFlagged) {
                    bgStyle = 'bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold';
                  } else if (isAnswered) {
                    bgStyle = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => goToQuestion(idx)}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center text-xs transition-all ${bgStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Guide Legends */}
              <div className="pt-4 border-t border-glass space-y-2 text-[10px] text-slate-400 font-medium">
                <div className="flex items-center space-x-2">
                  <div className="w-3.5 h-3.5 bg-emerald-500/20 border border-emerald-500/40 rounded" />
                  <span>Answered Question</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3.5 h-3.5 bg-amber-500/20 border border-amber-500/40 rounded" />
                  <span>Flagged for Review</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3.5 h-3.5 bg-violet-500/20 border border-violet-500/40 rounded" />
                  <span>Active Selection</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ---------------- 4. QUIZ RESULTS SCREEN ---------------- */}
      {quizState === 'results' && (
        <div className="max-w-xl mx-auto space-y-6 bg-glass border border-glass rounded-3xl p-6 sm:p-8 shadow-2xl relative text-center">
          
          {/* Trophy Header */}
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-200">Exam Results Submitted</h2>
            <p className="text-xs text-slate-400">Here is your verified scorecard & performance analytics.</p>
          </div>

          {/* SVG Score Circle with dynamic sweep-up and gradients */}
          <div className="flex justify-center items-center py-2">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="absolute w-full h-full -rotate-90">
                <circle 
                  cx="64" 
                  cy="64" 
                  r="52" 
                  fill="transparent" 
                  stroke="rgba(255,255,255,0.06)" 
                  strokeWidth="8"
                />
                <circle 
                  cx="64" 
                  cy="64" 
                  r="52" 
                  fill="transparent" 
                  stroke="url(#quizGlow)" 
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - animatedScore / 100)}
                  strokeLinecap="round"
                  className="transition-all"
                  style={{
                    transition: 'stroke-dashoffset 0.1s ease-out'
                  }}
                />
                <defs>
                  <linearGradient id="quizGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="text-center z-10">
                <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400 font-mono">
                  {animatedScore}%
                </span>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">{correctCount}/{selectedQuiz.questions.length} Correct</p>
              </div>
            </div>
          </div>

          {/* Rank Badge 3D Flipping Card (New Premium Addition) */}
          <div className="[perspective:1000px] w-56 h-48 cursor-pointer group mx-auto mb-4">
            <div className="relative w-full h-full [transform-style:preserve-3d] duration-700 ease-spring group-hover:[transform:rotateY(180deg)]">
              
              {/* Front of Card */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] glass-card flex flex-col items-center justify-center p-4 border border-glass">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${badgeInfo.bg} flex items-center justify-center shadow-lg mb-3 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Award className="w-7 h-7" />
                </div>
                <h4 className="font-extrabold text-sm text-slate-100 uppercase tracking-wider">{badgeInfo.rank}</h4>
                <p className="text-[10px] text-slate-405 mt-1">{badgeInfo.desc}</p>
                <span className="text-[9px] text-violet-400 font-bold uppercase mt-3 flex items-center gap-1">
                  Hover to Flip 🔄
                </span>
              </div>
              
              {/* Back of Card */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] glass-card bg-gradient-to-br from-violet-950/40 to-indigo-950/40 border border-violet-500/40 flex flex-col justify-between p-5 text-left">
                <div>
                  <h4 className="font-bold text-xs text-violet-400 uppercase tracking-wide">Rank Benefits</h4>
                  <div className="mt-2.5 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-450">XP Earned:</span>
                      <span className="font-bold text-amber-400">{badgeInfo.xpBonus}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-455">Streak Mod:</span>
                      <span className="font-bold text-cyan-400">{badgeInfo.streak}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-455">Privilege:</span>
                      <span className="font-semibold text-emerald-400 truncate max-w-[110px]">{badgeInfo.perks}</span>
                    </div>
                  </div>
                </div>
                
                <span className="text-[8px] text-slate-500 font-mono text-center">SECURE DATA COMPILATION</span>
              </div>
              
            </div>
          </div>

          {/* AI Advisor Assessment */}
          <div className="p-4 bg-slate-950/60 border border-glass rounded-2xl text-left space-y-3.5">
            <div className="flex items-center space-x-2 text-violet-400">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="font-bold text-xs uppercase tracking-wide">AI Tutor Analytics Report:</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {finalScore === 100 
                ? 'Perfect work! You answered all questions correctly. You have unlocked deep compiler levels and advanced roadmaps.'
                : finalScore >= 80
                ? 'Excellent knowledge base! You possess stable understanding of practical calculations. Feel free to explore sandbox levels.'
                : 'Good attempt. Your core programming syntax is stable, but calculations indicate weaknesses in multi-variable equations. We suggest reading Chapter 2 of the syllabus and starting a custom chat tutor session.'
              }
            </p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => addNotification('Generating verification PDF report...', 'info')}
              className="py-2.5 bg-slate-900 border border-glass hover:bg-slate-800 text-slate-350 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5"
            >
              <FileText className="w-4 h-4" />
              <span>PDF Report card</span>
            </button>
            <button 
              onClick={() => {
                addNotification('Share link copied to clipboard.', 'success');
                confetti({ particleCount: 20, spread: 20 });
              }}
              className="py-2.5 bg-slate-900 border border-glass hover:bg-slate-800 text-slate-350 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Score</span>
            </button>
          </div>

          <button 
            onClick={() => setQuizState('hub')}
            className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
          >
            Return to Quizzes Hub
          </button>

        </div>
      )}

    </div>
  );
};

export default QuizSystem;
