import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, BookOpen, Star, DollarSign, TrendingUp, Sparkles, Plus, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface StudentSubmission {
  id: string;
  studentName: string;
  courseTitle: string;
  assignmentName: string;
  submittedCode: string;
  submittedAt: string;
}

export const TeacherDashboard: React.FC = () => {
  const { user, coursesList, addNotification, addXp } = useApp();
  
  // Pending submissions queue
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([
    {
      id: 'sub1',
      studentName: 'Sarah Connor',
      courseTitle: 'Deep Learning & Neural Networks Masterclass',
      assignmentName: 'Chapter 2: Backpropagation Calculus Homework',
      submittedCode: 'def calculate_gradients(w, x, loss):\n    # Chain rule derivative calculation\n    dw = 2 * (w * x - 1) * x\n    return dw\n\n# Correct derivative check\nprint(calculate_gradients(0.8, 1.5, 0.04))',
      submittedAt: '2h ago'
    },
    {
      id: 'sub2',
      studentName: 'Alex Honnold',
      courseTitle: 'Python for Data Science & Predictive Analytics',
      assignmentName: 'Chapter 1: NumPy Vectorization Exercise',
      submittedCode: 'import numpy as np\n\ndef vectorize_multiply(a, b):\n    # Vectorized element-wise multiply\n    return np.multiply(a, b)',
      submittedAt: '5h ago'
    }
  ]);

  // Form states for new course outline creator
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseSubject, setNewCourseSubject] = useState('AI');
  const [newCourseLevel, setNewCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseDuration, setNewCourseDuration] = useState('12h 30m');
  const [chaptersInput, setChaptersInput] = useState('');
  const [feedbackInputs, setFeedbackInputs] = useState<Record<string, string>>({});
  const [gradingScores, setGradingScores] = useState<Record<string, string>>({});

  const handleGradeSubmission = (submissionId: string, studentName: string) => {
    const score = gradingScores[submissionId] || 'A';
    const feedback = feedbackInputs[submissionId] || 'Great work! Solid code structure.';
    
    // Remove from queue
    setSubmissions(prev => prev.filter(s => s.id !== submissionId));
    
    // Notify
    addNotification(`Graded ${studentName}'s assignment: Approved with score ${score}! Feedback: ${feedback}`, 'success');
    addXp(50); // Teacher earns XP for grading!

    // Confetti
    confetti({
      particleCount: 70,
      spread: 50,
      origin: { y: 0.8 }
    });
  };

  const handlePublishCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle.trim() || !newCourseDesc.trim()) return;

    // Parse chapters input
    const parsedChapters = chaptersInput.split(',').map(chap => chap.trim()).filter(Boolean);
    const mockCurriculum = parsedChapters.map((chapName) => ({
      chapter: chapName,
      duration: '3h 15m',
      lessons: [`Overview of ${chapName}`, `Core formulas for ${chapName}`, `Hands-on Project for ${chapName}`]
    }));

    if (mockCurriculum.length === 0) {
      mockCurriculum.push({
        chapter: 'Introduction & Core Syntax',
        duration: '2h 30m',
        lessons: ['Syllabus Overview', 'Setting up the environment', 'First code run']
      });
    }

    // Append to local course list inside simulated provider
    coursesList.push({
      id: `c_${Math.random().toString()}`,
      title: newCourseTitle,
      subject: newCourseSubject,
      teacherId: 't1', // Evelyn Vance
      rating: 5.0,
      duration: newCourseDuration,
      enrolledStudents: 0,
      level: newCourseLevel,
      bestseller: false,
      progress: 0,
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80',
      description: newCourseDesc,
      curriculum: mockCurriculum
    });

    addNotification(`Successfully published Course Outline for "${newCourseTitle}"!`, 'success');
    addXp(150); // Instructor gets major XP for uploading a course!

    // Reset Form
    setNewCourseTitle('');
    setNewCourseDesc('');
    setChaptersInput('');
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] px-4 py-6 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
      
      {/* LEFT COLUMN: Stats, Chart & Publish Form */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Dashboard Header Banner */}
        <div className="bg-glass border border-glass rounded-2xl p-6 relative overflow-hidden flex items-center justify-between shadow-lg">
          <div className="space-y-1 text-left">
            <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
              Welcome back, {user.name}! <Sparkles className="w-5 h-5 text-violet-400" />
            </h2>
            <p className="text-xs text-slate-400">Manage curriculum materials, grade student submissions, and view sales charts.</p>
          </div>
          <span className="hidden md:inline-block px-3 py-1 bg-violet-600/20 text-violet-400 border border-violet-500/30 rounded-full text-xs font-semibold uppercase tracking-wider">
            Faculty Access
          </span>
        </div>

        {/* Stats KPIs Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400">Total Students</p>
              <h4 className="text-lg font-bold text-white mt-0.5">124,500</h4>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400">Active Courses</p>
              <h4 className="text-lg font-bold text-white mt-0.5">{coursesList.filter(c => c.teacherId === 't1').length}</h4>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400">Instructor Rating</p>
              <h4 className="text-lg font-bold text-white mt-0.5">4.9 / 5.0</h4>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400">Monthly Revenue</p>
              <h4 className="text-lg font-bold text-white mt-0.5">$4,250</h4>
            </div>
          </div>
        </div>

        {/* Custom SVG Earnings Line Area Chart */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-glass pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-violet-400" />
              <h3 className="font-semibold text-white text-sm">Monthly Earnings (USD)</h3>
            </div>
            <span className="text-xs text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
              +15.4% YoY
            </span>
          </div>

          {/* SVG Canvas Chart */}
          <div className="w-full h-44 mt-2">
            <svg viewBox="0 0 500 150" className="w-full h-full">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              
              {/* Earnings Path with gradient fill */}
              <path 
                d="M 50 120 C 100 100, 150 50, 200 80 C 250 110, 350 40, 450 20 L 450 140 L 50 140 Z" 
                fill="url(#chartGradient)" 
              />
              <path 
                d="M 50 120 C 100 100, 150 50, 200 80 C 250 110, 350 40, 450 20" 
                fill="none" 
                stroke="#8b5cf6" 
                strokeWidth="3.5" 
                strokeLinecap="round"
              />

              {/* Data points */}
              <circle cx="50" cy="120" r="5" fill="#a78bfa" />
              <circle cx="200" cy="80" r="5" fill="#a78bfa" />
              <circle cx="450" cy="20" r="5" fill="#a78bfa" className="animate-pulse" />

              {/* Labels */}
              <text x="50" y="145" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle">Jan</text>
              <text x="150" y="145" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle">Feb</text>
              <text x="250" y="145" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle">Mar</text>
              <text x="350" y="145" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle">Apr</text>
              <text x="450" y="145" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle">May</text>

              {/* Tooltip labels */}
              <text x="450" y="10" fill="#a78bfa" fontSize="9" fontWeight="bold" textAnchor="middle">$4,250</text>
            </svg>
          </div>
        </div>

        {/* Publish Outline Creator */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl">
          <div className="border-b border-glass pb-3 mb-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Plus className="w-5 h-5 text-violet-400" /> Course Outline Publisher
            </h3>
            <p className="text-xs text-slate-400 mt-1">Upload curriculum structures directly into the school mastercatalog.</p>
          </div>

          <form onSubmit={handlePublishCourse} className="space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Course Title</label>
                <input
                  type="text"
                  placeholder="e.g. LLM Fine-Tuning Advanced Principles"
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-950/60 dark:bg-slate-950/40 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white placeholder-slate-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Duration (Hours)</label>
                <input
                  type="text"
                  placeholder="e.g. 15h 45m"
                  value={newCourseDuration}
                  onChange={(e) => setNewCourseDuration(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-950/60 dark:bg-slate-950/40 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white placeholder-slate-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Subject Category</label>
                <select
                  value={newCourseSubject}
                  onChange={(e) => setNewCourseSubject(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-950 dark:bg-slate-900 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white"
                >
                  <option value="AI">Artificial Intelligence</option>
                  <option value="Python">Python Data Science</option>
                  <option value="React">React Frameworks</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="Cloud">Cloud Solutions</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Level</label>
                <select
                  value={newCourseLevel}
                  onChange={(e) => setNewCourseLevel(e.target.value as any)}
                  className="w-full py-2 px-3 bg-slate-950 dark:bg-slate-900 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Description</label>
              <textarea
                rows={2}
                placeholder="Write a summary describing the key course learnings..."
                value={newCourseDesc}
                onChange={(e) => setNewCourseDesc(e.target.value)}
                className="w-full py-2 px-3 bg-slate-950/60 dark:bg-slate-950/40 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white placeholder-slate-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Chapters Outline (comma separated)</label>
              <input
                type="text"
                placeholder="e.g. Intro to Attention, Transformer Blocks, Custom Pretraining"
                value={chaptersInput}
                onChange={(e) => setChaptersInput(e.target.value)}
                className="w-full py-2 px-3 bg-slate-950/60 dark:bg-slate-950/40 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white placeholder-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-xl text-white text-xs font-bold transition-all shadow-md shadow-violet-900/20 active:scale-95 flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Publish Outline & Earn +150 XP
            </button>
          </form>
        </div>

      </div>

      {/* RIGHT COLUMN: Submission Grading Queue */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        
        {/* Grading list */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex-1 flex flex-col gap-4">
          <div className="border-b border-glass pb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Evaluation Hub</span>
              <span className="text-xs text-slate-400">{submissions.length} Pending</span>
            </div>
            <h3 className="font-bold text-white text-base">Grading Queue</h3>
            <p className="text-xs text-slate-400">Grade homework files and provide constructive developer feedback.</p>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[460px] pr-2">
            {submissions.map((sub) => (
              <div 
                key={sub.id} 
                className="p-4 border border-glass bg-slate-900/60 dark:bg-slate-900/30 rounded-xl flex flex-col gap-3 text-left relative overflow-hidden"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-xs text-slate-100">{sub.studentName}</h5>
                    <span className="text-[9px] text-slate-400 font-mono">{sub.submittedAt}</span>
                  </div>
                  <span className="text-[10px] text-violet-400 font-semibold truncate block mt-0.5">{sub.assignmentName}</span>
                </div>

                <div className="rounded border border-slate-700 bg-slate-950 overflow-hidden font-mono text-[10px] text-slate-400">
                  <div className="px-2 py-1 bg-slate-900 border-b border-slate-800 text-slate-500 text-[9px] uppercase">
                    Student Source Submission
                  </div>
                  <pre className="p-2 overflow-x-auto text-cyan-400 max-h-24">
                    <code>{sub.submittedCode}</code>
                  </pre>
                </div>

                {/* Grading form */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <select
                      value={gradingScores[sub.id] || 'A+'}
                      onChange={(e) => setGradingScores(prev => ({ ...prev, [sub.id]: e.target.value }))}
                      className="bg-slate-950 border border-glass text-slate-200 text-[11px] rounded px-2 py-1.5 focus:outline-none focus:border-violet-500 shrink-0"
                    >
                      <option value="A+">A+</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                    </select>
                    
                    <input
                      type="text"
                      placeholder="Feedback (e.g. Excellent matrix optimization)"
                      value={feedbackInputs[sub.id] || ''}
                      onChange={(e) => setFeedbackInputs(prev => ({ ...prev, [sub.id]: e.target.value }))}
                      className="flex-1 py-1.5 px-2 bg-slate-950 border border-glass rounded text-[11px] focus:outline-none focus:border-violet-500 text-slate-200 placeholder-slate-500"
                    />
                  </div>

                  <button
                    onClick={() => handleGradeSubmission(sub.id, sub.studentName)}
                    className="w-full py-1.5 bg-green-600/20 hover:bg-green-600/30 text-green-300 border border-green-500/40 rounded text-[11px] font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve Grade & Award +50 XP
                  </button>
                </div>
              </div>
            ))}

            {submissions.length === 0 && (
              <div className="py-12 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-2">
                <Check className="w-8 h-8 text-green-500 animate-bounce" />
                <span>All caught up! The grading queue is clean.</span>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
