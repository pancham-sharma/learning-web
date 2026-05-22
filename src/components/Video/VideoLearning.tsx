import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Play, Pause, Volume2, RotateCcw, Maximize2, 
  BookOpen, Download, Clock, Check, Bookmark
} from 'lucide-react';

interface Note {
  id: string;
  timestamp: number; // in seconds
  content: string;
}

interface TranscriptLine {
  time: number; // in seconds
  text: string;
}

const MOCK_TRANSCRIPT: TranscriptLine[] = [
  { time: 0, text: "Welcome back! Today we are diving into core operational structures." },
  { time: 10, text: "Let's first understand how feed-forward operations propagate information." },
  { time: 25, text: "We multiply our input vectors by weight arrays and add the bias." },
  { time: 42, text: "Then we pass this intermediate sum through a non-linear activation like ReLU." },
  { time: 60, text: "Without this non-linearity, the network would just be a giant linear model." },
  { time: 82, text: "Let's look at the backpropagation calculus which allows us to find gradients." },
  { time: 105, text: "By using the chain rule, we map error backwards layer-by-layer." },
  { time: 125, text: "In the next section, we will code a multi-layer perceptron from scratch in PyTorch." }
];

export const VideoLearning: React.FC = () => {
  const { activeCourseId, coursesList, addXp } = useApp();
  
  // Find current course
  const course = coursesList.find(c => c.id === activeCourseId) || coursesList[0];
  
  // Lesson selection
  const firstChapter = course?.curriculum?.[0];
  const firstLesson = firstChapter?.lessons?.[0] || 'Introduction';
  
  const [activeLesson, setActiveLesson] = useState<string>(firstLesson);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(80);
  const [activeTab, setActiveTab] = useState<'transcript' | 'notes' | 'qa'>('transcript');
  
  // Notes state
  const [notes, setNotes] = useState<Note[]>([
    { id: 'n1', timestamp: 12, content: 'Need to review forward propagation matrix calculations.' },
    { id: 'n2', timestamp: 65, content: 'ReLU activation function equation: f(x) = max(0, x).' }
  ]);
  const [noteInput, setNoteInput] = useState('');
  
  const videoDuration = 150; // mock length: 2m 30s
  const timerRef = useRef<any>(null);
  const transcriptContainerRef = useRef<HTMLDivElement>(null);

  // Playback timer simulation
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= videoDuration) {
            setIsPlaying(false);
            return videoDuration;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed]);

  // Autoscroll transcript to active text
  useEffect(() => {
    if (activeTab === 'transcript') {
      const activeLineIdx = MOCK_TRANSCRIPT.findIndex((line, idx) => {
        const nextLine = MOCK_TRANSCRIPT[idx + 1];
        return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
      });

      if (activeLineIdx !== -1 && transcriptContainerRef.current) {
        const lines = transcriptContainerRef.current.children;
        const activeLineElement = lines[activeLineIdx] as HTMLElement;
        if (activeLineElement) {
          transcriptContainerRef.current.scrollTo({
            top: activeLineElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    }
  }, [currentTime, activeTab]);

  const formatTime = (timeInSecs: number) => {
    const mins = Math.floor(timeInSecs / 60);
    const secs = Math.floor(timeInSecs % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    const newNote: Note = {
      id: Math.random().toString(),
      timestamp: currentTime,
      content: noteInput
    };
    setNotes(prev => [newNote, ...prev].sort((a, b) => a.timestamp - b.timestamp));
    setNoteInput('');
    addXp(20); // Award XP for note taking!
  };

  const handleJumpToTime = (seconds: number) => {
    setCurrentTime(seconds);
    setIsPlaying(true);
  };

  const activeTranscriptIndex = MOCK_TRANSCRIPT.findIndex((line, idx) => {
    const nextLine = MOCK_TRANSCRIPT[idx + 1];
    return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
  });

  return (
    <div className="w-full min-h-[calc(100vh-80px)] px-4 py-6 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
      
      {/* LEFT COLUMN: Custom Video Player & Tabs info */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Custom Video Player Canvas */}
        <div className="relative aspect-video rounded-2xl border border-glass bg-slate-950 overflow-hidden shadow-2xl group">
          {/* Mock Video Canvas backdrop */}
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 flex flex-col items-center justify-center p-8 text-center select-none">
            <div className="w-20 h-20 rounded-full bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-9 h-9 animate-pulse" />
            </div>
            
            <div className="mt-4">
              <span className="px-3 py-1 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full text-xs font-semibold uppercase tracking-wider">
                Video Lesson
              </span>
              <h3 className="font-bold text-white text-lg md:text-xl mt-2 line-clamp-1">{activeLesson}</h3>
              <p className="text-xs text-slate-400 mt-1">{course?.title} ({course?.level})</p>
            </div>
            
            {/* Visualizer graphic that dances when playing */}
            {isPlaying && (
              <div className="flex items-end gap-1 mt-6 h-8">
                {[1, 2, 3, 4, 5, 6, 8, 7, 5, 4, 3, 5, 6, 7, 9, 8, 5, 3, 1].map((h, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-gradient-to-t from-violet-600 to-cyan-400 rounded-full animate-pulse" 
                    style={{ 
                      height: `${h * 10}%`,
                      animationDuration: `${0.4 + (i % 3) * 0.2}s`,
                      animationDelay: `${i * 0.05}s`
                    }} 
                  />
                ))}
              </div>
            )}
          </div>

          {/* PLAY OVERLAY BUTTON */}
          {!isPlaying && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-all">
              <button 
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 rounded-full bg-violet-600 hover:bg-violet-500 active:scale-95 text-white flex items-center justify-center shadow-lg shadow-violet-900/40 transition-all"
              >
                <Play className="w-7 h-7 fill-current ml-1" />
              </button>
            </div>
          )}

          {/* CONTROLS BAR (Always displayed at bottom, hover transitions overlay) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col gap-3 transition-opacity">
            {/* Scrubber Timeline */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-slate-300">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={videoDuration}
                value={currentTime}
                onChange={handleSeek}
                className="flex-1 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500 hover:h-2 transition-all"
              />
              <span className="text-[10px] font-mono text-slate-300">{formatTime(videoDuration)}</span>
            </div>

            {/* Play controls */}
            <div className="flex justify-between items-center text-slate-200">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>
                
                <button
                  onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                  className="p-1.5 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                  title="Rewind 10s"
                >
                  <RotateCcw className="w-4.5 h-4.5" />
                </button>
                
                <div className="flex items-center gap-1.5 group/volume">
                  <Volume2 className="w-4.5 h-4.5 text-slate-300" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-0 group-hover/volume:w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Speed selector */}
                <div className="flex items-center bg-slate-900/80 border border-slate-700/60 rounded-lg overflow-hidden text-xs">
                  {[1, 1.25, 1.5, 2].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setPlaybackSpeed(speed)}
                      className={`px-2.5 py-1 font-mono transition-colors ${
                        playbackSpeed === speed 
                          ? 'bg-violet-600 text-white font-bold' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => handleJumpToTime(currentTime)}
                  className="p-1.5 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                  title="Bookmark frame"
                >
                  <Bookmark className="w-4.5 h-4.5" />
                </button>

                <button 
                  className="p-1.5 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                  title="Full Screen"
                >
                  <Maximize2 className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Learning Tabs Navigation */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex flex-col gap-5">
          <div className="border-b border-glass pb-1 flex gap-6 text-sm">
            <button
              onClick={() => setActiveTab('transcript')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'transcript' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Interactive Transcript
              {activeTab === 'transcript' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />}
            </button>
            
            <button
              onClick={() => setActiveTab('notes')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'notes' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              My Notebook ({notes.length})
              {activeTab === 'notes' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />}
            </button>

            <button
              onClick={() => setActiveTab('qa')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'qa' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Classroom Q&A Forum
              {activeTab === 'qa' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />}
            </button>
          </div>

          {/* TAB CONTENTS */}
          {activeTab === 'transcript' && (
            <div 
              ref={transcriptContainerRef}
              className="space-y-4 max-h-[220px] overflow-y-auto pr-2"
            >
              {MOCK_TRANSCRIPT.map((line, idx) => (
                <div 
                  key={idx}
                  onClick={() => handleJumpToTime(line.time)}
                  className={`p-2.5 rounded-xl text-xs md:text-sm transition-all cursor-pointer flex gap-4 text-left ${
                    idx === activeTranscriptIndex
                      ? 'bg-violet-600/10 border border-violet-500/30 text-white font-medium shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border border-transparent'
                  }`}
                >
                  <span className="font-mono text-[10px] text-violet-400 shrink-0 select-none mt-0.5">
                    {formatTime(line.time)}
                  </span>
                  <span>{line.text}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="flex flex-col gap-4">
              {/* Note input form */}
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder={`Write a note at current frame (${formatTime(currentTime)})...`}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                  className="flex-1 py-2 px-3 bg-slate-950/60 dark:bg-slate-950/40 border border-glass rounded-xl text-xs focus:outline-none focus:border-violet-500 text-white placeholder-slate-500"
                />
                <button
                  onClick={handleAddNote}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-violet-900/20 active:scale-95"
                >
                  Save Note
                </button>
              </div>

              {/* Saved Notes List */}
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-2">
                {notes.map((note) => (
                  <div key={note.id} className="p-3 bg-slate-900/40 border border-glass rounded-xl flex gap-3 text-left">
                    <button
                      onClick={() => handleJumpToTime(note.timestamp)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-violet-400 hover:text-violet-300 font-mono text-[10px] font-bold rounded flex items-center gap-1 shrink-0 h-fit"
                      title="Jump to note location"
                    >
                      <Clock className="w-3 h-3" /> {formatTime(note.timestamp)}
                    </button>
                    <p className="text-xs text-slate-300 leading-relaxed">{note.content}</p>
                  </div>
                ))}
                
                {notes.length === 0 && (
                  <div className="py-6 text-center text-xs text-slate-500">
                    No notes saved yet. Capture code equations or key moments directly!
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'qa' && (
            <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
              <div className="p-3 border border-glass bg-slate-900/40 rounded-xl space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-xs text-white">Alex Honnold</span>
                  <span className="text-[10px] text-slate-400">1h ago</span>
                </div>
                <p className="text-xs text-slate-300">
                  How does the ReLU derivative affect deep layers in backprop compared to Sigmoid?
                </p>
                <div className="pl-3 border-l border-slate-700 bg-slate-950/20 p-2.5 rounded text-xs text-slate-400 space-y-1 mt-2">
                  <div className="flex justify-between items-center text-[10px] font-semibold text-violet-400">
                    <span>Evelyn Vance (Instructor)</span>
                    <span>45m ago</span>
                  </div>
                  <span>
                    Because ReLU derivative is 1 for all positive inputs, gradients don't diminish as they pass back, completely avoiding vanishing gradients!
                  </span>
                </div>
              </div>
              
              <div className="p-3 border border-glass bg-slate-900/40 rounded-xl space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-xs text-white">Arjun Mehta</span>
                  <span className="text-[10px] text-slate-400">3h ago</span>
                </div>
                <p className="text-xs text-slate-300">
                  Can we download the chapter code templates from Github directly?
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* RIGHT COLUMN: Chapters / Course Outline Sidebar */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        
        {/* Chapters list */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex-1 flex flex-col gap-4">
          <div>
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Course Syllabus</span>
            <h3 className="font-bold text-white text-base mt-1">Course Curriculum</h3>
            <p className="text-xs text-slate-400">{course?.title}</p>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[480px] pr-2">
            {course?.curriculum?.map((chapter, chapIdx) => (
              <div key={chapIdx} className="space-y-2">
                <div className="px-2 py-1.5 bg-slate-900/70 border-l-2 border-violet-500 text-xs font-semibold text-slate-200 flex justify-between items-center">
                  <span>Chapter {chapIdx + 1}: {chapter.chapter}</span>
                  <span className="text-[10px] text-slate-400">{chapter.duration}</span>
                </div>
                
                <div className="space-y-1">
                  {chapter.lessons.map((lesson, lesIdx) => {
                    const isSelected = activeLesson === lesson;
                    return (
                      <button
                        key={lesIdx}
                        onClick={() => {
                          setActiveLesson(lesson);
                          setCurrentTime(0);
                          setIsPlaying(true);
                        }}
                        className={`w-full p-2.5 rounded-xl text-xs text-left transition-all border flex items-center justify-between ${
                          isSelected 
                            ? 'bg-gradient-to-r from-violet-900/40 to-indigo-900/40 border-violet-500/50 text-white font-medium shadow-md'
                            : 'bg-slate-950/20 border-glass text-slate-400 hover:bg-slate-800/30 hover:border-slate-700/55'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Play className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-violet-400 animate-pulse' : 'text-slate-500'}`} />
                          <span className="truncate">{lesson}</span>
                        </div>
                        {lesIdx === 0 && chapIdx === 0 ? (
                          <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        ) : (
                          <span className="text-[10px] text-slate-500">10m</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Downloads Block */}
          <div className="p-4 rounded-xl border border-glass bg-slate-900/60 dark:bg-slate-900/30 flex flex-col gap-3 mt-auto">
            <h5 className="text-xs font-bold text-slate-200">Lecture Materials</h5>
            <div className="space-y-2">
              <a
                href="#download"
                onClick={(e) => { e.preventDefault(); alert("Mock download started!"); }}
                className="p-2 bg-slate-950/40 hover:bg-slate-950/80 rounded-lg text-[11px] text-slate-300 border border-glass flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-violet-400" /> Syllabus_Overview.pdf
                </span>
                <span className="text-[10px] text-slate-500">1.8 MB</span>
              </a>
              <a
                href="#download"
                onClick={(e) => { e.preventDefault(); alert("Mock download started!"); }}
                className="p-2 bg-slate-950/40 hover:bg-slate-950/80 rounded-lg text-[11px] text-slate-300 border border-glass flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-violet-400" /> Code_Lessons_Pack.zip
                </span>
                <span className="text-[10px] text-slate-500">4.5 MB</span>
              </a>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
