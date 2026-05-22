import React, { createContext, useContext, useState, useEffect } from 'react';
import { COURSES, TEACHERS } from '../data/mockData';
import type { Course, Teacher } from '../data/mockData';
import confetti from 'canvas-confetti';

export type AppTheme = 'dark' | 'light';
export type AppTab = 
  | 'landing' 
  | 'auth-login' 
  | 'auth-signup' 
  | 'auth-teacher-signup' 
  | 'auth-forgot' 
  | 'dashboard' 
  | 'course-catalog' 
  | 'course-detail' 
  | 'quiz-hub' 
  | 'active-quiz' 
  | 'ai-assistant' 
  | 'video-learning' 
  | 'teacher-dashboard' 
  | 'admin-panel';

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  role: 'guest' | 'student' | 'teacher' | 'admin';
  xp: number;
  level: number;
  streak: number;
  badges: string[];
  enrolledCourseIds: string[];
  interests: string[];
}

export interface TeacherApplication {
  id: string;
  name: string;
  email: string;
  linkedin: string;
  experience: string;
  expertise: string;
  certificateFile: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AppNotification {
  id: string;
  title: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'xp';
  read: boolean;
}

interface AppContextProps {
  theme: AppTheme;
  toggleTheme: () => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  activeCourseId: string;
  setActiveCourseId: (id: string) => void;
  activeQuizId: string;
  setActiveQuizId: (id: string) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  notifications: AppNotification[];
  addNotification: (title: string, type: 'info' | 'success' | 'warning' | 'xp') => void;
  markNotificationsAsRead: () => void;
  teachersList: Teacher[];
  coursesList: Course[];
  teacherApplications: TeacherApplication[];
  addTeacherApplication: (app: Omit<TeacherApplication, 'id' | 'status'>) => void;
  approveTeacher: (id: string) => void;
  rejectTeacher: (id: string) => void;
  enrollInCourse: (courseId: string) => void;
  updateCourseProgress: (courseId: string, progress: number) => void;
  addXp: (amount: number) => void;
  logout: () => void;
  loginAs: (role: 'student' | 'teacher' | 'admin') => void;
  streakDays: number[];
  showLevelUp: boolean;
  setShowLevelUp: (show: boolean) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<AppTheme>('dark');
  const [activeTab, setActiveTabState] = useState<AppTab>('landing');
  const [activeCourseId, setActiveCourseId] = useState<string>('c1');
  const [activeQuizId, setActiveQuizId] = useState<string>('q1');
  const [showLevelUp, setShowLevelUp] = useState<boolean>(false);
  const [teachersList, setTeachersList] = useState<Teacher[]>(TEACHERS);
  const [coursesList, setCoursesList] = useState<Course[]>(COURSES);
  
  // Simulated streak days (e.g. contribution indices 1-30, let's pre-populate some)
  const [streakDays] = useState<number[]>([2, 3, 5, 8, 9, 10, 11, 14, 15, 16, 20, 21, 22]);

  const [user, setUser] = useState<UserProfile>({
    name: 'Sarah Connor',
    username: 'sconnor',
    email: 'sconnor@learnify.ai',
    role: 'guest', // default is guest to showcase landing page and auth page triggers
    xp: 2450,
    level: 2,
    streak: 5,
    badges: ['b1', 'b2'],
    enrolledCourseIds: ['c1', 'c2', 'c4'],
    interests: ['AI', 'Python', 'Cyber Security']
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    { id: '1', title: 'Welcome to LearnifyAI! Build your skills with personalized tutoring.', time: '2h ago', type: 'info', read: false },
    { id: '2', title: 'Perfect Score Badge unlocked! (Quiz: Deep Learning Core)', time: '1d ago', type: 'success', read: false },
    { id: '3', title: 'Instructor Evelyn Vance went online.', time: '3h ago', type: 'info', read: true }
  ]);

  const [teacherApplications, setTeacherApplications] = useState<TeacherApplication[]>([
    {
      id: 'app_1',
      name: 'Alan Turing',
      email: 'aturing@cambridge.edu',
      linkedin: 'linkedin.com/in/alanturing',
      experience: '12 years in Cryptography & Theoretical AI',
      expertise: 'AI / Cryptography',
      certificateFile: 'turing_cryptography_phd.pdf',
      status: 'pending'
    }
  ]);

