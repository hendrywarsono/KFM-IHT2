import React, { useState } from 'react';
import { TrainingProvider, useTraining } from './context/TrainingContext';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { CalendarView } from './components/CalendarView';
import { ManageTrainingView } from './components/ManageTrainingView';
import { RegistrationView } from './components/RegistrationView';
import { RecapView } from './components/RecapView';
import { QrScannerView } from './components/QrScannerView';
import { NotificationsView } from './components/NotificationsView';
import { AiAssistantModal } from './components/AiAssistantModal';
import { GraduationCap } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeTab } = useTraining();
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenAiAssistant={() => setIsAiModalOpen(true)} />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'calendar' && <CalendarView />}
        {activeTab === 'manage' && <ManageTrainingView />}
        {activeTab === 'register' && <RegistrationView />}
        {activeTab === 'qr-scanner' && <QrScannerView />}
        {activeTab === 'notifications' && <NotificationsView />}
        {activeTab === 'recap' && <RecapView />}
      </main>

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-500" />
            <span className="font-bold text-slate-200">Inhouse Training Hub</span>
            <span>• Sistem Manajemen L&D Perusahaan</span>
          </div>
          <p className="text-slate-500">
            © 2026 People Development & HR Division. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <TrainingProvider>
      <AppContent />
    </TrainingProvider>
  );
}
