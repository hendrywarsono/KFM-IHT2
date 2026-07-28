import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { Registration, TrainingSession } from '../types';
import { DEPARTMENTS } from '../data/mockData';
import { 
  UserCheck, 
  Ticket, 
  QrCode, 
  Printer, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Calendar, 
  MapPin, 
  User, 
  Building,
  Trash2,
  Clock,
  Smartphone,
  Send
} from 'lucide-react';

export const RegistrationView: React.FC = () => {
  const { trainings, registrations, addRegistration, deleteRegistration, setActiveTab } = useTraining();

  const upcomingTrainings = trainings.filter(t => t.status === 'Upcoming' || t.status === 'Ongoing');

  // Form state
  const [selectedTrainingId, setSelectedTrainingId] = useState<string>(upcomingTrainings[0]?.id || '');
  const [employeeNip, setEmployeeNip] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Status & Success Ticket state
  const [confirmedRegistration, setConfirmedRegistration] = useState<Registration | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Search & Filter registrations list
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTrainingId, setFilterTrainingId] = useState('ALL');

  const selectedTraining = trainings.find(t => t.id === selectedTrainingId);

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedTraining) {
      setErrorMessage('Silakan pilih jadwal training.');
      return;
    }

    const res = addRegistration({
      trainingId: selectedTraining.id,
      trainingTitle: selectedTraining.title,
      employeeNip,
      employeeName,
      department,
      email,
      phone
    });

    if (res.success && res.registration) {
      setConfirmedRegistration(res.registration);
      // Reset input fields
      setEmployeeNip('');
      setEmployeeName('');
      setEmail('');
      setPhone('');
    } else {
      setErrorMessage(res.message);
    }
  };

  const filteredRegistrations = registrations.filter(r => {
    const matchSearch = r.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        r.employeeNip.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        r.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTraining = filterTrainingId === 'ALL' || r.trainingId === filterTrainingId;
    return matchSearch && matchTraining;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner - Bento Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Registrasi Peserta Training</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Pendaftaran karyawan untuk program pelatihan internal yang dibuka</p>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50 text-indigo-800 text-xs font-bold px-3.5 py-2 rounded-2xl border border-indigo-200">
          <Ticket className="w-4 h-4 text-indigo-600" />
          <span>{upcomingTrainings.length} Pelatihan Siap Didaftar</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Column (7 cols) - Bento Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
            Formulir Pendaftaran Karyawan
          </h2>

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmitRegistration} className="space-y-4">
            {/* Step 1: Select Training */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Pilih Program Training <span className="text-rose-500">*</span></label>
              <select
                value={selectedTrainingId}
                onChange={(e) => setSelectedTrainingId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {upcomingTrainings.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.startDate}) - Sisa Kuota: {t.quota - t.registeredCount} Peserta
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Training Highlight Card */}
            {selectedTraining && (
              <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-900 uppercase tracking-wider text-[10px]">{selectedTraining.category}</span>
                  <span className="font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full text-[10px]">
                    Sisa Kuota: {selectedTraining.quota - selectedTraining.registeredCount} dari {selectedTraining.quota}
                  </span>
                </div>
                <div className="text-slate-900 font-bold text-sm">{selectedTraining.title}</div>
                <div className="text-slate-600 flex flex-wrap gap-x-4 gap-y-1 font-medium">
                  <span>📅 {selectedTraining.startDate} ({selectedTraining.startTime} - {selectedTraining.endTime} WIB)</span>
                  <span>📍 {selectedTraining.location}</span>
                  <span>👤 {selectedTraining.speakerName}</span>
                </div>
              </div>
            )}

            {/* Step 2: Employee Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">NIP Karyawan <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  required
                  value={employeeNip}
                  onChange={(e) => setEmployeeNip(e.target.value)}
                  placeholder="Contoh: EMP-2026099"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Nama Lengkap Peserta <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  required
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Departemen / Divisi <span className="text-rose-500">*</span></label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {DEPARTMENTS.map((d, i) => (
                    <option key={i} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Perusahaan <span className="text-rose-500">*</span></label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@company.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">No. WhatsApp / Telepon Aktif</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08123456789"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2 mt-2"
            >
              <UserCheck className="w-4 h-4" />
              <span>Konfirmasi & Daftar Pelatihan</span>
            </button>
          </form>
        </div>

        {/* Right Ticket Card Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {confirmedRegistration ? (
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4 relative overflow-hidden animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-sm text-amber-400">Tiket Pendaftaran Resmi</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  TERDAFTAR
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-base text-white">{confirmedRegistration.trainingTitle}</h3>
                <div className="text-xs text-slate-300 space-y-1 font-medium">
                  <p>👤 <strong>Peserta:</strong> {confirmedRegistration.employeeName} ({confirmedRegistration.employeeNip})</p>
                  <p>🏢 <strong>Divisi:</strong> {confirmedRegistration.department}</p>
                  <p>✉️ <strong>Email:</strong> {confirmedRegistration.email}</p>
                </div>
              </div>

              {/* QR Code Graphic Simulation */}
              <div className="bg-white text-slate-900 rounded-2xl p-4 flex items-center justify-between shadow-inner">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-wider">NO. REGISTRASI TIKET</span>
                  <span className="text-xs font-mono font-bold text-slate-900">{confirmedRegistration.id.toUpperCase()}</span>
                  <p className="text-[10px] text-slate-500 mt-1 font-medium">Tunjukkan tiket ini saat presensi masuk pintu.</p>
                </div>
                <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-xs">
                  <QrCode className="w-10 h-10" />
                </div>
              </div>

              {/* Automated WhatsApp & Email notification alert */}
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 font-semibold flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Tiket QR telah dikirimkan via <b>WhatsApp & Email</b> ke {confirmedRegistration.phone}!</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={() => setActiveTab('qr-scanner')}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <QrCode className="w-3.5 h-3.5" /> Uji Presensi Gate
                </button>
                <button
                  onClick={() => window.print()}
                  className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-indigo-400" /> Cetak
                </button>
                <button
                  onClick={() => setConfirmedRegistration(null)}
                  className="px-4 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition"
                >
                  Daftar Lagi
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-3">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                <Ticket className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">Bukti Pendaftaran Tiket</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">
                Setelah mengisi form pendaftaran di samping, kartu/tiket resmi peserta akan diterbitkan otomatis di sini.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Table of Registered Participants - Bento Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
              Daftar Pendaftar Training Perusahaan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Rekapitulasi pendaftaran seluruh karyawan</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari NIP, Nama, Email..."
                className="pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500 outline-none w-48"
              />
            </div>

            {/* Filter Training */}
            <select
              value={filterTrainingId}
              onChange={(e) => setFilterTrainingId(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-1.5 font-bold outline-none"
            >
              <option value="ALL">Semua Judul Training</option>
              {trainings.map(t => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-3">ID Reg</th>
                <th className="py-3 px-3">Nama & NIP</th>
                <th className="py-3 px-3">Departemen</th>
                <th className="py-3 px-3">Judul Training</th>
                <th className="py-3 px-3">Status Presensi</th>
                <th className="py-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                    Tidak ada pendaftar ditemukan.
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-3 font-mono font-bold text-slate-500">{r.id}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{r.employeeName}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{r.employeeNip} • {r.email}</div>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-700">{r.department}</td>
                    <td className="py-3 px-3 font-medium text-slate-900 max-w-xs truncate">{r.trainingTitle}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${
                        r.attendanceStatus === 'Hadir' ? 'bg-emerald-100 text-emerald-800' :
                        r.attendanceStatus === 'Izin' ? 'bg-amber-100 text-amber-800' :
                        r.attendanceStatus === 'Sakit' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {r.attendanceStatus}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => {
                          if (confirm(`Batalkan pendaftaran ${r.employeeName}?`)) {
                            deleteRegistration(r.id);
                          }
                        }}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-xl transition"
                        title="Batalkan Pendaftaran"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