  useEffect(() => {
    // Apply theme
    const root = window.document.body;
    if (theme === 'dark') {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const setActiveTab = (tab: AppTab) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addNotification = (title: string, type: 'info' | 'success' | 'warning' | 'xp') => {
    const newNotif: AppNotification = {
      id: Math.random().toString(),
      title,
      time: 'Just now',
      type,
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addTeacherApplication = (app: Omit<TeacherApplication, 'id' | 'status'>) => {
    const newApp: TeacherApplication = {
      ...app,
      id: `app_${Math.random().toString()}`,
      status: 'pending'
    };
    setTeacherApplications(prev => [...prev, newApp]);
    addNotification(`Teacher application submitted by ${app.name} for review.`, 'info');
  };

  const approveTeacher = (id: string) => {
    setTeacherApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'approved' as const } : app))
    );
    const app = teacherApplications.find(a => a.id === id);
    if (app) {
      // Add approved teacher to Teachers List
      const newTeacher: Teacher = {
        id: `t_${Math.random().toString()}`,
        name: app.name,
        role: `Professor of ${app.expertise}`,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        rating: 5.0,
        students: 0,
        coursesCount: 0,
        isOnline: true,
        followed: false
      };
      setTeachersList(prev => [...prev, newTeacher]);
      addNotification(`Teacher application approved! Welcome ${app.name} to the faculty.`, 'success');
    }
  };

  const rejectTeacher = (id: string) => {
    setTeacherApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'rejected' as const } : app))
    );
    addNotification('Teacher application declined.', 'warning');
  };

  const enrollInCourse = (courseId: string) => {
    if (user.enrolledCourseIds.includes(courseId)) return;
    
    setUser(prev => ({
      ...prev,
      enrolledCourseIds: [...prev.enrolledCourseIds, courseId]
    }));

    addNotification(`Successfully enrolled in "${coursesList.find(c => c.id === courseId)?.title}"!`, 'success');
    addXp(100);
  };

  const updateCourseProgress = (courseId: string, progress: number) => {
    setCoursesList(prev =>
      prev.map(c => (c.id === courseId ? { ...c, progress } : c))
    );
    if (progress === 100) {
      addNotification(`Completed Course: ${coursesList.find(c => c.id === courseId)?.title}!`, 'success');
      addXp(500);
      
      // Unlock badge if not unlocked
      if (!user.badges.includes('b4')) {
        setUser(prev => ({ ...prev, badges: [...prev.badges, 'b4'] }));
        addNotification('Achievement Unlocked: Graduate (Complete a full course)!', 'success');
      }
    }
  };

  const addXp = (amount: number) => {
    setUser(prev => {
      const newXp = prev.xp + amount;
      // Level calculation: 1000 XP per level
      const newLevel = Math.floor(newXp / 1000) + 1;
      
      if (newLevel > prev.level) {
        // Trigger Level-Up Celebration
        setTimeout(() => {
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
          });
          setShowLevelUp(true);
        }, 300);
        
        addNotification(`Level Up! You reached Level ${newLevel}!`, 'success');
        return {
          ...prev,
          xp: newXp,
          level: newLevel
        };
      } else {
        addNotification(`Earned +${amount} XP!`, 'xp');
        return {
          ...prev,
          xp: newXp
        };
      }
    });
  };

  const logout = () => {
    setUser(prev => ({
      ...prev,
      role: 'guest'
    }));
    setActiveTab('landing');
    addNotification('Successfully logged out.', 'info');
  };

  const loginAs = (role: 'student' | 'teacher' | 'admin') => {
    setUser(prev => ({
      ...prev,
      role,
      name: role === 'student' ? 'Sarah Connor' : role === 'teacher' ? 'Dr. Evelyn Vance' : 'Systems Administrator'
    }));
    setActiveTab('dashboard');
    addNotification(`Logged in as ${role === 'student' ? 'Sarah Connor (Student)' : role === 'teacher' ? 'Dr. Evelyn Vance (Teacher)' : 'Admin'}`, 'success');
    
    // Trigger confetti on successful dashboard login
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        activeCourseId,
        setActiveCourseId,
        activeQuizId,
        setActiveQuizId,
        user,
        setUser,
        notifications,
        addNotification,
        markNotificationsAsRead,
        teachersList,
        coursesList,
        teacherApplications,
        addTeacherApplication,
        approveTeacher,
        rejectTeacher,
        enrollInCourse,
        updateCourseProgress,
        addXp,
        logout,
        loginAs,
        streakDays,
        showLevelUp,
        setShowLevelUp
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
export default AppContext;
