import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Flame, Award, Play, Calendar, AlertCircle, Sparkles, BookOpen, 
  Hourglass, ArrowUp, ArrowDown, Activity, Zap, Code, Wind
} from 'lucide-react';
import { ProgressHarvester } from '../Shared/ProgressHarvester';
import { BreathingWidget } from '../Shared/BreathingWidget';
import { COURSES, LEADERBOARD } from '../../data/mockData';

export const StudentDashboard: React.FC = () => {
  const { user, streakDays, addNotification, setActiveTab, setActiveCourseId } = useApp();
  const [showBreathing, setShowBreathing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('Welcome back');
  const [greetingIcon, setGreetingIcon] = useState('☀️');

  //Greeting logic & Skeleton simulation
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
      setGreetingIcon('🌅');
    } else if (hour < 18) {
      setGreeting('Good afternoon');
      setGreetingIcon('☀️');
    } else {
      setGreeting('Good evening');
      setGreetingIcon('🌙');
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Class countdown timer
  const [timeLeft, setTimeLeft] = useState(252); // 4m 12s in seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          addNotification('Live Class: "Transformers Architecture Deep Dive" has started!', 'info');
          return 300; // Reset to 5m
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatCountdown = (totalSecs: number) => {
    const min = Math.floor(totalSecs / 60);
    const sec = totalSecs % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const enrolledCourses = COURSES.filter(c => user.enrolledCourseIds.includes(c.id));

  // Custom Radar Chart coordinates for Student Skills
  const skills = [
    { subject: 'Python', value: 85, angle: 0 },
    { subject: 'React', value: 55, angle: 60 },
    { subject: 'AI Models', value: 90, angle: 120 },
    { subject: 'Cloud', value: 40, angle: 180 },
    { subject: 'Cyber Sec', value: 75, angle: 240 },
    { subject: 'Data Sci', value: 65, angle: 300 }
  ];

  const getRadarCoords = (value: number, angleDegrees: number) => {
    const angleRadians = (angleDegrees - 90) * (Math.PI / 180);
    const radius = (value / 100) * 70; // 70 is max radius
    const x = 100 + radius * Math.cos(angleRadians);
    const y = 100 + radius * Math.sin(angleRadians);
    return `${x},${y}`;
  };

  const radarPolygonPoints = skills.map(s => getRadarCoords(s.value, s.angle)).join(' ');
  const radarGrid100 = skills.map(s => getRadarCoords(100, s.angle)).join(' ');
  const radarGrid75 = skills.map(s => getRadarCoords(75, s.angle)).join(' ');
  const radarGrid50 = skills.map(s => getRadarCoords(50, s.angle)).join(' ');

  const handleResumeCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setActiveTab('video-learning');
  };

  // Render Shimmer Skeleton
  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Welcome Banner Skeleton */}
        <div className="h-44 w-full bg-glass border border-glass rounded-3xl relative overflow-hidden shimmer-bg" />
        
        {/* Widget Grid Skeletons */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-64 bg-glass border border-glass rounded-3xl shimmer-bg" />
            <div className="h-60 bg-glass border border-glass rounded-3xl shimmer-bg" />
          </div>
          <div className="space-y-6">
            <div className="h-60 bg-glass border border-glass rounded-3xl shimmer-bg" />
            <div className="h-64 bg-glass border border-glass rounded-3xl shimmer-bg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-up">
      
      {/* 1. Welcome Card (Full Width) */}
      <div className="relative rounded-3xl bg-grad-card border border-glass p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent-cyan/10 pointer-events-none" />
        
        {/* Left Side Details */}
        <div className="space-y-4 text-center md:text-left z-10 flex-1">
          <div className="inline-flex items-center space-x-2 bg-glass border border-glass px-3 py-1 rounded-full text-xs text-primary-light font-mono font-medium">
            <span>{greetingIcon}</span>
            <span>{greeting}, {user.name.split(' ')[0]}!</span>
          </div>
          <h1 className="text-display-lg text-main font-bold leading-tight tracking-tight">
            Ready to crush today's objectives?
          </h1>
          
          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <button 
              onClick={() => setActiveTab('course-catalog')}
              className="px-3.5 py-1.5 rounded-full bg-glass hover:bg-primary/25 border border-glass text-xs font-mono text-main transition-all"
            >
              🚀 Catalog
            </button>
            <button 
              onClick={() => setActiveTab('ai-assistant')}
              className="px-3.5 py-1.5 rounded-full bg-glass hover:bg-accent-cyan/25 border border-glass text-xs font-mono text-main transition-all"
            >
              🤖 Ask AI
            </button>
            <button 
              onClick={() => setActiveTab('quiz-hub')}
              className="px-3.5 py-1.5 rounded-full bg-glass hover:bg-accent-amber/25 border border-glass text-xs font-mono text-main transition-all"
            >
              🏆 Practice Quiz
            </button>
          </div>
        </div>

        {/* Right Side Stats & Circular progress */}
        <div className="flex items-center space-x-8 z-10 bg-glass/25 border border-glass/40 px-6 py-4 rounded-2xl backdrop-blur-md">
          
          {/* Daily Streak Indicator */}
          <div className="flex flex-col items-center">
            <div className="relative group">
              <div className="w-14 h-14 rounded-full bg-accent-amber/15 flex items-center justify-center border border-accent-amber/30 animate-pulse-glow">
                <Flame className="w-7 h-7 text-accent-amber fill-accent-amber" />
              </div>
              <span className="absolute -top-1 -right-1 bg-danger text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full">
                x{user.streak}
              </span>
            </div>
            <span className="text-[10px] font-mono text-muted uppercase tracking-wider mt-2">Streak</span>
          </div>

          {/* Goal Circular progress ring */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="40" 
                  className="stroke-glass fill-none" 
                  strokeWidth="8"
                />
                <circle 
                  cx="50" cy="50" r="40" 
                  className="stroke-primary fill-none transition-all duration-1000 ease-out" 
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * 80) / 100} // 80% progress
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xs font-mono font-bold text-main">80%</span>
            </div>
            <span className="text-[10px] font-mono text-muted uppercase tracking-wider mt-2">Daily Goal</span>
          </div>

        </div>
      </div>

      {/* Progress Harvester (Knowledge Garden) */}
      <ProgressHarvester />

      {/* 2. Masonry Widget Grid (3 cols) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Left Column Widgets */}
        <div className="space-y-6">
          
          {/* Continue Learning */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span>Continue Learning</span>
              </h3>
              <span className="text-[10px] font-mono text-muted">Active (2)</span>
            </div>
            <div className="space-y-4">
              {enrolledCourses.slice(0, 2).map(course => (
                <div key={course.id} className="p-3 bg-glass/20 border border-glass rounded-2xl flex flex-col justify-between hover:border-primary/30 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-mono uppercase bg-primary/10 text-primary-light border border-primary/20 px-2 py-0.5 rounded-full">
                      {course.subject}
                    </span>
                    <span className="text-[10px] font-mono text-muted font-bold">{course.progress}%</span>
                  </div>
                  <h4 className="text-xs font-semibold text-main line-clamp-1">{course.title}</h4>
                  
                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-glass border border-glass rounded-full overflow-hidden my-2.5">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <button 
                    onClick={() => handleResumeCourse(course.id)}
                    className="w-full flex items-center justify-center space-x-1.5 py-1.5 rounded-xl bg-glass border border-glass text-[10px] font-mono uppercase text-main hover:bg-primary/20 hover:border-primary/30 transition-all"
                  >
                    <Play className="w-3 h-3 fill-current text-primary" />
                    <span>Resume Lesson</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Enrolled Subjects */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Code className="w-4 h-4 text-accent-cyan" />
                <span>Enrolled Subjects</span>
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Python Core', count: 12, progress: 85, color: 'text-primary' },
                { name: 'React Dev', count: 8, progress: 55, color: 'text-accent-cyan' },
                { name: 'AI Models', count: 15, progress: 90, color: 'text-accent-amber' },
                { name: 'Cyber Sec', count: 6, progress: 75, color: 'text-success' }
              ].map((subj, idx) => (
                <div key={idx} className="p-3 bg-glass/25 border border-glass rounded-2xl flex flex-col justify-between items-center text-center">
                  <div className="relative w-12 h-12 flex items-center justify-center mb-2">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" className="stroke-glass fill-none" strokeWidth="6" />
                      <circle 
                        cx="50" cy="50" r="40" 
                        className="stroke-accent-cyan fill-none" 
                        strokeWidth="6"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 - (251.2 * subj.progress) / 100}
                      />
                    </svg>
                    <span className="absolute text-[9px] font-mono text-main">{subj.progress}%</span>
                  </div>
                  <h4 className="text-[10px] font-bold text-main truncate w-full">{subj.name}</h4>
                  <span className="text-[9px] font-mono text-muted">{subj.count} Lessons</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mindful Pause (Breathing Timer) Card */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Wind className="w-4 h-4 text-violet-400" />
                <span>Mindful Pause</span>
              </h3>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-sub leading-relaxed font-body">
                Study fatigue holding you back? Take a 4-7-8 breathing pause to reset your nervous system and restore focus.
              </p>
              <button 
                onClick={() => setShowBreathing(true)}
                className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-glass border border-glass text-xs font-mono uppercase text-main hover:bg-violet-600/20 hover:border-violet-500/30 transition-all"
              >
                <span>Begin Mindful Pause</span>
              </button>
            </div>
          </div>

        </div>

        {/* Middle Column Widgets */}
        <div className="space-y-6">
          
          {/* Upcoming Classes */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-accent-cyan" />
                <span>Webinar Sessions</span>
              </h3>
              <span className="animate-pulse-glow-danger bg-danger/20 text-danger border border-danger/30 text-[8px] font-mono uppercase px-1.5 py-0.5 rounded">
                Live
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 bg-glass/20 border border-glass rounded-2xl flex flex-col justify-between">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xs font-semibold text-main">Transformers & LLM Foundations</h4>
                    <p className="text-[9px] text-muted mt-0.5">Instructor: Dr. Evelyn Vance</p>
                  </div>
                  <div className="bg-glass border border-glass px-2 py-1 rounded text-center">
                    <span className="text-[11px] font-mono font-bold text-accent-amber tracking-wider">
                      {formatCountdown(timeLeft)}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => addNotification('Streaming webinar dashboard connection...', 'info')}
                  className="w-full py-1.5 bg-gradient-to-r from-primary to-accent-cyan text-white text-[10px] font-mono uppercase tracking-wider rounded-xl hover:opacity-90 transition-all flex items-center justify-center space-x-1"
                >
                  <Hourglass className="w-3.5 h-3.5 animate-spin" />
                  <span>Join Live Classroom</span>
                </button>
              </div>

              <div className="p-3 bg-glass/10 border border-glass/40 rounded-2xl opacity-60">
                <p className="text-[9px] font-mono text-primary-light">TOMORROW, 15:30</p>
                <h4 className="text-xs font-semibold text-main mt-1">React 19 Server Components</h4>
                <p className="text-[9px] text-sub mt-0.5">Instructor: Evelyn Vance</p>
              </div>
            </div>
          </div>

          {/* Quiz Performance (SVG Bar Chart) */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Activity className="w-4 h-4 text-accent-amber" />
                <span>Quiz Performance</span>
              </h3>
              <span className="text-[9px] font-mono text-muted">Last 4 exams</span>
            </div>

            {/* Premium Mini SVG Bar Chart */}
            <div className="flex flex-col items-center justify-between h-36">
              <svg className="w-full h-24 overflow-visible" viewBox="0 0 200 80">
                <line x1="10" y1="70" x2="190" y2="70" stroke="currentColor" className="text-glass" strokeWidth="1" />
                
                {/* Bar 1 */}
                <rect x="25" y={70 - 70 * 0.9} width="16" height={70 * 0.9} fill="url(#grad-bar-p)" rx="3" className="transition-all duration-1000" />
                <text x="33" y="78" textAnchor="middle" fill="currentColor" className="text-sub/50" fontSize="7" fontWeight="bold">Quiz 1</text>
                <text x="33" y={70 - 70 * 0.9 - 3} textAnchor="middle" fill="currentColor" className="text-main" fontSize="7" fontWeight="bold">90%</text>

                {/* Bar 2 */}
                <rect x="70" y={70 - 70 * 0.65} width="16" height={70 * 0.65} fill="url(#grad-bar-c)" rx="3" />
                <text x="78" y="78" textAnchor="middle" fill="currentColor" className="text-sub/50" fontSize="7" fontWeight="bold">Quiz 2</text>
                <text x="78" y={70 - 70 * 0.65 - 3} textAnchor="middle" fill="currentColor" className="text-main" fontSize="7" fontWeight="bold">65%</text>

                {/* Bar 3 */}
                <rect x="115" y={70 - 70 * 0.94} width="16" height={70 * 0.94} fill="url(#grad-bar-p)" rx="3" />
                <text x="123" y="78" textAnchor="middle" fill="currentColor" className="text-sub/50" fontSize="7" fontWeight="bold">Quiz 3</text>
                <text x="123" y={70 - 70 * 0.94 - 3} textAnchor="middle" fill="currentColor" className="text-main" fontSize="7" fontWeight="bold">94%</text>

                {/* Bar 4 */}
                <rect x="160" y={70 - 70 * 0.8} width="16" height={70 * 0.8} fill="url(#grad-bar-c)" rx="3" />
                <text x="168" y="78" textAnchor="middle" fill="currentColor" className="text-sub/50" fontSize="7" fontWeight="bold">Quiz 4</text>
                <text x="168" y={70 - 70 * 0.8 - 3} textAnchor="middle" fill="currentColor" className="text-main" fontSize="7" fontWeight="bold">80%</text>

                {/* Gradients */}
                <defs>
                  <linearGradient id="grad-bar-p" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#51634f" />
                    <stop offset="100%" stopColor="#283827" />
                  </linearGradient>
                  <linearGradient id="grad-bar-c" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff996e" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#974723" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="w-full flex items-center space-x-2 bg-glass/20 p-2 border border-glass rounded-xl text-[10px] text-muted">
                <AlertCircle className="w-3.5 h-3.5 text-accent-amber" />
                <span>AI tip: Review 'Calculus basics' to secure 100% on the neural quiz.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column Widgets */}
        <div className="space-y-6">
          
          {/* Streak Heatmap Calendar */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Zap className="w-4 h-4 text-accent-amber" />
                <span>Streak Calendar</span>
              </h3>
              <span className="text-[9px] font-mono text-muted">Live calendar</span>
            </div>

            <div className="bg-glass/25 border border-glass/40 p-4 rounded-2xl text-center flex flex-col justify-between">
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider block mb-3">Daily study activity heatmap</span>
              <div className="grid grid-cols-7 gap-2 justify-center max-w-[210px] mx-auto">
                {[...Array(28)].map((_, i) => {
                  const isActive = streakDays.includes(i + 1);
                  const level = isActive ? (i % 3) + 1 : 0;
                  
                  let bgClass = 'bg-glass border border-glass/40 hover:bg-glass/50';
                  if (level === 1) {
                    bgClass = 'bg-violet-300/60 border border-violet-400/20 shadow-sm scale-105';
                  } else if (level === 2) {
                    bgClass = 'bg-violet-400 border border-violet-500/20 shadow-sm scale-105';
                  } else if (level === 3) {
                    bgClass = 'bg-violet-600 border border-violet-700/20 shadow-md scale-105';
                  }

                  return (
                    <div 
                      key={i} 
                      className={`w-5 h-5 rounded-md transition-all cursor-pointer ${bgClass}`}
                      title={isActive ? `Day ${i + 1}: Study Active (Level ${level} moss growth)` : `Day ${i + 1}: Fallow`}
                    />
                  );
                })}
              </div>
              <div className="flex justify-between items-center mt-4 text-[9px] font-mono text-muted border-t border-glass pt-3">
                <span>INACTIVE</span>
                <span>ACTIVE STUDY DAY</span>
              </div>
            </div>
          </div>

          {/* Leaderboard (XP Ranks) */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Award className="w-4 h-4 text-accent-cyan" />
                <span>Leaderboard</span>
              </h3>
            </div>
            
            <div className="space-y-2.5">
              {LEADERBOARD.slice(0, 4).map((player) => {
                const isMe = player.name.includes('(You)');
                const isUp = player.rank % 2 === 1; // Simulated rank change
                
                return (
                  <div 
                    key={player.rank} 
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      isMe 
                        ? 'bg-primary/10 border-primary/20 shadow-md' 
                        : 'bg-glass/10 border-glass/40 hover:border-glass/60'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Rank badge */}
                      <span className={`w-5 h-5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center ${
                        player.rank === 1 ? 'bg-accent-amber text-slate-950 shadow' :
                        player.rank === 2 ? 'bg-slate-300 text-slate-950' :
                        player.rank === 3 ? 'bg-amber-700 text-slate-100' : 'text-muted'
                      }`}>
                        {player.rank}
                      </span>
                      <div className="relative">
                        <img 
                          src={player.avatar} 
                          alt={player.name} 
                          className="w-7 h-7 rounded-full object-cover border border-glass"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-success border border-surface" />
                      </div>
                      <div>
                        <p className={`text-xs font-semibold ${isMe ? 'text-primary-light' : 'text-main'} truncate w-24 sm:w-28`}>
                          {player.name}
                        </p>
                        <p className="text-[8px] font-mono text-muted uppercase tracking-wider">{player.badge}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 font-mono text-[10px]">
                      <span className="text-main font-semibold">{player.xp} XP</span>
                      {isUp ? (
                        <ArrowUp className="w-3 h-3 text-success" />
                      ) : (
                        <ArrowDown className="w-3 h-3 text-danger" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Analytics Radar Mastery Chart */}
          <div className="glass-card p-6 text-center">
            <div className="flex items-center justify-between mb-4 border-b border-glass pb-2 text-left">
              <h3 className="text-sm font-semibold text-main flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-primary-light" />
                <span>Subject Mastery Radar</span>
              </h3>
            </div>
            
            {/* Custom SVG Radar Chart */}
            <div className="flex justify-center items-center h-44">
              <svg className="w-44 h-44 overflow-visible" viewBox="0 0 200 200">
                {/* 100% outer grid border */}
                <polygon 
                  points={radarGrid100} 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-glass"
                  strokeWidth="1.5"
                />
                {/* 75% grid border */}
                <polygon 
                  points={radarGrid75} 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-glass/60"
                  strokeWidth="1"
                />
                {/* 50% grid border */}
                <polygon 
                  points={radarGrid50} 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-glass/60"
                  strokeWidth="1"
                />

                {/* Draw axes lines */}
                {skills.map((s, idx) => {
                  const end = getRadarCoords(100, s.angle);
                  return (
                    <line 
                      key={idx}
                      x1="100" 
                      y1="100" 
                      x2={end.split(',')[0]} 
                      y2={end.split(',')[1]} 
                      stroke="currentColor" 
                      className="text-glass/40"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Active Skill Area Polygon */}
                <polygon 
                  points={radarPolygonPoints} 
                  fill="rgba(151, 71, 35, 0.22)" 
                  stroke="rgba(151, 71, 35, 0.7)" 
                  strokeWidth="1.5"
                  className="animate-pulse"
                />

                {/* Labels */}
                {skills.map((s, idx) => {
                  const pos = getRadarCoords(124, s.angle);
                  const x = parseFloat(pos.split(',')[0]);
                  const y = parseFloat(pos.split(',')[1]);
                  return (
                    <text 
                      key={idx}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      fill="currentColor"
                      className="text-sub/80 font-mono animate-fade-in"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      {s.subject}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

        </div>

      </div>

      {showBreathing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative w-full max-w-sm">
            <BreathingWidget onClose={() => setShowBreathing(false)} />
          </div>
        </div>
      )}

    </div>
  );
};
export default StudentDashboard;
