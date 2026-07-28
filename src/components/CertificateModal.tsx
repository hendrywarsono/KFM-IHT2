import React from 'react';
import { Registration, TrainingSession } from '../types';
import { Award, CheckCircle2, Printer, X, ShieldCheck } from 'lucide-react';

interface CertificateModalProps {
  registration: Registration;
  training: TrainingSession;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ registration, training, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-2 sm:p-6 shadow-2xl space-y-4">
        {/* Controls Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 px-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">E-Sertifikat Kelulusan Pelatihan</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Cetak / Download PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Graphic Canvas */}
        <div id="printable-certificate" className="border-8 border-indigo-900 p-8 sm:p-12 bg-gradient-to-b from-amber-50/40 via-white to-indigo-50/20 rounded-xl relative shadow-lg text-center font-serif text-slate-900 space-y-6">
          {/* Decorative Corner Borders */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-500"></div>
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-500"></div>
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-500"></div>
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-500"></div>

          {/* Certificate Badge & Organization Title */}
          <div className="space-y-1">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <Award className="w-7 h-7" />
            </div>
            <h4 className="text-xs font-sans tracking-widest uppercase font-bold text-slate-500">
              Corporate Learning & Development Division
            </h4>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-indigo-950 font-serif">
              SERTIFIKAT KELULUSAN
            </h1>
            <p className="text-[11px] font-sans font-mono text-slate-400">
              No. Sertifikat: {registration.certificateNumber || 'CERT/INHOUSE/2026/08/1001'}
            </p>
          </div>

          <div className="py-2 space-y-2">
            <p className="text-xs sm:text-sm font-sans text-slate-600">Sertifikat ini secara resmi diberikan kepada:</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b-2 border-amber-400 inline-block px-8 py-1 font-sans">
              {registration.employeeName}
            </h2>
            <p className="text-xs font-sans font-semibold text-slate-500">
              NIP: {registration.employeeNip} • Divisi: {registration.department}
            </p>
          </div>

          <div className="max-w-xl mx-auto space-y-2 text-xs sm:text-sm font-sans text-slate-700">
            <p>
              Atas kelulusan dan partisipasi aktif dalam Inhouse Training:
            </p>
            <h3 className="text-base sm:text-lg font-extrabold text-indigo-900 font-sans">
              "{training.title}"
            </h3>
            <p className="text-xs text-slate-500">
              Diselenggarakan pada tanggal <strong>{training.startDate}</strong> (Durasi: {training.durationHours} Jam Pelatihan)
            </p>
          </div>

          {/* Signatures & Stamps */}
          <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs font-sans font-medium text-slate-800 border-t border-slate-200/80">
            <div>
              <p className="text-slate-400 text-[11px] mb-8">Instruktur / Pembicara Utama</p>
              <p className="font-bold border-b border-slate-300 pb-1 max-w-[180px] mx-auto text-slate-900">{training.speakerName}</p>
              <p className="text-[10px] text-slate-500">{training.speakerTitle}</p>
            </div>

            <div>
              <p className="text-slate-400 text-[11px] mb-8">Head of HR & Learning Center</p>
              <p className="font-bold border-b border-slate-300 pb-1 max-w-[180px] mx-auto text-slate-900">Dr. Hendra Supriyadi, M.Psi.</p>
              <p className="text-[10px] text-slate-500">Division Head HR Development</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
