import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, Mic, Sparkles, Star, Users, Clock, Play, Check, ChevronRight, 
  Brain, ShieldCheck, ArrowUp, Award
} from 'lucide-react';
import { COURSES, TEACHERS, TESTIMONIALS } from '../../data/mockData';
import confetti from 'canvas-confetti';

export const LandingPage: React.FC = () => {
  const { setActiveTab, setActiveCourseId, enrollInCourse, user, addNotification, addXp } = useApp();

  // Typewriter effect state
  const [typedText, setTypedText] = useState('');
  const fullText = 'Cultivate Wisdom, Mindfully.';
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 85);
    return () => clearInterval(interval);
  }, []);

  // Search section state
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('All');

  const subjects = ['All', 'Python', 'React', 'AI', 'Cyber Security', 'Data Science', 'Cloud'];
  const searchSuggestions = [
    'Deep Learning & Neural Networks',
    'React Server Components',
    'Python data wrangling with Pandas',
    'Ethical Hacking & pentesting tools',
    'AWS Solutions Architect VPC'
  ];

  // Voice Search simulation
  const handleVoiceSearch = () => {
    setIsListening(true);
    addNotification('Accessing microphone...', 'info');
    setTimeout(() => {
      setSearchQuery('Deep Learning');
      setIsListening(false);
      addNotification('Voice recognized: "Deep Learning"', 'success');
    }, 2200);
  };

  // Filter courses by subject chip
  const filteredCourses = COURSES.filter(c => {
    const matchesSubject = selectedSubject === 'All' || c.subject === selectedSubject;
    const matchesQuery = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         c.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesQuery;
  });

  // AI Assistant Demo Simulation
  const [aiDemoPrompt, setAiDemoPrompt] = useState('');
  const [aiDemoResponse, setAiDemoResponse] = useState('');
  const [aiDemoTyping, setAiDemoTyping] = useState(false);
  const demoIntervalRef = useRef<any | null>(null);

  const triggerAiDemo = (promptText: string, responseText: string) => {
    if (demoIntervalRef.current) clearInterval(demoIntervalRef.current);
    setAiDemoPrompt(promptText);
    setAiDemoResponse('');
    setAiDemoTyping(true);

    let index = 0;
    demoIntervalRef.current = setInterval(() => {
      setAiDemoResponse(responseText.substring(0, index));
      index++;
      if (index > responseText.length) {
        if (demoIntervalRef.current) clearInterval(demoIntervalRef.current);
        setAiDemoTyping(false);
      }
    }, 30);
  };

  // Testimonial carousel
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Pricing state
  const [isYearly, setIsYearly] = useState(false);

  // Email Signup
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      addNotification('Please enter a valid email address.', 'warning');
      return;
    }
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.85 }
    });
    setNewsletterSubscribed(true);
    addNotification('Subscribed to Earthbound Intelligence updates!', 'success');
    addXp(50);
  };

  const handleExploreCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setActiveTab('course-detail');
  };

  const handleStartLearning = () => {
    if (user.role === 'guest') {
      setActiveTab('auth-signup');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Scroll to top button
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative z-10 w-full min-h-screen text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors duration-300">
      
      {/* Glow Blur Elements */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[35rem] h-[35rem] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[20%] w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          
          {/* Left Text */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-glass border border-glass text-primary-light font-mono text-[11px] font-semibold animate-bounce tracking-wider shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
              <span>✦ Sanctuary for Focus & Wisdom</span>
            </div>
            
            <h1 className="text-display-2xl tracking-tight leading-none text-main min-h-[96px] sm:min-h-[120px]">
              <span className="typewriter-cursor border-r-3 border-primary pr-1">{typedText}</span>
            </h1>

            <p className="text-body-lg text-sub max-w-xl mx-auto lg:mx-0">
              Step into a digital forest of knowledge. Engage with AI guides tailored to your intellect, practice in sandboxes that feel like parchment, and grow your understanding with zero noise.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={handleStartLearning}
                className="btn-primary"
              >
                {user.role === 'guest' ? 'Start Learning' : 'Open Dashboard'}
              </button>
              <button 
                onClick={() => setActiveTab('course-catalog')}
                className="btn-ghost"
              >
                Explore Courses
              </button>
            </div>

            {/* Quick social proof stats bar */}
            <div className="pt-8 flex items-center justify-between border-t border-glass max-w-md mx-auto lg:mx-0 font-mono">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-main">250K+</p>
                <p className="text-[10px] text-muted uppercase tracking-wider mt-1">Students</p>
              </div>
              <div className="h-8 w-[1px] bg-glass" />
              <div>
                <p className="text-xl sm:text-2xl font-bold text-main">98.5%</p>
                <p className="text-[10px] text-muted uppercase tracking-wider mt-1">Success</p>
              </div>
              <div className="h-8 w-[1px] bg-glass" />
              <div>
                <p className="text-xl sm:text-2xl font-bold text-main">500+</p>
                <p className="text-[10px] text-muted uppercase tracking-wider mt-1">AI Modules</p>
              </div>
            </div>
          </div>

          {/* Right 3D Visual Mock with Orbiting Cards */}
          <div className="relative flex justify-center items-center h-[420px]">
            {/* Ambient Radial Mesh Background Blobs */}
            <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
              <div className="absolute w-72 h-72 rounded-full bg-primary/20 blur-[80px] animate-pulse-glow" />
              <div className="absolute w-60 h-60 rounded-full bg-accent-cyan/15 blur-[60px] translate-x-12 -translate-y-12 animate-float-medium" />
            </div>

            {/* Central 3D glass card dashboard mockup */}
            <div className="w-[340px] sm:w-[380px] h-[260px] glass-card p-6 relative z-10 flex flex-col justify-between shadow-2xl overflow-hidden select-none animate-float hover:scale-[1.03] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent-cyan/5 pointer-events-none" />
              
              {/* Header inside mockup */}
              <div className="flex items-center justify-between border-b border-glass pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-danger" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-amber" />
                  <div className="w-2.5 h-2.5 rounded-full bg-success" />
                </div>
                <div className="text-[9px] font-mono text-muted bg-glass px-2.5 py-0.5 rounded-full border border-glass">
                  earthbound.intelligence/sanctuary
                </div>
              </div>

              {/* Body inside mockup */}
              <div className="flex-1 py-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-2/3 bg-glass rounded" />
                  <div className="h-3 w-5/6 bg-glass rounded" />
                  <div className="h-3 w-1/2 bg-glass rounded animate-pulse" />
                </div>
                
                {/* Progress bar inside mockup */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[9px] font-mono text-muted">
                    <span>OVERALL COMPLETED</span>
                    <span className="text-primary-light">68%</span>
                  </div>
                  <div className="w-full h-1.5 bg-glass rounded-full overflow-hidden border border-glass">
                    <div className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full w-[68%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Orbiting Card 1: Quiz Score */}
            <div className="absolute top-4 left-4 bg-surface/95 border border-glass rounded-2xl p-3 shadow-xl backdrop-blur-md flex items-center space-x-2.5 select-none hover:scale-105 transition-all z-20 animate-float-fast">
              <div className="p-2 bg-primary/20 text-primary-light rounded-xl">
                <Award className="w-4 h-4" />
              </div>
              <div className="font-mono">
                <p className="text-[9px] text-muted uppercase">Quiz Score</p>
                <p className="text-xs font-bold text-main">94% (A+)</p>
              </div>
            </div>

            {/* Orbiting Card 2: AI Tutor */}
            <div className="absolute bottom-6 right-2 bg-surface/95 border border-glass rounded-2xl p-3 shadow-xl backdrop-blur-md flex items-center space-x-2.5 select-none hover:scale-105 transition-all z-20 animate-float-slow">
              <div className="p-2 bg-accent-cyan/20 text-accent-cyan rounded-xl">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="font-body">
                <p className="text-[9px] font-mono text-muted uppercase">AI Tutor</p>
                <p className="text-xs font-semibold text-main">Roadmap Ready!</p>
              </div>
            </div>

            {/* Orbiting Card 3: Streak */}
            <div className="absolute top-12 right-6 bg-surface/95 border border-glass rounded-2xl p-3 shadow-xl backdrop-blur-md flex items-center space-x-2.5 select-none hover:scale-105 transition-all z-20 animate-float-medium">
              <div className="p-2 bg-accent-amber/20 text-accent-amber rounded-xl">
                <span className="text-xs">🔥</span>
              </div>
              <div className="font-mono">
                <p className="text-[9px] text-muted uppercase">Streak</p>
                <p className="text-xs font-bold text-main">7 Days Live</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Sticky Search & Chips Section */}
      <section className="bg-slate-900/40 border-y border-glass backdrop-blur-md py-6 sticky top-[64px] z-30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Search Input block */}
            <div className="relative flex-1 max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="What skill do you want to master today? (e.g. Deep Learning)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full pl-11 pr-12 py-3 bg-slate-950/70 border border-glass rounded-2xl text-slate-200 text-sm focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all font-medium"
              />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-violet-400 transition-all ${isListening ? 'animate-pulse-slow text-violet-400' : ''}`}
                title="Voice Search"
              >
                <Mic className={`w-5 h-5 ${isListening ? 'text-violet-500 scale-110 drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]' : ''}`} />
              </button>

              {/* Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute left-0 right-0 mt-2 bg-slate-900 border border-glass rounded-2xl shadow-2xl p-2 z-40 max-h-60 overflow-y-auto backdrop-blur-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase px-3 py-1.5">Suggested Searches</p>
                  {searchSuggestions.map((s, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setSearchQuery(s)}
                      className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/40 rounded-lg transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Chips */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1.5 md:pb-0 scrollbar-none">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedSubject === sub
                      ? 'bg-violet-600 text-white border-violet-500 shadow-md shadow-violet-500/20'
                      : 'bg-slate-900/60 text-slate-400 border-glass hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Popular Subjects Marquee */}
      <section className="py-12 overflow-hidden bg-slate-950/40 border-b border-glass">
        <div className="max-w-7xl mx-auto px-4 mb-6">
          <h2 className="text-lg font-bold text-slate-400 uppercase tracking-widest">Trending Subjects</h2>
        </div>

        {/* Infinite sliding row */}
        <div className="relative w-full flex items-center">
          <div className="flex space-x-6 animate-marquee whitespace-nowrap py-4">
            {COURSES.concat(COURSES).map((c, idx) => (
              <div 
                key={idx}
                onClick={() => handleExploreCourse(c.id)}
                className="inline-flex items-center space-x-3 bg-glass border border-glass hover:border-violet-500/30 rounded-2xl px-5 py-3 shadow-sm hover:shadow-md cursor-pointer transition-all transform hover:-translate-y-1 select-none"
              >
                <div className="w-8 h-8 rounded-lg bg-violet-600/10 flex items-center justify-center text-violet-400 font-bold">
                  {c.subject.substring(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-200">{c.title.substring(0, 30)}...</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{c.enrolledStudents.toLocaleString()} Students • {c.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight mb-2">Featured Courses</h2>
            <p className="text-slate-400 text-sm">Curated selection of our highest-rated syllabuses designed for developers.</p>
          </div>
          <button 
            onClick={() => setActiveTab('course-catalog')}
            className="mt-4 md:mt-0 text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center space-x-1"
          >
            <span>View Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-500">No courses match your active criteria.</div>
          ) : (
            filteredCourses.map((c) => {
              const teacher = TEACHERS.find(t => t.id === c.teacherId) || TEACHERS[0];
              const isEnrolled = user.enrolledCourseIds.includes(c.id);
              
              return (
                <div 
                  key={c.id}
                  className="bg-glass border border-glass rounded-2xl overflow-hidden shadow-lg group hover:border-violet-500/30 hover:shadow-violet-500/5 hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
                >
                  {/* Thumbnail container */}
                  <div className="relative h-44 overflow-hidden cursor-pointer" onClick={() => handleExploreCourse(c.id)}>
                    <img 
                      src={c.thumbnail} 
                      alt={c.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
                    
                    {c.bestseller && (
                      <span className="absolute top-3 left-3 px-2 py-0.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-[9px] font-extrabold rounded-md shadow-lg">
                        BESTSELLER
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 px-2.5 py-0.5 bg-slate-900/90 text-slate-300 text-[10px] font-bold rounded-lg border border-glass">
                      {c.level}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Teacher and Subject */}
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center space-x-1.5">
                          <img 
                            src={teacher.avatar} 
                            alt={teacher.name} 
                            className="w-6 h-6 rounded-full object-cover border border-violet-500/20"
                          />
                          <span className="text-[10px] font-bold text-slate-400">{teacher.name}</span>
                        </div>
                        <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full uppercase">
                          {c.subject}
                        </span>
                      </div>

                      {/* Course Title */}
                      <h3 
                        onClick={() => handleExploreCourse(c.id)}
                        className="text-base font-bold text-slate-200 group-hover:text-violet-300 transition-colors cursor-pointer leading-snug mb-2"
                      >
                        {c.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                        {c.description}
                      </p>
                    </div>

                    {/* Stats and Action */}
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-glass/40 pt-4 mb-4">
                        <span className="flex items-center space-x-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="font-bold text-slate-300">{c.rating}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{c.duration}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{c.enrolledStudents.toLocaleString()}</span>
                        </span>
                      </div>

                      {/* Progress Bar if enrolled */}
                      {isEnrolled && user.role !== 'guest' ? (
                        <div className="mb-4">
                          <div className="flex justify-between text-[10px] text-slate-400 font-semibold mb-1">
                            <span>Syllabus Progress</span>
                            <span>{c.progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" style={{ width: `${c.progress}%` }} />
                          </div>
                        </div>
                      ) : null}

                      {/* Button */}
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleExploreCourse(c.id)}
                          className="flex-1 py-2 px-3 bg-slate-900 border border-glass hover:bg-slate-800/40 text-slate-300 text-xs font-bold rounded-xl transition-all text-center"
                        >
                          View Curriculum
                        </button>
                        {isEnrolled && user.role !== 'guest' ? (
                          <button 
                            onClick={() => {
                              setActiveCourseId(c.id);
                              setActiveTab('video-learning');
                            }}
                            className="py-2 px-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-1"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Resume</span>
                          </button>
                        ) : (
                          <button 
                            onClick={() => {
                              if (user.role === 'guest') {
                                setActiveTab('auth-signup');
                              } else {
                                enrollInCourse(c.id);
                              }
                            }}
                            className="py-2 px-3 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 hover:text-white border border-violet-500/25 text-xs font-bold rounded-xl transition-all"
                          >
                            Enroll Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-900/30 border-y border-glass py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3">AI learning in 3 Steps</h2>
            <p className="text-slate-400 text-sm">How LearnifyAI shapes your learning experience from student registry to professional certification.</p>
          </div>

          {/* SVG line and steps container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            
            {/* SVG Connecting Line (Visible on Desktop) */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 pointer-events-none">
              <svg className="w-full h-10 overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,10 Q150,-10 300,10 T600,10" stroke="rgba(139,92,246,0.2)" strokeWidth="3" className="svg-dash-anim" />
              </svg>
            </div>

            {/* Step 1 */}
            <div className="bg-glass border border-glass rounded-2xl p-6 relative hover:border-violet-500/20 hover:scale-[1.02] transition-all">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold flex items-center justify-center mb-4 shadow-lg shadow-violet-500/25">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">Create Account & Interests</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sign up as a Student or Teacher and pick your interests. The AI model immediately builds your learning map.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-glass border border-glass rounded-2xl p-6 relative hover:border-violet-500/20 hover:scale-[1.02] transition-all">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white font-bold flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/25">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">Learn with Live AI Tutor</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Watch classes, write notes that sync with video timestamps, compile code snippets in real-time, and get assistance.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-glass border border-glass rounded-2xl p-6 relative hover:border-violet-500/20 hover:scale-[1.02] transition-all">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-violet-600 text-white font-bold flex items-center justify-center mb-4 shadow-lg shadow-violet-500/25">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">Get AI Certified</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Complete assessments, earn XP, unlock trophy achievements, climb the leaderboard, and export verified PDF certificates.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Top Instructors Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-2">Industry-Expert Teachers</h2>
          <p className="text-slate-400 text-sm">Learn directly from engineers, analysts, and professors with years of active sector expertise.</p>
        </div>

        {/* Drag Scroll simulated with grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEACHERS.map((t) => (
            <div 
              key={t.id}
              className="bg-glass border border-glass rounded-2xl p-5 text-center shadow-lg relative group hover:border-violet-500/30 transition-all duration-300"
            >
              {/* Online indicator */}
              {t.isOnline && (
                <span className="absolute top-4 right-4 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}

              {/* Avatar */}
              <img 
                src={t.avatar} 
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-violet-500/30 mb-4 group-hover:scale-105 transition-all duration-300"
              />

              <h3 className="text-base font-bold text-slate-200 mb-1">{t.name}</h3>
              <p className="text-xs text-slate-500 mb-3 font-semibold">{t.role}</p>

              {/* Rating */}
              <div className="flex items-center justify-center space-x-1 mb-4 text-xs font-bold text-slate-300">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{t.rating}</span>
                <span className="text-slate-500">•</span>
                <span>{t.students.toLocaleString()} Students</span>
              </div>

              {/* Action */}
              <button 
                onClick={() => addNotification(`Following ${t.name}`, 'info')}
                className="w-full py-2 bg-slate-950/60 hover:bg-violet-600 hover:text-white border border-glass rounded-xl text-xs font-bold text-slate-400 transition-all"
              >
                Follow Profile
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Auto-carousel Testimonials Section */}
      <section className="bg-slate-900/30 border-y border-glass py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          
          <div className="mb-6 flex justify-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>

          <div className="relative min-h-[160px]">
            {TESTIMONIALS.map((t, idx) => (
              <div 
                key={t.id} 
                className={`transition-all duration-500 absolute inset-0 ${
                  idx === activeTestimonial ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <p className="text-lg md:text-xl text-slate-300 dark:text-slate-300 light:text-slate-700 italic leading-relaxed max-w-2xl mx-auto">
                  "{t.comment}"
                </p>
                
                <div className="mt-6 flex items-center justify-center space-x-2.5">
                  <img 
                    src={t.avatar} 
                    alt={t.name}
                    className="w-8 h-8 rounded-full object-cover border border-violet-500/20"
                  />
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-200 flex items-center space-x-1">
                      <span>{t.name}</span>
                      {t.verified && <span title="Verified Professional"><ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /></span>}
                    </p>
                    <p className="text-[10px] text-slate-500 font-semibold">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === activeTestimonial ? 'bg-violet-500 scale-110' : 'bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* AI Assistant Demo Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Info */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold rounded-full">
              <Brain className="w-3.5 h-3.5 animate-pulse" />
              <span>AI Chatbot Tutor Simulator</span>
            </div>
            
            <h2 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
              Test-Drive your Private AI Coding Tutor
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Stuck on backpropagation code or need a roadmap for React? Select a prompt below. Our AI assistant will guide you step-by-step, render equations, and explain the bugs in real time.
            </p>

            {/* Prompt Buttons */}
            <div className="space-y-3">
              <button 
                onClick={() => triggerAiDemo(
                  'Explain Backpropagation simply.',
                  'Backpropagation is how neural networks learn. It calculates the gradient of the loss function with respect to the weights by applying the Chain Rule of calculus from output back to input. This gradient is then used to update the weights to minimize error!'
                )}
                className="w-full text-left p-3.5 bg-slate-900/60 hover:bg-slate-800/40 border border-glass rounded-xl text-xs font-bold text-slate-300 transition-all flex items-center justify-between"
              >
                <span>"Explain Backpropagation simply."</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>

              <button 
                onClick={() => triggerAiDemo(
                  'Create a 3-step Python roadmap.',
                  'Step 1: Variables, Loops, Functions.\nStep 2: Learn Pandas & NumPy for data analysis.\nStep 3: Build predictive models with Scikit-Learn!'
                )}
                className="w-full text-left p-3.5 bg-slate-900/60 hover:bg-slate-800/40 border border-glass rounded-xl text-xs font-bold text-slate-300 transition-all flex items-center justify-between"
              >
                <span>"Create a 3-step Python roadmap."</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setActiveTab(user.role === 'guest' ? 'auth-login' : 'ai-assistant')}
                className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
              >
                Open Full AI Tutor Interface
              </button>
            </div>
          </div>

          {/* Interactive Chat Console */}
          <div className="bg-slate-900 border border-glass rounded-3xl p-5 shadow-2xl relative backdrop-blur-md">
            
            {/* Header */}
            <div className="flex items-center space-x-2 border-b border-glass pb-3.5 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-slate-500 font-bold ml-2">LEARNIFY-AI-CONSOLE</span>
            </div>

            {/* Chat History */}
            <div className="space-y-4 min-h-[180px] text-xs">
              
              {/* User question */}
              {aiDemoPrompt && (
                <div className="flex items-start space-x-2.5 justify-end">
                  <div className="bg-violet-600 text-white p-3 rounded-2xl max-w-[85%] shadow-md">
                    {aiDemoPrompt}
                  </div>
                </div>
              )}

              {/* AI response */}
              {aiDemoResponse && (
                <div className="flex items-start space-x-2.5">
                  <div className="p-2 bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-xl shadow-lg flex-shrink-0">
                    <Brain className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-slate-950/70 border border-glass p-3.5 rounded-2xl max-w-[85%] text-slate-300 leading-relaxed font-mono whitespace-pre-line">
                    {aiDemoResponse}
                    {aiDemoTyping && <span className="inline-block w-1.5 h-3 bg-violet-400 ml-1 animate-pulse" />}
                  </div>
                </div>
              )}

              {!aiDemoPrompt && (
                <div className="flex items-center justify-center min-h-[140px] text-center text-slate-500 flex-col">
                  <Brain className="w-8 h-8 text-slate-600 mb-2 animate-bounce" />
                  <p className="text-[11px] font-semibold">Select a prompt on the left to see the AI output.</p>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-slate-900/30 border-t border-glass py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3">Flexible Plans</h2>
            <p className="text-slate-400 text-sm">Choose the syllabus scope that fits your study targets. Cancel anytime.</p>
          </div>

          {/* Toggle */}
          <div className="inline-flex items-center space-x-3 bg-slate-950/80 border border-glass p-1.5 rounded-2xl mb-12">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${!isYearly ? 'bg-violet-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${isYearly ? 'bg-violet-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <span>Yearly</span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-bold">20% Off</span>
            </button>
          </div>

          {/* Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Free */}
            <div className="bg-glass border border-glass rounded-3xl p-6 text-center hover:border-slate-700 transition-all flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Free Tier</p>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold text-slate-200">$0</span>
                  <span className="text-slate-500 text-xs"> / {isYearly ? 'year' : 'month'}</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">Explore the basics of tech programming.</p>
                <div className="h-px bg-glass/60 mb-6" />
                <ul className="text-left space-y-3 text-xs text-slate-400">
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Access 3 entry courses</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Daily streak calendar trackers</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Standard community Q&A forums</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => setActiveTab('auth-signup')}
                className="mt-8 w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all"
              >
                Sign Up Free
              </button>
            </div>

            {/* Pro */}
            <div className="bg-slate-900 border-2 border-violet-500/50 rounded-3xl p-6 text-center shadow-xl shadow-violet-500/5 transform md:-translate-y-2 relative flex flex-col justify-between">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-[9px] font-extrabold rounded-full shadow-lg">
                MOST POPULAR
              </span>
              <div>
                <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3 mt-1">Pro Tutor</p>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold text-slate-100">{isYearly ? '$180' : '$19'}</span>
                  <span className="text-slate-500 text-xs"> / {isYearly ? 'year' : 'month'}</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">Complete advanced learning + AI assistance.</p>
                <div className="h-px bg-glass/60 mb-6" />
                <ul className="text-left space-y-3 text-xs text-slate-300">
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Access all 50+ courses</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Unrestricted AI assistant chats</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Interactive code execution blocks</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Exportable verified PDF certificates</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => setActiveTab('auth-signup')}
                className="mt-8 w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95"
              >
                Get Pro Started
              </button>
            </div>

            {/* Team */}
            <div className="bg-glass border border-glass rounded-3xl p-6 text-center hover:border-slate-700 transition-all flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Enterprise</p>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold text-slate-200">{isYearly ? '$480' : '$49'}</span>
                  <span className="text-slate-500 text-xs"> / {isYearly ? 'year' : 'month'}</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">For teams, classes, and groups of learners.</p>
                <div className="h-px bg-glass/60 mb-6" />
                <ul className="text-left space-y-3 text-xs text-slate-400">
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Everything in Pro for 10+ users</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Central manager analytics dashboard</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-violet-400" />
                    <span>Priority developer API keys</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => addNotification('Contacting enterprise team...', 'info')}
                className="mt-8 w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all"
              >
                Contact Sales
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* CTA Gradient Signup Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-violet-900 to-indigo-900 px-6 py-12 md:p-16 text-center shadow-2xl border border-violet-500/25">
          
          {/* Animated floating overlay dots */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/20 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight">
              Ready to Upgrade your Professional Skills?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-lg mx-auto">
              Join thousands of developers receiving our bi-weekly AI roadmaps, code hacks, and newly added subjects catalog alerts.
            </p>

            {/* Newsletter form */}
            {!newsletterSubscribed ? (
              <form onSubmit={handleNewsletterSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950/80 border border-violet-500/30 rounded-xl text-xs focus:outline-none focus:border-violet-500 text-slate-200 placeholder-slate-500"
                />
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-white text-slate-950 font-extrabold text-xs rounded-xl shadow-lg hover:bg-slate-100 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
                >
                  Join Syllabus Updates
                </button>
              </form>
            ) : (
              <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-2xl p-4 max-w-sm mx-auto flex items-center justify-center space-x-2">
                <Check className="w-5 h-5" />
                <span className="text-xs font-bold">Successfully joined! Check your inbox soon.</span>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 md:bottom-8 right-6 z-40 p-3 bg-slate-900/90 border border-glass hover:border-violet-500 text-violet-400 hover:text-white rounded-xl shadow-2xl backdrop-blur-md transition-all active:scale-90"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};
export default LandingPage;
