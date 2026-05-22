import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Shared/Navbar';
import BottomNav from './components/Shared/BottomNav';
import Footer from './components/Shared/Footer';
import Sidebar from './components/Shared/Sidebar';
import Header from './components/Shared/Header';
import ParticlesBg from './components/Shared/ParticlesBg';
import LevelUpModal from './components/Shared/LevelUpModal';
import SanctuarySounds from './components/Shared/SanctuarySounds';
import { LandingPage } from './components/Landing/LandingPage';
import { AuthPages } from './components/Auth/AuthPages';
import { StudentDashboard } from './components/Dashboard/StudentDashboard';
import { CoursePages } from './components/Courses/CoursePages';
import { QuizSystem } from './components/Quiz/QuizSystem';
import { AiAssistant } from './components/AI/AiAssistant';
import { VideoLearning } from './components/Video/VideoLearning';
import { TeacherDashboard } from './components/Teacher/TeacherDashboard';
import { AdminPanel } from './components/Admin/AdminPanel';

function AppContent() {
  const { activeTab } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  // Render views based on activeTab
  const renderContent = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage />;
      case 'auth-login':
      case 'auth-signup':
      case 'auth-teacher-signup':
      case 'auth-forgot':
        return <AuthPages />;
      case 'dashboard':
        return <StudentDashboard />;
      case 'course-catalog':
      case 'course-detail':
        return <CoursePages />;
      case 'quiz-hub':
      case 'active-quiz':
        return <QuizSystem />;
      case 'ai-assistant':
        return <AiAssistant />;
      case 'video-learning':
        return <VideoLearning />;
      case 'teacher-dashboard':
        return <TeacherDashboard />;
      case 'admin-panel':
        return <AdminPanel />;
      default:
        return <LandingPage />;
    }
  };

  const isQuizActive = activeTab === 'active-quiz';
  
  // App views: Dashboard, Course Catalog, Course Detail, Quiz Hub, Active Quiz, AI, Video Learning, Teacher Portal, Admin Panel
  const isAppView = ![
    'landing', 
    'auth-login', 
    'auth-signup', 
    'auth-teacher-signup', 
    'auth-forgot'
  ].includes(activeTab);

  if (isAppView) {
    return (
      <div className="min-h-screen bg-base text-primary relative overflow-hidden font-body transition-colors duration-300">
        {/* Particle blobs for dark mode ambient background */}
        <ParticlesBg />
        <LevelUpModal />
        <SanctuarySounds />

        {/* Collapsible Sidebar (Hidden on fullscreen quiz) */}
        {!isQuizActive && (
          <Sidebar 
            collapsed={sidebarCollapsed} 
            setCollapsed={setSidebarCollapsed} 
            mobileOpen={mobileSidebarOpen}
            setMobileOpen={setMobileSidebarOpen}
          />
        )}

        {/* Main layout container with shifting padding */}
        <div 
          className={`flex flex-col min-h-screen transition-all duration-300 ease-spring ${
            isQuizActive 
              ? 'pl-0' 
              : sidebarCollapsed 
              ? 'md:pl-[72px]' 
              : 'md:pl-[260px]'
          }`}
        >
          {/* Header (Hidden on fullscreen quiz) */}
          {!isQuizActive && (
            <Header setMobileSidebarOpen={setMobileSidebarOpen} />
          )}

          {/* Main content viewport */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
            {renderContent()}
          </main>
        </div>
      </div>
    );
  }

  // Standalone Layout (Landing Page, Auth forms)
  return (
    <div className="min-h-screen flex flex-col bg-base text-primary relative overflow-hidden font-body transition-colors duration-300 pb-16 md:pb-0">
      <ParticlesBg />
      <LevelUpModal />
      <SanctuarySounds />

      {/* Sticky top standard navbar */}
      <Navbar />

      {/* Full width content with padding boundaries */}
      <main className="flex-1 w-full relative z-10">
        {renderContent()}
      </main>

      {/* Mobile bottom tabs navigation */}
      <BottomNav />

      {/* Page Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
