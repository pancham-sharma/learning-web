import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Lock, Mail, ChevronRight, ChevronLeft, Upload, Check, 
  Award, ShieldAlert, KeyRound, ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AuthPages: React.FC = () => {
  const { activeTab, setActiveTab, loginAs, addTeacherApplication, addNotification, addXp } = useApp();

  // Shared form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Student signup details
  const [username, setUsername] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password strength meter
  const [passStrength, setPassStrength] = useState<'none' | 'weak' | 'medium' | 'strong'>('none');
  useEffect(() => {
    if (!password) {
      setPassStrength('none');
      return;
    }
    if (password.length < 6) {
      setPassStrength('weak');
    } else if (password.length < 10) {
      setPassStrength('medium');
    } else {
      setPassStrength('strong');
    }
  }, [password]);

  // Username availability simulation
  useEffect(() => {
    if (!username) {
      setUsernameStatus('idle');
      return;
    }
    setUsernameStatus('checking');
    const timer = setTimeout(() => {
      if (username.toLowerCase() === 'admin' || username.toLowerCase() === 'test') {
        setUsernameStatus('taken');
      } else {
        setUsernameStatus('available');
      }
    }, 700);
    return () => clearTimeout(timer);
  }, [username]);

  // Interest tags
  const interestsList = ['Python', 'React', 'AI', 'Cyber Security', 'Data Science', 'Cloud', 'Django', 'DevOps'];
  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  // Student Sign up submission
  const handleStudentSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addNotification('Passwords do not match.', 'warning');
      return;
    }
    if (usernameStatus === 'taken') {
      addNotification('Username already in use.', 'warning');
      return;
    }
    // Success simulation
    addNotification('Signup successful! Email verification link sent.', 'success');
    addXp(150);
    loginAs('student');
  };

  // Teacher signup wizard step: 1 basic, 2 experience, 3 expertise, 4 certificate, 5 review
  const [wizardStep, setWizardStep] = useState(1);
  const [linkedinImported, setLinkedinImported] = useState(false);
  const [experienceText, setExperienceText] = useState('');
  const [expertiseText, setExpertiseText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleLinkedinImport = () => {
    setLinkedinImported(true);
    setName('Dr. Evelyn Vance');
    setEmail('evance@cambridge.edu');
    addNotification('Imported basic information from LinkedIn.', 'success');
  };

  const simulateFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      setUploadProgress(10);
      const timer = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setUploading(false);
            setUploadedFileName(file.name);
            addNotification('Certificate uploaded successfully.', 'success');
            return 100;
          }
          return prev + 30;
        });
      }, 300);
    }
  };

  const handleTeacherSubmit = () => {
    addTeacherApplication({
      name,
      email,
      linkedin: linkedinImported ? 'linkedin.com/in/evelyn-vance' : '',
      experience: experienceText,
      expertise: expertiseText,
      certificateFile: uploadedFileName || 'teaching_credential.pdf'
    });
    
    addXp(200);
    setWizardStep(5);
  };

  // Forgot password steps: 1 email, 2 OTP, 3 new password
  const [forgotStep, setForgotStep] = useState(1);
  const [otpVal, setOtpVal] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification('OTP Verification code sent to email.', 'success');
    setForgotStep(2);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpVal === '1234' || otpVal.length === 4) {
      setForgotStep(3);
      addNotification('OTP Code verified.', 'success');
    } else {
      addNotification('Invalid OTP code. Try "1234"', 'warning');
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 50,
      spread: 50
    });
    addNotification('Password reset successfully. Please log in.', 'success');
    setActiveTab('auth-login');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 relative z-10 flex items-center justify-center">
      
      {/* Background Gradient elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main card */}
      <div className="max-w-xl w-full bg-glass border border-glass rounded-3xl p-6 sm:p-8 shadow-2xl relative backdrop-blur-xl">
        
        {/* Toggle Login/Signup headers */}
        {activeTab === 'auth-login' || activeTab === 'auth-signup' ? (
          <div className="flex items-center justify-center space-x-6 mb-8 border-b border-glass pb-4">
            <button 
              onClick={() => setActiveTab('auth-login')}
              className={`text-lg font-bold pb-2 border-b-2 transition-all ${activeTab === 'auth-login' ? 'text-violet-400 border-violet-500 font-extrabold' : 'text-slate-500 border-transparent'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setActiveTab('auth-signup')}
              className={`text-lg font-bold pb-2 border-b-2 transition-all ${activeTab === 'auth-signup' ? 'text-violet-400 border-violet-500 font-extrabold' : 'text-slate-500 border-transparent'}`}
            >
              Create Account
            </button>
          </div>
        ) : null}

        {/* 1. STUDENT LOGIN */}
        {activeTab === 'auth-login' && (
          <form onSubmit={(e) => { e.preventDefault(); loginAs('student'); }} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Mail className="w-4 h-4" /></span>
                <input 
                  type="email" 
                  required
                  placeholder="sconnor@learnify.ai"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-400 uppercase">Password</label>
                <button 
                  type="button" 
                  onClick={() => setActiveTab('auth-forgot')} 
                  className="text-[10px] text-violet-400 hover:text-violet-300 font-bold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Lock className="w-4 h-4" /></span>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between py-1 text-xs">
              <label className="flex items-center space-x-2 text-slate-400">
                <input type="checkbox" defaultChecked className="rounded border-glass bg-slate-950" />
                <span>Remember me</span>
              </label>
              <span className="text-[10px] text-slate-500 font-bold flex items-center space-x-1">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                <span>Biometric Auth Available</span>
              </span>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Sign In as Student
            </button>

            {/* Social Logins */}
            <div className="pt-4 border-t border-glass text-center space-y-4">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Or sign in with</p>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  onClick={() => { loginAs('student'); addNotification('Signed in with Google OAuth', 'success'); }}
                  className="py-2.5 bg-slate-900/60 hover:bg-slate-800/40 border border-glass rounded-xl text-xs font-bold text-slate-300 transition-all flex items-center justify-center space-x-2"
                >
                  <span className="text-rose-400 font-black">G</span>
                  <span>Google</span>
                </button>
                <button 
                  type="button"
                  onClick={() => { loginAs('student'); addNotification('Signed in with GitHub OAuth', 'success'); }}
                  className="py-2.5 bg-slate-900/60 hover:bg-slate-800/40 border border-glass rounded-xl text-xs font-bold text-slate-300 transition-all flex items-center justify-center space-x-2"
                >
                  <svg className="w-4 h-4 text-slate-200 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>
            </div>

            {/* Teacher Onboarding trigger */}
            <div className="pt-6 text-center">
              <p className="text-xs text-slate-400">
                Want to teach on LearnifyAI?{' '}
                <button 
                  type="button" 
                  onClick={() => { setActiveTab('auth-teacher-signup'); setWizardStep(1); }} 
                  className="text-violet-400 hover:text-violet-300 font-bold underline"
                >
                  Join as Instructor
                </button>
              </p>
            </div>
          </form>
        )}

        {/* 2. STUDENT SIGNUP */}
        {activeTab === 'auth-signup' && (
          <form onSubmit={handleStudentSignup} className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Display Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Sarah"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase">Username</label>
                  {usernameStatus === 'checking' && <span className="text-[9px] text-slate-500">Checking...</span>}
                  {usernameStatus === 'available' && <span className="text-[9px] text-emerald-400">Available!</span>}
                  {usernameStatus === 'taken' && <span className="text-[9px] text-rose-400">Taken</span>}
                </div>
                <input 
                  type="text" 
                  required
                  placeholder="sconnor"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full px-4 py-2 bg-slate-950/70 border rounded-xl text-slate-200 text-xs focus:outline-none ${
                    usernameStatus === 'taken' ? 'border-rose-500/50' : usernameStatus === 'available' ? 'border-emerald-500/50' : 'border-glass'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="sconnor@learnify.ai"
                className="w-full px-4 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Confirm Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Password strength widget */}
            {passStrength !== 'none' && (
              <div>
                <div className="flex justify-between text-[9px] font-bold text-slate-500 mb-1">
                  <span>PASSWORD STRENGTH</span>
                  <span className={passStrength === 'strong' ? 'text-emerald-400' : passStrength === 'medium' ? 'text-yellow-400' : 'text-rose-400'}>
                    {passStrength.toUpperCase()}
                  </span>
                </div>
                <div className="h-1 w-full bg-slate-800 rounded-full flex overflow-hidden">
                  <div className={`h-full ${passStrength === 'weak' ? 'w-1/3 bg-rose-500' : passStrength === 'medium' ? 'w-2/3 bg-yellow-500' : 'w-full bg-emerald-500'}`} />
                </div>
              </div>
            )}

            {/* Interests checklist */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Select Interests</label>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                {interestsList.map((tag) => {
                  const active = selectedInterests.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                        active 
                          ? 'bg-violet-500/20 text-violet-300 border-violet-500/40' 
                          : 'bg-slate-950/60 text-slate-500 border-glass hover:text-slate-400'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center space-x-2 py-1 text-[11px] text-slate-400">
              <input type="checkbox" required className="rounded border-glass bg-slate-950 text-violet-500" />
              <span>
                I agree to the{' '}
                <button type="button" onClick={() => setShowTermsModal(true)} className="text-violet-400 hover:text-violet-300 underline font-bold">
                  Terms and Conditions
                </button>
              </span>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Register Account & Start
            </button>
          </form>
        )}

        {/* 3. TEACHER SIGNUP WIZARD */}
        {activeTab === 'auth-teacher-signup' && (
          <div>
            <h2 className="text-xl font-extrabold text-slate-200 mb-2">Apply as Teacher</h2>
            <p className="text-xs text-slate-400 mb-6">Wizard: Step {wizardStep} of 5</p>

            {/* Progress indicators */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
                    s <= wizardStep 
                      ? 'bg-violet-600 text-white border-violet-500' 
                      : 'bg-slate-900 text-slate-500 border-glass'
                  }`}>
                    {s}
                  </div>
                  {s < 5 && <div className={`flex-1 h-0.5 mx-1.5 ${s < wizardStep ? 'bg-violet-500' : 'bg-slate-800'}`} />}
                </div>
              ))}
            </div>

            {/* Step 1: Basic Info */}
            {wizardStep === 1 && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-950/60 border border-glass rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-200">Import from LinkedIn</p>
                    <p className="text-[10px] text-slate-400">Instantly import teaching credentials and profile photo.</p>
                  </div>
                  <button 
                    onClick={handleLinkedinImport}
                    className="p-2.5 bg-sky-600/10 hover:bg-sky-600 text-sky-400 hover:text-white border border-sky-500/25 rounded-xl transition-all"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Dr. Evelyn Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="evance@cambridge.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                
                <button 
                  onClick={() => setWizardStep(2)}
                  disabled={!name || !email}
                  className="w-full mt-4 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-1"
                >
                  <span>Next: Experience</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 2: Experience */}
            {wizardStep === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Describe Your Teaching/Industry Experience</label>
                  <textarea 
                    rows={4}
                    placeholder="e.g. 10 years lead data scientist at Cambridge, research papers on Convolutional Neural Networks..."
                    value={experienceText}
                    onChange={(e) => setExperienceText(e.target.value)}
                    className="w-full p-4 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex space-x-3 pt-2">
                  <button 
                    onClick={() => setWizardStep(1)}
                    className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-300 text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={() => setWizardStep(3)}
                    disabled={!experienceText}
                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1"
                  >
                    <span>Next: Expertise</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Subject Expertise */}
            {wizardStep === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Select Your Fields of Expertise (Comma separated)</label>
                  <input 
                    type="text"
                    placeholder="AI, Deep Learning, Neural Networks"
                    value={expertiseText}
                    onChange={(e) => setExpertiseText(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex space-x-3 pt-2">
                  <button 
                    onClick={() => setWizardStep(2)}
                    className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-300 text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={() => setWizardStep(4)}
                    disabled={!expertiseText}
                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1"
                  >
                    <span>Next: Certificates</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Certificate Upload */}
            {wizardStep === 4 && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-glass/60 rounded-2xl p-6 text-center hover:border-violet-500/40 transition-all relative">
                  <input 
                    type="file" 
                    onChange={simulateFileUpload} 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                  <Upload className="w-8 h-8 mx-auto text-slate-500 mb-3" />
                  <p className="text-xs font-bold text-slate-300">Upload PDF Certificate / Ph.D Credentials</p>
                  <p className="text-[10px] text-slate-500 mt-1">PDF, PNG, JPG accepted (max 5MB)</p>
                </div>

                {uploading && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold text-slate-400">
                      <span>Uploading Credential...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                )}

                {uploadedFileName && (
                  <div className="p-3 bg-violet-950/20 border border-violet-500/25 rounded-xl flex items-center justify-between text-xs text-violet-300">
                    <span className="truncate">{uploadedFileName}</span>
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  </div>
                )}

                <div className="flex space-x-3 pt-2">
                  <button 
                    onClick={() => setWizardStep(3)}
                    className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-300 text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={handleTeacherSubmit}
                    disabled={uploading}
                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1"
                  >
                    <span>Submit Application</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Application Submitted */}
            {wizardStep === 5 && (
              <div className="text-center space-y-4 py-4">
                <div className="mx-auto w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/30">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-200">Application Submitted!</h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                  Our administrators will review your academic qualifications. Pending approval, your teacher portal will unlock instantly.
                </p>
                <div className="bg-slate-950/40 border border-glass p-3 rounded-2xl text-[11px] text-amber-400 max-w-xs mx-auto flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>DEMO HACK: Go to navbar dropdown & click "Admin" to approve your application immediately!</span>
                </div>
                <button 
                  onClick={() => setActiveTab('landing')}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all"
                >
                  Return to Home
                </button>
              </div>
            )}

          </div>
        )}

        {/* 4. FORGOT PASSWORD */}
        {activeTab === 'auth-forgot' && (
          <div>
            <h2 className="text-xl font-extrabold text-slate-200 mb-2">Recover Password</h2>
            <p className="text-xs text-slate-400 mb-6">Follow the steps to reset your credential.</p>

            {/* Step 1: Input Email */}
            {forgotStep === 1 && (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Registered Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="sconnor@learnify.ai"
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex space-x-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setActiveTab('auth-login')}
                    className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1"
                  >
                    <span>Send Verification OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Input OTP */}
            {forgotStep === 2 && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Enter 4-Digit OTP Code</label>
                  <input 
                    type="text" 
                    required
                    maxLength={4}
                    placeholder="1234"
                    value={otpVal}
                    onChange={(e) => setOtpVal(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-center text-lg font-bold tracking-widest text-slate-200 focus:outline-none focus:border-violet-500"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Hint: Try entering "1234"</p>
                </div>
                <div className="flex space-x-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setForgotStep(1)}
                    className="flex-1 py-2.5 bg-slate-900 border border-glass rounded-xl text-slate-300 text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg"
                  >
                    Verify Code
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: New Password */}
            {forgotStep === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">New Password</label>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Confirm New Password</label>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-slate-950/70 border border-glass rounded-xl text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg"
                >
                  Save Password & Login
                </button>
              </form>
            )}

          </div>
        )}

      </div>

      {/* Terms and Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-glass rounded-3xl p-6 max-w-md w-full shadow-2xl relative">
            <h3 className="text-base font-bold text-slate-200 mb-3 flex items-center space-x-2">
              <KeyRound className="w-5 h-5 text-violet-400" />
              <span>Terms & Security Protocols</span>
            </h3>
            <div className="space-y-3 text-[11px] text-slate-400 max-h-60 overflow-y-auto pr-1 mb-6 leading-relaxed">
              <p>Welcome to LearnifyAI. We implement secure authorization and protect details via state-of-the-art standards.</p>
              <p className="font-semibold text-slate-300">1. Data Storage & Privacy</p>
              <p>JWT tokens are securely kept using HTTP-only cookies. No passwords are stored in plaintext. We comply with GDPR regulations.</p>
              <p className="font-semibold text-slate-300">2. Code Execution Sandboxing</p>
              <p>All scripts compiled within our quiz systems are isolated in virtual secure nodes. XSS scripting and illegal queries are blocked.</p>
              <p className="font-semibold text-slate-300">3. Certifications</p>
              <p>LearnifyAI grants digital master credentials. Unearned badge injection or XP manipulation will invalidate achievements.</p>
            </div>
            <button 
              onClick={() => setShowTermsModal(false)}
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl transition-all"
            >
              I Understand & Agree
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
export default AuthPages;
