import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { 
  Send, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  CheckCircle2, 
  Clock, 
  Users, 
  Sparkles, 
  Search, 
  Filter, 
  ExternalLink,
  ShieldCheck,
  Bell,
  CheckCheck,
  AlertCircle,
  FileCheck2,
  Calendar
} from 'lucide-react';
import { NotificationType, NotificationChannel } from '../types';

export const NotificationsView: React.FC = () => {
  const { trainings, registrations, notifications, sendNotification, sendBatchNotification } = useTraining();

  const [selectedTrainingId, setSelectedTrainingId] = useState<string>(trainings[0]?.id || '');
  const [selectedType, setSelectedType] = useState<NotificationType>('Reminder_H1');
  const [selectedChannel, setSelectedChannel] = useState<NotificationChannel>('Both');
  const [customMsg, setCustomMsg] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');

  const [isSendingBatch, setIsSendingBatch] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedTraining = trainings.find(t => t.id === selectedTrainingId);
  const trainingParticipants = registrations.filter(r => r.trainingId === selectedTrainingId);

  // Template preview logic
  const getPreviewText = () => {
    if (customMsg) return customMsg;
    if (selectedType === 'Reminder_H1') {
      return `⏰ *Pengingat H-1 Inhouse Training*\n\nYth. Bapak/Ibu Peserta,\nJangan lupa esok hari Anda dijadwalkan mengikuti training "*${selectedTraining?.title || 'Judul Training'}*" pukul ${selectedTraining?.startTime || '09:00'} WIB di ${selectedTraining?.location || 'Auditorium'}.\n\nHarap membawa ID Tiket QR atau smartphone Anda untuk scan presensi pintu masuk. Sampai jumpa!`;
    } else if (selectedType === 'Ticket_Confirmation') {
      return `📱 *Tiket Pendaftaran Inhouse Training*\n\nPendaftaran Anda untuk "*${selectedTraining?.title || 'Judul Training'}*" telah BERHASIL divalidasi.\n\n📅 Tanggal: ${selectedTraining?.startDate || 'Sesuai Jadwal'}\n⏰ Jam: ${selectedTraining?.startTime || '09:00'} WIB\n📍 Lokasi: ${selectedTraining?.location || 'Auditorium'}\n\nSimpan pesan ini untuk dipindai di pintu masuk!`;
    } else if (selectedType === 'Attendance_Success') {
      return `✅ *Presensi Berhasil Recorded*\n\nPresensi masuk Anda untuk "*${selectedTraining?.title || 'Judul Training'}*" telah berhasil dicatat pada hari ini.\n\nSelamat mengikuti pelatihan! Akses modul di portal L&D internal.`;
    } else {
      return `🎓 *Sertifikat Kelulusan Siap*\n\nSelamat! Sertifikat resmi Anda untuk pelatihan "*${selectedTraining?.title || 'Judul Training'}*" telah terbit.\n\nNilai Post-Test: 100/100.\nSilakan unduh dokumen PDF sertifikat melalui tautan ini.`;
    }
  };

  const handleSendBatch = async () => {
    if (!selectedTrainingId) return;
    setIsSendingBatch(true);
    setStatusMessage(null);

    try {
      const res = await sendBatchNotification(selectedTrainingId, selectedType);
      setStatusMessage(res.message);
    } catch (e: any) {
      setStatusMessage('Gagal mengirim notifikasi blast.');
    } finally {
      setIsSendingBatch(false);
    }
  };

  const filteredLogs = notifications.filter(n => {
    const matchesSearch = n.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.phone.includes(searchQuery) ||
                          n.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || n.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp API & Email Gateway Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Pusat Notifikasi WhatsApp & Email
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Kirimkan pengingat jadwal H-1, tiket pendaftaran QR, dan notifikasi sertifikat kelulusan secara otomatis via WhatsApp API dan Email SMTP resmi perusahaan.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">Total Terkirim</span>
              <span className="text-xl font-black text-white">{notifications.length} Msg</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">Delivery Success</span>
              <span className="text-xl font-black text-emerald-400">100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Blast Notifikasi Dispatcher + Live Message Previewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Blast Dispatcher Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Kirim Blast Notifikasi Peserta</h3>
              <p className="text-xs text-slate-500">Pilih pelatihan dan jenis pesan untuk dikirim ke seluruh peserta</p>
            </div>
          </div>

          {statusMessage && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="space-y-4">
            {/* Training Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                1. Pilih Pelatihan
              </label>
              <select
                value={selectedTrainingId}
                onChange={(e) => setSelectedTrainingId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {trainings.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({registrations.filter(r => r.trainingId === t.id).length} Peserta)
                  </option>
                ))}
              </select>
            </div>

            {/* Notification Type Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. Jenis Notifikasi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'Reminder_H1', label: '⏰ Pengingat H-1 Training', desc: 'Blast jadwal & lokasi esok hari' },
                  { id: 'Ticket_Confirmation', label: '🎟️ Konfirmasi Tiket QR', desc: 'Blast tiket QR pendaftaran' },
                  { id: 'Attendance_Success', label: '✅ Konfirmasi Presensi', desc: 'Kirim notifikasi masuk pintu' },
                  { id: 'Certificate_Ready', label: '🎓 Blast Sertifikat', desc: 'Kirim link download PDF' }
                ].map(type => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id as NotificationType)}
                    className={`p-3 rounded-xl border text-left transition ${
                      selectedType === type.id
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950 ring-2 ring-indigo-500/20 font-bold'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span className="text-xs block font-bold">{type.label}</span>
                    <span className="text-[10px] text-slate-500 font-medium block mt-0.5">{type.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Channel Choice */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                3. Kanal Pengiriman
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'Both', label: '📱 WhatsApp & 📧 Email', icon: Sparkles },
                  { id: 'WhatsApp', label: '📱 WhatsApp Only', icon: Smartphone },
                  { id: 'Email', label: '📧 Email Only', icon: Mail }
                ].map(ch => {
                  const Icon = ch.icon;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChannel(ch.id as NotificationChannel)}
                      className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        selectedChannel === ch.id
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{ch.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Message Override */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                <span>4. Pesan Tambahan / Custom Text (Opsional)</span>
                <span className="text-slate-400 text-[10px] lowercase">Format markdown WA (*bold*, _italic_)</span>
              </label>
              <textarea
                rows={3}
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Biarkan kosong untuk menggunakan template pesan otomatis yang sudah diformat secara standar..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Submit Blast Button */}
            <button
              onClick={handleSendBatch}
              disabled={isSendingBatch || trainingParticipants.length === 0}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-amber-300" />
              <span>
                {isSendingBatch
                  ? 'Mengirimkan Blast Notifikasi...'
                  : `Kirim Blast ke ${trainingParticipants.length} Peserta Terdaftar`}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive WhatsApp & Email Preview Card (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Pratinjau Pesan WhatsApp & Email</h3>
                <p className="text-xs text-slate-500">Tampilan pesan yang akan diterima peserta di HP</p>
              </div>
            </div>

            {/* Smartphone Graphic Mockup */}
            <div className="bg-slate-900 rounded-3xl p-4 shadow-xl border-4 border-slate-800 space-y-3 relative overflow-hidden">
              <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-2" />
              
              {/* WhatsApp Chat Card */}
              <div className="bg-[#0b141a] p-3 rounded-2xl space-y-2 text-white font-sans text-xs">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                    L&D
                  </div>
                  <div>
                    <h5 className="font-bold text-[11px] text-slate-200">People Development Hub</h5>
                    <span className="text-[9px] text-emerald-400 font-semibold">Official Business Account</span>
                  </div>
                </div>

                <div className="bg-[#202c33] p-3 rounded-xl border border-slate-700/60 text-[11px] text-slate-200 leading-relaxed whitespace-pre-line font-mono">
                  {getPreviewText()}
                </div>

                <div className="flex justify-end items-center gap-1 text-[9px] text-slate-400">
                  <span>08:52 AM</span>
                  <CheckCheck className="w-3.5 h-3.5 text-sky-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 font-medium flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
            <span>Integrasi WhatsApp Web Direct (wa.me) & SMTP Service Perusahaan aktif tanpa hambatan.</span>
          </div>
        </div>

      </div>

      {/* Notification Logs Table */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-100 text-slate-700 rounded-xl">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Riwayat Pengiriman Notifikasi Terakhir</h3>
              <p className="text-xs text-slate-500">Log transaksi pengiriman pesan WhatsApp & Email ke peserta</p>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama peserta / HP..."
                className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none"
            >
              <option value="all">Semua Jenis</option>
              <option value="Ticket_Confirmation">Tiket Pendaftaran</option>
              <option value="Reminder_H1">Pengingat H-1</option>
              <option value="Attendance_Success">Presensi Pintu</option>
              <option value="Certificate_Ready">Sertifikat</option>
            </select>
          </div>
        </div>

        {filteredLogs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3">Waktu Kirim</th>
                  <th className="py-2.5 px-3">Penerima</th>
                  <th className="py-2.5 px-3">HP / Email</th>
                  <th className="py-2.5 px-3">Kanal</th>
                  <th className="py-2.5 px-3">Judul Notifikasi</th>
                  <th className="py-2.5 px-3">Status Delivery</th>
                  <th className="py-2.5 px-3">Aksi WA Direct</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-2.5 px-3 font-semibold text-slate-600 whitespace-nowrap">
                      {new Date(log.sentAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{log.employeeName}</td>
                    <td className="py-2.5 px-3 text-slate-600 font-mono">{log.phone}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded-md text-[10px] uppercase">
                        {log.channel}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-800">{log.title}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCheck className="w-3 h-3 text-emerald-600" />
                        Terkirim
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      {log.whatsappUrl && (
                        <a
                          href={log.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[10px] shadow-2xs transition"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Buka di WA</span>
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 text-xs">
            Belum ada log notifikasi yang sesuai filter.
          </div>
        )}
      </div>
    </div>
  );
};
