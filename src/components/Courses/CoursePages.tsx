import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, Star, Play, ChevronDown, ChevronUp, Check, ArrowLeft, 
  Grid, List, Bookmark, FileText
} from 'lucide-react';
import { COURSES, TEACHERS } from '../../data/mockData';
import { BreathingWidget } from '../Shared/BreathingWidget';

export const CoursePages: React.FC = () => {
  const { 
    activeTab, setActiveTab, activeCourseId, setActiveCourseId, user, enrollInCourse, addNotification, addXp 
  } = useApp();

  const [showBreathing, setShowBreathing] = useState(false);

  // Catalog state
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [isGridView, setIsGridView] = useState(true);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['c1']);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
    addNotification(
      bookmarkedIds.includes(id) ? 'Bookmark removed' : 'Course bookmarked successfully',
      'info'
    );
  };

  // Filter Catalog Courses
  const catalogCourses = COURSES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'All' || c.level === levelFilter;
    const matchesRating = c.rating >= minRating;
    return matchesSearch && matchesLevel && matchesRating;
  });

  // Course Detail state
  const selectedCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[0];
  const teacher = TEACHERS.find(t => t.id === selectedCourse.teacherId) || TEACHERS[0];
  const isEnrolled = user.enrolledCourseIds.includes(selectedCourse.id);

  // Accordion state
  const [expandedChapters, setExpandedChapters] = useState<number[]>([0]); // first expanded
  const toggleChapter = (idx: number) => {
    setExpandedChapters(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  // Tabs state: 'curriculum' | 'materials' | 'reviews' | 'discussion'
  const [detailTab, setDetailTab] = useState<'curriculum' | 'materials' | 'reviews' | 'discussion'>('curriculum');

  // Discussion state
  const [discussionList, setDiscussionList] = useState([
    { name: 'Arjun Mehta', text: 'Does chapter 2 cover backpropagation formulas in detail?', date: '1d ago' },
    { name: 'Dr. Evelyn Vance', text: 'Yes Arjun, it derives the math using standard multi-variable chain rules.', date: '10h ago' }
  ]);
  const [discussionInput, setDiscussionInput] = useState('');

  const handlePostDiscussion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!discussionInput) return;
    setDiscussionList(prev => [
      ...prev,
      { name: user.name || 'Anonymous', text: discussionInput, date: 'Just now' }
    ]);
    setDiscussionInput('');
    addNotification('Comment posted to Q&A discussion board.', 'success');
    addXp(10);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      
      {/* ---------------- 1. COURSE CATALOG VIEW ---------------- */}
      {activeTab === 'course-catalog' && (
        <div>
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">Explore Courses</h1>
              <p className="text-slate-400 text-xs">Access modern syllabus guides vetted by leading tech corporations.</p>
            </div>
            
            {/* View layout Toggle */}
            <div className="flex items-center space-x-2 bg-slate-950/80 border border-glass p-1 rounded-xl">
              <button 
                onClick={() => setIsGridView(true)}
                className={`p-1.5 rounded-lg transition-all ${isGridView ? 'bg-violet-600 text-white' : 'text-slate-500 hover:text-slate-350'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsGridView(false)}
                className={`p-1.5 rounded-lg transition-all ${!isGridView ? 'bg-violet-600 text-white' : 'text-slate-500 hover:text-slate-350'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Catalog Layout: Filters Left, Grid Right */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Filters Sidebar */}
            <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl space-y-6 h-fit">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Search Syllabus</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Search className="w-4 h-4" /></span>
                  <input 
                    type="text" 
                    placeholder="Search Python, React..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              {/* Difficulty filter */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Difficulty Level</label>
                <div className="space-y-2">
                  {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <label key={lvl} className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                      <input 
                        type="radio" 
                        name="level"
                        checked={levelFilter === lvl}
                        onChange={() => setLevelFilter(lvl as any)}
                        className="text-violet-600 border-glass bg-slate-950" 
                      />
                      <span>{lvl}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Minimum Rating</label>
                <div className="flex items-center space-x-1">
                  {[0, 4, 4.5, 4.8].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                        minRating === rating 
                          ? 'bg-violet-600 text-white border-violet-500' 
                          : 'bg-slate-900/60 text-slate-400 border-glass hover:text-slate-200'
                      }`}
                    >
                      {rating === 0 ? 'All' : `${rating}★+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Course Grid/List */}
            <div className="lg:col-span-3">
              {catalogCourses.length === 0 ? (
                <div className="text-center py-16 text-slate-500 bg-glass border border-glass rounded-3xl">No courses found matching selected filters.</div>
              ) : isGridView ? (
                
                // Grid View
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {catalogCourses.map((c) => {
                    const isEnrolled = user.enrolledCourseIds.includes(c.id);
                    const bookmarked = bookmarkedIds.includes(c.id);
                    
                    return (
                      <div 
                        key={c.id} 
                        className="bg-glass border border-glass rounded-2xl overflow-hidden shadow-lg group hover:border-violet-500/30 hover:-translate-y-1 transition-all flex flex-col justify-between"
                      >
                        <div className="relative h-40 cursor-pointer" onClick={() => { setActiveCourseId(c.id); setActiveTab('course-detail'); }}>
                          <img src={c.thumbnail} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleBookmark(c.id); }}
                            className="absolute top-3 right-3 p-1.5 bg-slate-900/80 hover:bg-slate-950 text-slate-300 hover:text-violet-400 rounded-lg border border-glass transition-all"
                          >
                            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-violet-500 text-violet-400' : ''}`} />
                          </button>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full uppercase">{c.subject}</span>
                            <h3 
                              onClick={() => { setActiveCourseId(c.id); setActiveTab('course-detail'); }}
                              className="text-sm font-bold text-slate-200 mt-2 hover:text-violet-300 cursor-pointer transition-colors leading-snug"
                            >
                              {c.title}
                            </h3>
                          </div>
                          <div className="mt-4 pt-3 border-t border-glass flex items-center justify-between text-[10px] text-slate-400">
                            <span className="flex items-center space-x-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /><span>{c.rating}</span></span>
                            <span>{c.duration}</span>
                            {isEnrolled ? (
                              <span className="text-emerald-400 font-bold flex items-center space-x-0.5"><Check className="w-3.5 h-3.5" /><span>Enrolled</span></span>
                            ) : (
                              <button 
                                onClick={() => enrollInCourse(c.id)}
                                className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-lg transition-all"
                              >
                                Enroll
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              ) : (

                // List View
                <div className="space-y-4">
                  {catalogCourses.map((c) => {
                    const isEnrolled = user.enrolledCourseIds.includes(c.id);
                    
                    return (
                      <div 
                        key={c.id}
                        className="bg-glass border border-glass rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row gap-4 items-center group hover:border-violet-500/30 transition-all cursor-pointer"
                        onClick={() => { setActiveCourseId(c.id); setActiveTab('course-detail'); }}
                      >
                        <img src={c.thumbnail} alt={c.title} className="w-full sm:w-32 h-24 rounded-xl object-cover border border-glass" />
                        <div className="flex-1 w-full text-left">
                          <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full uppercase">{c.subject}</span>
                          <h3 className="text-sm font-bold text-slate-200 mt-2">{c.title}</h3>
                          <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed mt-1">{c.description}</p>
                          
                          <div className="flex items-center space-x-6 mt-4 text-[10px] text-slate-400">
                            <span className="flex items-center space-x-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /><span>{c.rating}</span></span>
                            <span>{c.duration}</span>
                            <span>{c.enrolledStudents.toLocaleString()} Enrolled</span>
                            {isEnrolled && <span className="text-emerald-400 font-bold flex items-center space-x-0.5"><Check className="w-3 h-3" /><span>Enrolled</span></span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              )}
            </div>

          </div>
        </div>
      )}

      {/* ---------------- 2. SUBJECT DETAIL PAGE ---------------- */}
      {activeTab === 'course-detail' && (
        <div>
          {/* Back to Catalog */}
          <button 
            onClick={() => setActiveTab('course-catalog')}
            className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-slate-200 mb-6 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explore Catalog</span>
          </button>

          {/* Main Layout: Centered 8-column reading layout, Sticky Enroll Box on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 8 Columns (Focus reading column) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Course Detail Hero Banner */}
              <div className="relative rounded-3xl overflow-hidden border border-glass h-60 flex items-end p-6 shadow-2xl">
                <img src={selectedCourse.thumbnail} alt="parallax banner" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                
                <div className="relative z-10 space-y-2 text-left">
                  <span className="text-[10px] font-bold text-violet-300 bg-violet-600/25 border border-violet-500/30 px-2.5 py-0.5 rounded-full uppercase">
                    {selectedCourse.subject} Field
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight leading-tight">
                    {selectedCourse.title}
                  </h2>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
                    {selectedCourse.description}
                  </p>
                </div>
              </div>

              {/* Tab options curriculum, materials, reviews, discussion */}
              <div className="border-b border-glass flex space-x-6">
                {(['curriculum', 'materials', 'reviews', 'discussion'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`pb-3 font-bold text-xs capitalize border-b-2 transition-all ${
                      detailTab === tab ? 'text-violet-400 border-violet-500' : 'text-slate-400 border-transparent hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Contents: Curriculum Accordion */}
              {detailTab === 'curriculum' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Curriculum Outline</h3>
                  {selectedCourse.curriculum.map((chap, idx) => {
                    const expanded = expandedChapters.includes(idx);
                    return (
                      <div key={idx} className="bg-glass border border-glass rounded-2xl overflow-hidden transition-all shadow-md">
                        
                        {/* Header */}
                        <div 
                          onClick={() => toggleChapter(idx)}
                          className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-900/40 select-none"
                        >
                          <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Chapter {idx + 1}</p>
                            <h4 className="text-sm font-bold text-slate-200 mt-0.5">{chap.chapter}</h4>
                          </div>
                          <div className="flex items-center space-x-3 text-xs text-slate-400 font-medium">
                            <span>{chap.duration}</span>
                            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>

                        {/* Expandable Lessons */}
                        {expanded && (
                          <div className="border-t border-glass/40 bg-slate-950/20 p-4 space-y-3">
                            {chap.lessons.map((les, lIdx) => (
                              <div key={lIdx} className="flex items-center justify-between text-xs text-slate-300">
                                <div className="flex items-center space-x-2.5">
                                  <div className="p-1 bg-violet-500/10 text-violet-400 rounded">
                                    <Play className="w-3 h-3 fill-current" />
                                  </div>
                                  <span>{les}</span>
                                </div>
                                <span className="text-[10px] text-slate-500">12:45</span>
                              </div>
                            ))}
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab Contents: Materials */}
              {detailTab === 'materials' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Downloadable Materials</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-950/60 border border-glass rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-6 h-6 text-violet-400" />
                        <div>
                          <p className="text-xs font-bold text-slate-200">Syllabus PDF</p>
                          <p className="text-[9px] text-slate-500">Master layout outline (1.2MB)</p>
                        </div>
                      </div>
                      <button onClick={() => addNotification('Downloading Syllabus PDF...', 'info')} className="px-3 py-1 bg-slate-800 text-[10px] font-bold rounded-lg hover:bg-slate-700 transition-all border border-glass">Get</button>
                    </div>

                    <div className="p-4 bg-slate-950/60 border border-glass rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-6 h-6 text-cyan-400" />
                        <div>
                          <p className="text-xs font-bold text-slate-200">Cheat Sheet Guide</p>
                          <p className="text-[9px] text-slate-500">Syntax references (420KB)</p>
                        </div>
                      </div>
                      <button onClick={() => addNotification('Downloading Cheat Sheet Guide...', 'info')} className="px-3 py-1 bg-slate-800 text-[10px] font-bold rounded-lg hover:bg-slate-700 transition-all border border-glass">Get</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Contents: Reviews */}
              {detailTab === 'reviews' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Student Reviews</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-950/50 border border-glass rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80" alt="std" className="w-7 h-7 rounded-full object-cover" />
                          <span className="text-xs font-bold text-slate-300">Marcus Vance</span>
                        </div>
                        <div className="flex items-center text-amber-400 text-xs">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        This is the most comprehensive masterclass. The AI roadmap helper answers all my doubts instantly in context. Incredible value!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Contents: Discussion Forums */}
              {detailTab === 'discussion' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Q&A Discussion Board</h3>
                  
                  {/* Discussion History */}
                  <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
                    {discussionList.map((disc, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-950/60 border border-glass rounded-2xl space-y-1">
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                          <span className="text-slate-350">{disc.name}</span>
                          <span>{disc.date}</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{disc.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Ask Question Form */}
                  <form onSubmit={handlePostDiscussion} className="flex gap-2 border-t border-glass pt-4">
                    <input 
                      type="text" 
                      placeholder="Ask the teacher or peers a question..."
                      value={discussionInput}
                      onChange={(e) => setDiscussionInput(e.target.value)}
                      className="flex-1 px-4 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                    />
                    <button 
                      type="submit" 
                      className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                    >
                      Post
                    </button>
                  </form>
                </div>
              )}

            </div>            {/* Right 4 Columns: Sticky Enroll Box */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Focus Sanctuary Breathing Action */}
              <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="text-violet-400">🍃</span>
                  <span>Focus Sanctuary</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-body">
                  Taking a short break helps synthesize knowledge. Practice the 4-7-8 breathing sequence to restore focus.
                </p>
                <button
                  onClick={() => setShowBreathing(true)}
                  className="w-full py-2.5 bg-violet-600/20 hover:bg-violet-600/35 text-violet-300 hover:text-white border border-violet-500/20 rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all flex items-center justify-center"
                >
                  <span>Begin Mindful Pause</span>
                </button>
              </div>

              <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl space-y-6">
                
                {/* Course Video Preview Mock */}
                <div className="relative rounded-2xl overflow-hidden h-40 border border-glass flex items-center justify-center group bg-slate-950">
                  <img src={selectedCourse.thumbnail} alt="video thumb" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-all duration-300" />
                  <div className="absolute inset-0 bg-slate-950/30" />
                  <button 
                    onClick={() => {
                      if (isEnrolled && user.role !== 'guest') {
                        setActiveTab('video-learning');
                      } else {
                        addNotification('Please enroll in the course to preview lessons.', 'warning');
                      }
                    }} 
                    className="relative p-4 bg-white/95 text-slate-950 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
                  >
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </button>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-900/80 text-[9px] font-bold text-slate-400 rounded border border-glass">
                    Preview Chapter 1
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-glass/40">
                    <span className="text-slate-500 font-medium">Author</span>
                    <span className="font-bold text-slate-200">{teacher.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-glass/40">
                    <span className="text-slate-500 font-medium">Lectures</span>
                    <span className="font-bold text-slate-200">18 Lessons</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-glass/40">
                    <span className="text-slate-500 font-medium">Duration</span>
                    <span className="font-bold text-slate-200">{selectedCourse.duration}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-500 font-medium">Rating</span>
                    <span className="font-bold text-slate-200 flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{selectedCourse.rating} ({selectedCourse.enrolledStudents.toLocaleString()})</span>
                    </span>
                  </div>
                </div>

                {/* Main CTA */}
                {isEnrolled && user.role !== 'guest' ? (
                  <div className="space-y-2">
                    <button 
                      onClick={() => setActiveTab('video-learning')}
                      className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-1"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Resume Video Lectures</span>
                    </button>
                    <p className="text-[10px] text-slate-500 text-center">Enrolled successfully on May 19, 2026</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      if (user.role === 'guest') {
                        setActiveTab('auth-signup');
                      } else {
                        enrollInCourse(selectedCourse.id);
                      }
                    }}
                    className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                  >
                    Enroll & Start Learning
                  </button>
                )}

              </div>

              {/* Teacher summary details */}
              <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl text-center">
                <img src={teacher.avatar} alt={teacher.name} className="w-14 h-14 rounded-full mx-auto object-cover border border-violet-500/20 mb-3" />
                <h4 className="text-xs font-bold text-slate-200">{teacher.name}</h4>
                <p className="text-[10px] text-slate-500 mb-4">{teacher.role}</p>
                
                <div className="grid grid-cols-2 gap-2 text-left bg-slate-950/60 p-2.5 rounded-xl border border-glass">
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">Students</p>
                    <p className="text-xs font-bold text-slate-350">{teacher.students.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">Rating</p>
                    <p className="text-xs font-bold text-slate-350">{teacher.rating}★</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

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
export default CoursePages;
