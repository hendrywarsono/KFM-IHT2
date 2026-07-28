import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { Registration, TrainingSession, AttendanceStatus } from '../types';
import { CertificateModal } from './CertificateModal';
import { 
  FileCheck2, 
  CheckCircle2, 
  XCircle, 
  Award, 
  Star, 
  Download, 
  Search, 
  Filter, 
  Users, 
  Edit2, 
  Save,
  Clock,
  BookOpen,
  Send,
  Smartphone
} from 'lucide-react';

export const RecapView: React.FC = () => {
  const { trainings, registrations, updateRegistration, sendNotification, sendBatchNotification } = useTraining();

  const [selectedTrainingId, setSelectedTrainingId] = useState<string>(trainings[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Certificate Modal State
  const [certModalData, setCertModalData] = useState<{
    registration: Registration;
    training: TrainingSession;
  } | null>(null);

  const selectedTraining = trainings.find(t => t.id === selectedTrainingId) || trainings[0];

  const sessionRegistrations = registrations.filter(r => r.trainingId === selectedTraining?.id);

  const filteredRegistrations = sessionRegistrations.filter(r => 
    r.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.employeeNip.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats calculations for this selected training
  const totalEnrolled = sessionRegistrations.length;
  const totalAttended = sessionRegistrations.filter(r => r.attendanceStatus === 'Hadir').length;
  const attendancePercent = totalEnrolled > 0 ? Math.round((totalAttended / totalEnrolled) * 100) : 0;
  
  const scores = sessionRegistrations.filter(r => r.postTestScore !== undefined).map(r => r.postTestScore || 0);
  const avgPostTest = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : '-';

  const exportRecapCSV = () => {
    if (!selectedTraining) return;

    const headers = ['NIP', 'Nama Peserta', 'Departemen', 'Email', 'Status Presensi', 'Nilai Post-Test', 'Rating', 'No. Sertifikat'];
    const rows = sessionRegistrations.map(r => [
      r.employeeNip,
      `"${r.employeeName}"`,
      `"${r.department}"`,
      r.email,
      r.attendanceStatus,
      r.postTestScore ?? '-',
      r.rating ?? '-',
      r.certificateNumber ?? '-'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rekap_Presensi_${selectedTraining.id}_${selectedTraining.startDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom duration-300">
          <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <Send className="w-4 h-4 animate-bounce" />
          </div>
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner - Bento Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Rekap Presensi & Sertifikat</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Kelola kehadiran peserta, penginputan nilai post-test, dan penerbitan sertifikat</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={async () => {
              if (selectedTraining) {
                const res = await sendBatchNotification(selectedTraining.id, 'Reminder_H1');
                setToastMessage(res.message);
                setTimeout(() => setToastMessage(null), 4000);
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            <Send className="w-4 h-4 text-amber-300" />
            <span>Blast Pengingat WA & Email (H-1)</span>
          </button>

          <button
            onClick={exportRecapCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Ekspor Rekap CSV</span>
          </button>
        </div>
      </div>

      {/* Select Training Picker Bar - Bento Dark Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pilih Judul Pelatihan</label>
            <select
              value={selectedTrainingId}
              onChange={(e) => setSelectedTrainingId(e.target.value)}
              className="w-full md:w-96 bg-slate-800 border border-slate-700 text-white text-xs font-bold rounded-xl px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {trainings.map(t => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.startDate}) - {t.status}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Metrics Badge Row */}
          {selectedTraining && (
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="bg-slate-800/90 border border-slate-700 px-4 py-2.5 rounded-2xl">
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">TOTAL TERDAFTAR</span>
                <span className="font-bold text-sm text-white">{totalEnrolled} Peserta</span>
              </div>

              <div className="bg-slate-800/90 border border-slate-700 px-4 py-2.5 rounded-2xl">
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">PERSENTASE HADIR</span>
                <span className="font-bold text-sm text-emerald-400">{attendancePercent}% ({totalAttended} Hadir)</span>
              </div>

              <div className="bg-slate-800/90 border border-slate-700 px-4 py-2.5 rounded-2xl">
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">RATA-RATA POST-TEST</span>
                <span className="font-bold text-sm text-amber-400">{avgPostTest} / 100</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Participants Table - Bento Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
              Lembar Presensi & Nilai Peserta
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Ubah status presensi langsung pada tabel di bawah</p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, NIP, divisi..."
              className="pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500 outline-none w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-3">Nama Peserta & NIP</th>
                <th className="py-3 px-3">Departemen</th>
                <th className="py-3 px-3">Status Presensi</th>
                <th className="py-3 px-3">Nilai Post-Test</th>
                <th className="py-3 px-3">Rating & Ulasan</th>
                <th className="py-3 px-3 text-right">E-Sertifikat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                    Belum ada peserta terdaftar pada pelatihan ini.
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{r.employeeName}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{r.employeeNip} • {r.email}</div>
                    </td>

                    <td className="py-3 px-3 font-bold text-slate-700">
                      {r.department}
                    </td>

                    <td className="py-3 px-3">
                      <select
                        value={r.attendanceStatus}
                        onChange={(e) => updateRegistration(r.id, { attendanceStatus: e.target.value as AttendanceStatus })}
                        className={`text-xs font-bold rounded-xl px-2.5 py-1.5 border outline-none cursor-pointer ${
                          r.attendanceStatus === 'Hadir' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' :
                          r.attendanceStatus === 'Izin' ? 'bg-amber-50 border-amber-300 text-amber-800' :
                          r.attendanceStatus === 'Sakit' ? 'bg-rose-50 border-rose-300 text-rose-800' :
                          'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        <option value="Belum Presensi">Belum Presensi</option>
                        <option value="Hadir">Hadir</option>
                        <option value="Izin">Izin</option>
                        <option value="Sakit">Sakit</option>
                        <option value="Tanpa Keterangan">Tanpa Keterangan</option>
                      </select>
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={r.postTestScore ?? ''}
                          onChange={(e) => updateRegistration(r.id, { postTestScore: e.target.value ? Number(e.target.value) : undefined })}
                          placeholder="0-100"
                          className="w-16 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 text-xs font-bold text-slate-900 text-center outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <span className="text-[10px] text-slate-400 font-bold">/100</span>
                      </div>
                    </td>

                    <td className="py-3 px-3 max-w-xs">
                      {r.rating ? (
                        <div className="space-y-0.5">
                          <div className="flex items-center text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < (r.rating || 0) ? 'fill-amber-400' : 'text-slate-200'}`}
                              />
                            ))}
                          </div>
                          <p className="text-[10px] text-slate-500 italic truncate font-medium">{r.feedback || 'Tidak ada komentar'}</p>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 italic">Belum ada rating</span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right">
                      {r.attendanceStatus === 'Hadir' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={async () => {
                              const res = await sendNotification({
                                registrationId: r.id,
                                channel: 'Both',
                                type: 'Certificate_Ready'
                              });
                              if (res.whatsappUrl) {
                                window.open(res.whatsappUrl, '_blank');
                              }
                              setToastMessage(`🎓 Sertifikat dikirim via WA & Email ke ${r.employeeName}`);
                              setTimeout(() => setToastMessage(null), 3000);
                            }}
                            title="Kirim Sertifikat via WhatsApp & Email"
                            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl font-bold border border-emerald-200 transition"
                          >
                            <Smartphone className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setCertModalData({ registration: r, training: selectedTraining })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-xs transition"
                          >
                            <Award className="w-3.5 h-3.5" /> Sertifikat
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-medium">Wajib Hadir</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* E-Certificate Modal Component */}
      {certModalData && (
        <CertificateModal
          registration={certModalData.registration}
          training={certModalData.training}
          onClose={() => setCertModalData(null)}
        />
      )}
    </div>
  );
};
