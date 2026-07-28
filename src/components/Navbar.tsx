import React from 'react';
import { useTraining } from '../context/TrainingContext';
import { 
  LayoutDashboard, 
  Calendar, 
  PlusCircle, 
  UserCheck, 
  FileCheck2, 
  GraduationCap, 
  RefreshCw,
  Sparkles,
  QrCode,
  Send
} from 'lucide-react';

export const Navbar: React.FC<{ onOpenAiAssistant: () => void }> = ({ onOpenAiAssistant }) => {
  const { activeTab, setActiveTab, trainings, resetToDefaultData } = useTraining();

  const upcomingCount = trainings.filter(t => t.status === 'Upcoming').length;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard & Laporan', icon: LayoutDashboard },
    { id: 'calendar', label: 'Kalender Training', icon: Calendar },
    { id: 'manage', label: 'Input & Kelola', icon: PlusCircle },
    { id: 'register', label: 'Registrasi Peserta', icon: UserCheck, badge: upcomingCount > 0 ? `${upcomingCount} Baru` : null },
    { id: 'qr-scanner', label: 'Pemindai QR Gate', icon: QrCode, badge: 'Gate' },
    { id: 'notifications', label: 'Notifikasi WA & Email', icon: Send },
    { id: 'recap', label: 'Rekap & Sertifikat', icon: FileCheck2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-slate-900">Inhouse Training Hub</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-200 rounded-full uppercase tracking-wider">
                  Enterprise
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider hidden sm:block">Sistem Manajemen L&D Perusahaan</p>
            </div>
          </div>

          {/* AI Assistant Button & Reset Data */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAiAssistant}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 transition duration-150"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>AI Assistant</span>
            </button>

            <button
              onClick={() => {
                if (confirm('Atur ulang semua data demo ke kondisi awal?')) {
                  resetToDefaultData();
                }
              }}
              title="Reset Data Demo"
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <nav className="flex space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-100">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`ml-1 px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    isActive ? 'bg-white text-indigo-700' : 'bg-indigo-100 text-indigo-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
