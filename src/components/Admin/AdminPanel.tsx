import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Shield, Server, Activity, Users, BookOpen, AlertTriangle, 
  Check, X, FileText, ExternalLink, RefreshCw, Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AdminPanel: React.FC = () => {
  const { 
    teacherApplications, approveTeacher, rejectTeacher, 
    coursesList, teachersList, addNotification, addXp 
  } = useApp();

  const [systemLogs, setSystemLogs] = useState<string[]>([
    '[SYSTEM] Firewall initialized. Ports 80 and 443 open.',
    '[MONITOR] CPU Core loads stable at 24% capacity.',
    '[DB] Database replication successful. Next backup in 12h.',
    '[AI-GUARD] Safe-search scan complete: 0 offensive comments flagged.'
  ]);

  const [isRefreshingLogs, setIsRefreshingLogs] = useState(false);

  const handleRefreshLogs = () => {
    setIsRefreshingLogs(true);
    setTimeout(() => {
      setSystemLogs(prev => [
        `[MONITOR] Latency check: 14ms average ping.`,
        `[SYSTEM] Heartbeat pulse verified. All nodes online.`,
        ...prev.slice(0, 3)
      ]);
      setIsRefreshingLogs(false);
      addNotification("Telemetry dashboard log stream refreshed.", "info");
    }, 800);
  };

  const handleApprove = (appId: string, _name: string) => {
    approveTeacher(appId);
    addXp(100); // Admin gets XP for reviewing applicants!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  const handleReject = (appId: string) => {
    rejectTeacher(appId);
  };

  // Simulated metrics
  const activeStudentsCount = 2450;
  
  return (
    <div className="w-full min-h-[calc(100vh-80px)] px-4 py-6 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
      
      {/* LEFT COLUMN: Telemetry Gauges, Live logs & Metrics */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Admin Title Bar */}
        <div className="bg-glass border border-glass rounded-2xl p-6 relative overflow-hidden flex items-center justify-between shadow-lg">
          <div className="space-y-1 text-left">
            <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
              System Admin Console <Shield className="w-5 h-5 text-red-400" />
            </h2>
            <p className="text-xs text-slate-400">Monitor telemetry status, audit logs, and approve instructor onboarding requests.</p>
          </div>
          <span className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-xs font-semibold uppercase tracking-wider">
            SuperAdmin
          </span>
        </div>

        {/* Telemetry Status Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Server className="w-4.5 h-4.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400 font-mono">CPU Usage</p>
              <h4 className="text-lg font-bold text-white mt-0.5">24.2%</h4>
              <div className="w-full bg-slate-800 h-1 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-indigo-500 h-full w-[24%]" />
              </div>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Activity className="w-4.5 h-4.5 animate-pulse" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400 font-mono">API Latency</p>
              <h4 className="text-lg font-bold text-white mt-0.5">14 ms</h4>
              <span className="text-[9px] text-green-400 font-medium">Nominal ping rate</span>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <Users className="w-4.5 h-4.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400 font-mono">Live Sessions</p>
              <h4 className="text-lg font-bold text-white mt-0.5">{activeStudentsCount}</h4>
              <span className="text-[9px] text-emerald-400 font-medium">Sockets open</span>
            </div>
          </div>

          <div className="bg-glass border border-glass rounded-2xl p-4 flex flex-col gap-2 shadow-md">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <BookOpen className="w-4.5 h-4.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-semibold text-slate-400 font-mono">Catalog Classes</p>
              <h4 className="text-lg font-bold text-white mt-0.5">{coursesList.length}</h4>
              <span className="text-[9px] text-slate-400 font-mono">{teachersList.length} Faculty Members</span>
            </div>
          </div>
        </div>

        {/* Telemetry live graph */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-glass pb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold text-white text-sm">Server Telemetry Load Wave</h3>
            </div>
            <span className="text-xs text-green-400 font-mono">Telemetry Node: Active</span>
          </div>

          <div className="w-full h-32 mt-1">
            <svg viewBox="0 0 500 100" className="w-full h-full">
              <defs>
                <linearGradient id="teleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path 
                d="M 0 50 Q 50 30, 100 60 T 200 40 T 300 70 T 400 30 T 500 50 L 500 100 L 0 100 Z" 
                fill="url(#teleGradient)" 
              />
              <path 
                d="M 0 50 Q 50 30, 100 60 T 200 40 T 300 70 T 400 30 T 500 50" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="2.5" 
                className="svg-dash-anim"
              />
            </svg>
          </div>
        </div>

        {/* System Logs console */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-glass pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold text-white text-sm">System Logs Audit Trail</h3>
            </div>
            <button 
              onClick={handleRefreshLogs}
              disabled={isRefreshingLogs}
              className="p-1.5 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-colors"
              title="Refresh Logs Stream"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshingLogs ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="w-full bg-slate-950 rounded-xl p-4 font-mono text-[11px] min-h-[110px] text-slate-400 relative overflow-hidden border border-slate-800">
            <div className="space-y-1.5 text-left">
              {systemLogs.map((log, index) => (
                <div key={index} className="truncate select-none leading-relaxed">
                  <span className="text-slate-500 mr-2">[{new Date().toLocaleDateString()}]</span>
                  <span className={log.includes('SYSTEM') ? 'text-red-400' : log.includes('DB') ? 'text-cyan-400' : 'text-slate-300'}>
                    {log}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Teacher onboarding application approvals */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        
        {/* Onboarding Applications */}
        <div className="bg-glass border border-glass rounded-2xl p-5 shadow-xl flex-1 flex flex-col gap-4">
          <div className="border-b border-glass pb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">Onboarding Desk</span>
              <span className="text-xs text-slate-400">
                {teacherApplications.filter(a => a.status === 'pending').length} Pending
              </span>
            </div>
            <h3 className="font-bold text-white text-base">Faculty Approvals</h3>
            <p className="text-xs text-slate-400">Verify certifications and credentials for applicant professors.</p>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[460px] pr-2">
            {teacherApplications.map((app) => (
              <div 
                key={app.id} 
                className={`p-4 border rounded-xl flex flex-col gap-3 text-left transition-all ${
                  app.status === 'approved' 
                    ? 'border-green-500/30 bg-green-500/5 opacity-75' 
                    : app.status === 'rejected'
                      ? 'border-red-500/20 bg-red-500/5 opacity-60'
                      : 'border-glass bg-slate-900/60 dark:bg-slate-900/30'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-xs text-slate-100">{app.name}</h5>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      app.status === 'approved' 
                        ? 'bg-green-500/20 text-green-400' 
                        : app.status === 'rejected'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                  <span className="text-[10px] text-violet-400 font-semibold mt-0.5 block">{app.email}</span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-400">
                  <p><strong>Expertise:</strong> {app.expertise}</p>
                  <p><strong>Exp:</strong> {app.experience}</p>
                  <a 
                    href={`https://${app.linkedin}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-violet-400 hover:text-violet-300 hover:underline flex items-center gap-1 text-[11px]"
                  >
                    LinkedIn Profile <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Uploaded Certificate mockup */}
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                  <FileText className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="truncate flex-1">{app.certificateFile || 'uploaded_cert.pdf'}</span>
                  <span className="text-slate-600">450 KB</span>
                </div>

                {/* Actions */}
                {app.status === 'pending' && (
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <button
                      onClick={() => handleReject(app.id)}
                      className="py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" /> Decline
                    </button>
                    <button
                      onClick={() => handleApprove(app.id, app.name)}
                      className="py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-md shadow-violet-900/20"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                  </div>
                )}
                
                {app.status === 'approved' && (
                  <div className="text-[10px] text-green-400 font-semibold flex items-center gap-1 bg-green-500/10 p-1.5 rounded text-center justify-center">
                    <Sparkles className="w-3 h-3" /> Account activated & listed in school directory.
                  </div>
                )}
              </div>
            ))}

            {teacherApplications.length === 0 && (
              <div className="py-12 text-center text-xs text-slate-500">
                No teacher applications found in the queue.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
