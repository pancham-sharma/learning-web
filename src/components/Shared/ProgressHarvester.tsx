import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sprout, ArrowRight, Star } from 'lucide-react';

interface PlantProps {
  progress: number;
  id: string;
  isSelected: boolean;
  onClick: () => void;
  title: string;
}

// Plant Vector Art based on course completion
const GardenPlant: React.FC<PlantProps> = ({ progress, isSelected, onClick, title }) => {
  // Height and branching factor grows with progress
  const getSproutPath = () => {
    if (progress <= 10) {
      // Seedling / Small Sprout
      return (
        <g>
          {/* Soil Mound */}
          <path d="M10,95 Q50,85 90,95" fill="none" stroke="rgba(119, 47, 12, 0.4)" strokeWidth="4" strokeLinecap="round" />
          {/* Sprout Stem */}
          <path d="M50,90 Q50,75 58,68" fill="none" stroke="#adc0a8" strokeWidth="3" strokeLinecap="round" className="transition-all duration-1000" />
          {/* Tiny Leaf */}
          <path d="M58,68 Q65,60 55,62 Q48,68 58,68" fill="#51634f" className="transition-all duration-1000" />
        </g>
      );
    } else if (progress <= 35) {
      // Small Young Plant
      return (
        <g>
          <path d="M10,95 Q50,85 90,95" fill="none" stroke="rgba(119, 47, 12, 0.4)" strokeWidth="4" strokeLinecap="round" />
          {/* Stem */}
          <path d="M50,90 Q48,70 55,50" fill="none" stroke="#adc0a8" strokeWidth="3" strokeLinecap="round" />
          {/* Leaf 1 */}
          <path d="M51,75 Q62,70 58,80 Q51,78 51,75" fill="#51634f" />
          {/* Leaf 2 (top) */}
          <path d="M55,50 Q42,42 45,55 Q51,52 55,50" fill="#3e4f3c" />
        </g>
      );
    } else if (progress <= 65) {
      // Growing Plant (Branches & More Leaves)
      return (
        <g>
          <path d="M10,95 Q50,85 90,95" fill="none" stroke="rgba(119, 47, 12, 0.4)" strokeWidth="4" strokeLinecap="round" />
          {/* Stem */}
          <path d="M50,90 Q48,60 53,35" fill="none" stroke="#adc0a8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Left Branch */}
          <path d="M49,65 Q35,55 30,58" fill="none" stroke="#adc0a8" strokeWidth="2.5" />
          <path d="M30,58 Q20,50 25,62 Q31,60 30,58" fill="#51634f" />
          {/* Right Leaf */}
          <path d="M51,50 Q65,42 62,55 Q51,52 51,50" fill="#3e4f3c" />
          {/* Top Leaf */}
          <path d="M53,35 Q60,25 50,28 Q46,35 53,35" fill="#283827" />
        </g>
      );
    } else if (progress <= 85) {
      // Budding Bush (Flower Bud)
      return (
        <g>
          <path d="M10,95 Q50,85 90,95" fill="none" stroke="rgba(119, 47, 12, 0.4)" strokeWidth="4" strokeLinecap="round" />
          {/* Main Stem */}
          <path d="M50,90 Q45,55 52,25" fill="none" stroke="#adc0a8" strokeWidth="4" strokeLinecap="round" />
          {/* Left Branch */}
          <path d="M47,65 Q30,55 22,58" fill="none" stroke="#adc0a8" strokeWidth="2.5" />
          <path d="M22,58 Q12,50 16,62 Z" fill="#51634f" />
          {/* Right Branch */}
          <path d="M49,50 Q65,40 70,45" fill="none" stroke="#adc0a8" strokeWidth="2.5" />
          <path d="M70,45 Q80,40 75,52 Z" fill="#3e4f3c" />
          {/* Bud on top */}
          <circle cx="52" cy="22" r="5" fill="#974723" className="animate-pulse" />
          <path d="M52,25 Q58,15 52,12 Q46,15 52,25" fill="#ff996e" />
        </g>
      );
    } else {
      // 100% Completed Course - Fully Bloomed Flower!
      return (
        <g>
          <path d="M10,95 Q50,85 90,95" fill="none" stroke="rgba(119, 47, 12, 0.4)" strokeWidth="4" strokeLinecap="round" />
          {/* Main Stem */}
          <path d="M50,90 Q46,50 50,22" fill="none" stroke="#adc0a8" strokeWidth="4" strokeLinecap="round" />
          {/* Leaves */}
          <path d="M48,70 Q30,60 22,65 Q28,75 48,70" fill="#3e4f3c" />
          <path d="M51,52 Q70,45 74,53 Q64,60 51,52" fill="#283827" />
          
          {/* Blooming Flower (Terracotta color center and petals) */}
          <g className="animate-float">
            {/* Petals */}
            <circle cx="50" cy="18" r="8" fill="#974723" />
            <circle cx="42" cy="18" r="6" fill="#ff996e" />
            <circle cx="58" cy="18" r="6" fill="#ff996e" />
            <circle cx="50" cy="10" r="6" fill="#ff996e" />
            <circle cx="50" cy="26" r="6" fill="#ff996e" />
            {/* Flower Center */}
            <circle cx="50" cy="18" r="4.5" fill="#ffdbce" className="animate-pulse-glow" />
            {/* Pollen Particles */}
            <circle cx="49" cy="7" r="1.5" fill="#ffb598" className="animate-ping" />
            <circle cx="55" cy="28" r="1" fill="#ffb598" className="animate-ping" />
          </g>
        </g>
      );
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`relative w-24 h-28 cursor-pointer rounded-2xl flex items-center justify-center transition-all ${
        isSelected 
          ? 'bg-violet-500/10 border border-violet-500/30 shadow-md shadow-violet-500/5' 
          : 'bg-transparent border border-transparent hover:bg-slate-500/5 hover:border-glass'
      }`}
      title={`${title}: ${progress}% complete`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {getSproutPath()}
      </svg>
      {/* Mini Progress Flag */}
      <span className="absolute bottom-1 right-1 text-[8px] bg-slate-900/80 dark:bg-slate-950/80 text-slate-200 px-1 py-0.5 rounded font-mono font-semibold">
        {progress}%
      </span>
    </div>
  );
};

export const ProgressHarvester: React.FC = () => {
  const { coursesList, user, setActiveTab, setActiveCourseId } = useApp();
  
  // Filter only courses that the user is enrolled in
  const enrolledCourses = coursesList.filter(course => 
    user.enrolledCourseIds.includes(course.id)
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(
    enrolledCourses.length > 0 ? enrolledCourses[0].id : null
  );

  const selectedCourse = coursesList.find(c => c.id === selectedCourseId);

  const handleResumeCourse = () => {
    if (selectedCourseId) {
      setActiveCourseId(selectedCourseId);
      setActiveTab('course-detail');
    }
  };

  if (enrolledCourses.length === 0) {
    return (
      <div className="p-6 rounded-3xl glass-card text-center">
        <Sprout className="w-10 h-10 text-slate-400 mx-auto mb-3" />
        <h3 className="font-display font-semibold text-base mb-1.5 text-slate-900 dark:text-slate-100">
          Your Garden is Empty
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto mb-4 leading-relaxed">
          Enroll in a course today to plant your first seed and start harvesting knowledge.
        </p>
        <button
          onClick={() => setActiveTab('course-catalog')}
          className="btn-primary py-2 px-5 text-xs inline-flex items-center space-x-1"
        >
          <span>Explore Courses</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl glass-card p-5 md:p-6 transition-all duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-glass/40 pb-4 mb-4">
        <div>
          <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Sprout className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            Knowledge Garden
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Watch your courses grow into thriving wildflowers as you complete lessons.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-wider font-semibold text-slate-500">
          <span>🌱 Seed</span>
          <span>→</span>
          <span>🌿 Sprout</span>
          <span>→</span>
          <span>🌸 Blossom</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Garden Pots Grid */}
        <div className="lg:col-span-2 bg-slate-500/5 dark:bg-slate-950/20 border border-glass/40 rounded-2xl p-4 flex flex-wrap gap-4 items-center justify-center min-h-[12rem]">
          {enrolledCourses.map(course => (
            <GardenPlant
              key={course.id}
              id={course.id}
              progress={course.progress}
              title={course.title}
              isSelected={selectedCourseId === course.id}
              onClick={() => setSelectedCourseId(course.id)}
            />
          ))}
        </div>

        {/* Selected Plant Detail Panel */}
        <div className="flex flex-col justify-between p-4.5 rounded-2xl border border-glass/60 bg-slate-200/10 dark:bg-slate-900/10 backdrop-blur-sm min-h-[12rem]">
          {selectedCourse ? (
            <div className="flex flex-col justify-between h-full">
              <div>
                <span className="text-[9px] font-bold text-violet-700 dark:text-violet-300 uppercase tracking-widest bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                  {selectedCourse.subject}
                </span>
                <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 mt-2 line-clamp-2 leading-snug">
                  {selectedCourse.title}
                </h4>
                
                <div className="flex items-center space-x-4 text-xs text-slate-500 mt-3.5">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-slate-700 dark:text-slate-300">{selectedCourse.rating}</span>
                  </div>
                  <div>•</div>
                  <div>{selectedCourse.level}</div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    <span>Bloom Progress</span>
                    <span>{selectedCourse.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${selectedCourse.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleResumeCourse}
                className="w-full btn-primary py-2 text-xs flex items-center justify-center space-x-1.5 mt-5"
              >
                <span>Nurture Growth</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center text-xs">
              <Sprout className="w-8 h-8 mb-2 opacity-50" />
              <p>Select a plant to see growth metrics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressHarvester;
