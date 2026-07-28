import React, { useState, useEffect, useRef } from 'react';
import { useTraining } from '../context/TrainingContext';
import { 
  QrCode, 
  Camera, 
  Volume2, 
  VolumeX, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  UserCheck, 
  Clock, 
  Building2, 
  Send, 
  Smartphone, 
  Sparkles, 
  RefreshCw, 
  Search,
  MessageSquare,
  ShieldCheck,
  DoorOpen
} from 'lucide-react';
import { Registration } from '../types';

export const QrScannerView: React.FC = () => {
  const { trainings, registrations, processQrCheckIn, sendNotification } = useTraining();

  // Selected training for gate door check-in
  const [selectedTrainingId, setSelectedTrainingId] = useState<string>(
    trainings.find(t => t.status === 'Upcoming' || t.status === 'Ongoing')?.id || trainings[0]?.id || ''
  );

  const [inputQr, setInputQr] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isScanningActive, setIsScanningActive] = useState(true);
  const [torchActive, setTorchActive] = useState(false);
  const [lastScanResult, setLastScanResult] = useState<{
    success: boolean;
    message: string;
    registration?: Registration;
    audioStatus: 'success' | 'warning' | 'error';
    isAlreadyCheckedIn?: boolean;
    timestamp?: string;
  } | null>(null);

  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  // Audio tone generator using Web Audio API
  const playSound = (type: 'success' | 'warning' | 'error') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.15); // D6
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'warning') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch (e) {
      // Audio fallback
    }
  };

  const handleScanCode = (codeToScan: string) => {
    if (!codeToScan.trim()) return;

    const result = processQrCheckIn(codeToScan, selectedTrainingId);
    playSound(result.audioStatus);

    setLastScanResult({
      ...result,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
    });

    if (result.success && !result.isAlreadyCheckedIn && result.registration) {
      setNotificationToast(`📱 WhatsApp & 📧 Email presensi terkirim ke ${result.registration.employeeName}`);
      setTimeout(() => setNotificationToast(null), 4000);
    }

    setInputQr('');
  };

  const selectedTraining = trainings.find(t => t.id === selectedTrainingId);
  const trainingRegistrations = registrations.filter(r => r.trainingId === selectedTrainingId);
  const checkedInList = trainingRegistrations.filter(r => r.attendanceStatus === 'Hadir');

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {notificationToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom duration-300">
          <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <Send className="w-4 h-4 animate-bounce" />
          </div>
          <span className="text-xs font-semibold">{notificationToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Gate Gate Scanner Ready
              </span>
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-[11px] font-bold uppercase tracking-wider">
                Presensi QR Pintu Masuk
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Pemindai QR & Validation Gate
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
              Pindai QR Tiket Peserta di pintu masuk untuk validasi presensi otomatis, verifikasi identitas, dan pengiriman notifikasi WhatsApp & Email instan.
            </p>
          </div>

          {/* Quick Door Selector */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 min-w-[280px]">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <DoorOpen className="w-3.5 h-3.5 text-indigo-400" /> Pilih Ruangan / Pelatihan Aktif:
            </label>
            <select
              value={selectedTrainingId}
              onChange={(e) => {
                setSelectedTrainingId(e.target.value);
                setLastScanResult(null);
              }}
              className="w-full bg-slate-900/80 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {trainings.map(t => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.location})
                </option>
              ))}
            </select>
            {selectedTraining && (
              <div className="mt-2 text-[11px] text-slate-300 flex justify-between font-medium">
                <span>Total Peserta: {trainingRegistrations.length}</span>
                <span className="text-emerald-400 font-bold">Hadir: {checkedInList.length}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Bento Grid: Camera Viewfinder + Verification Result */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: QR Viewfinder & Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Kamera Pemindai Pintu</h3>
                  <p className="text-xs text-slate-500">Arahkan QR Tiket Peserta ke area kotak kamera</p>
                </div>
              </div>

              {/* Viewfinder Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setTorchActive(!torchActive)}
                  title="Flashlight"
                  className={`p-2 rounded-xl text-xs font-bold transition ${
                    torchActive ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  title="Suara Audio Gate"
                  className={`p-2 rounded-xl text-xs font-bold transition ${
                    soundEnabled ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsScanningActive(!isScanningActive)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    isScanningActive ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {isScanningActive ? 'Scanner Aktif' : 'Scanner Paused'}
                </button>
              </div>
            </div>

            {/* Viewfinder Window Canvas Simulator */}
            <div className="relative rounded-2xl bg-slate-950 overflow-hidden border-2 border-slate-800 shadow-inner aspect-video sm:aspect-[16/10] flex items-center justify-center">
              {/* Background Camera Feed Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
              
              {/* Simulated Camera Video Lens Graphic */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Camera className="w-48 h-48 text-indigo-400" />
              </div>

              {/* Scanning Target Box */}
              <div className={`relative w-56 h-56 sm:w-64 sm:h-64 border-2 transition-all rounded-2xl flex flex-col items-center justify-between p-3 ${
                lastScanResult?.audioStatus === 'success'
                  ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]'
                  : lastScanResult?.audioStatus === 'warning'
                  ? 'border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.3)]'
                  : lastScanResult?.audioStatus === 'error'
                  ? 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]'
                  : 'border-indigo-500/80 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
              }`}>
                {/* Frame Corner Accents */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-indigo-500 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-indigo-500 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-indigo-500 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-indigo-500 rounded-br-lg" />

                {/* Animated Laser Scanning Beam */}
                {isScanningActive && (
                  <div className="absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#ef4444] animate-[bounce_2s_infinite]" />
                )}

                {/* Center Target Icon */}
                <div className="my-auto opacity-30 text-white flex flex-col items-center gap-2">
                  <QrCode className="w-16 h-16 animate-pulse" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-200">Arahkan Kode QR Ke Sini</span>
                </div>
              </div>

              {/* Live Overlay Status */}
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-lg border border-slate-700 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isScanningActive ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`} />
                <span>{isScanningActive ? 'LIVE GATE CAMERA' : 'STANDBY'}</span>
              </div>

              {torchActive && (
                <div className="absolute top-3 right-3 bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-amber-300" /> TORCH ON
                </div>
              )}
            </div>

            {/* Manual QR Input & Test Triggers */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                <span>Atau Input Manual ID Tiket / NIP Peserta:</span>
                <span className="text-[11px] text-slate-400 font-normal">Contoh: REG-8821 atau NIP</span>
              </label>

              <form onSubmit={(e) => { e.preventDefault(); handleScanCode(inputQr); }} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={inputQr}
                    onChange={(e) => setInputQr(e.target.value)}
                    placeholder="Masukkan ID Tiket (misal: reg-12345) atau NIP..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-200 transition flex items-center gap-1.5 shrink-0"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Scan Sekarang</span>
                </button>
              </form>

              {/* Simulated 1-Click Scan Presets for Testing */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                  ⚡ Simulai 1-Click Scan Peserta Terdaftar (Uji Coba Gate):
                </span>
                <div className="flex flex-wrap gap-2">
                  {trainingRegistrations.slice(0, 5).map((reg) => (
                    <button
                      key={reg.id}
                      onClick={() => handleScanCode(reg.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 border ${
                        reg.attendanceStatus === 'Hadir'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold text-indigo-600">{reg.id.toUpperCase()}</span>
                      <span>({reg.employeeName.split(' ')[0]})</span>
                      {reg.attendanceStatus === 'Hadir' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                    </button>
                  ))}
                  {trainingRegistrations.length === 0 && (
                    <span className="text-xs text-slate-400 italic">Belum ada peserta terdaftar untuk pelatihan ini.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Scan Result Card & Realtime Gate Badge (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Status Verifikasi Gate</h3>
                    <p className="text-xs text-slate-500">Hasil konfirmasi presensi masuk terbaru</p>
                  </div>
                </div>
                {lastScanResult?.timestamp && (
                  <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {lastScanResult.timestamp}
                  </span>
                )}
              </div>

              {/* Scan Result Card Display */}
              {lastScanResult ? (
                <div className={`p-5 rounded-2xl border transition-all space-y-4 ${
                  lastScanResult.audioStatus === 'success'
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : lastScanResult.audioStatus === 'warning'
                    ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                    : 'bg-rose-50/80 border-rose-200 text-rose-950'
                }`}>
                  {/* Status Badge Header */}
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl text-white ${
                      lastScanResult.audioStatus === 'success'
                        ? 'bg-emerald-600 shadow-md shadow-emerald-200'
                        : lastScanResult.audioStatus === 'warning'
                        ? 'bg-amber-500 shadow-md shadow-amber-200'
                        : 'bg-rose-600 shadow-md shadow-rose-200'
                    }`}>
                      {lastScanResult.audioStatus === 'success' ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : lastScanResult.audioStatus === 'warning' ? (
                        <AlertTriangle className="w-6 h-6" />
                      ) : (
                        <XCircle className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-base leading-tight">
                        {lastScanResult.audioStatus === 'success'
                          ? 'PRESENSI BERHASIL'
                          : lastScanResult.audioStatus === 'warning'
                          ? 'SUDAH PRESENSI'
                          : 'VERIFIKASI GAGAL'}
                      </h4>
                      <p className="text-xs font-semibold opacity-90 mt-0.5">
                        {lastScanResult.message}
                      </p>
                    </div>
                  </div>

                  {/* Participant Profile Card Details */}
                  {lastScanResult.registration && (
                    <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-3 shadow-xs">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                        <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-lg shadow-sm">
                          {lastScanResult.registration.employeeName.charAt(0)}
                        </div>
                        <div>
                          <h5 className="font-bold text-slate-900 text-sm">{lastScanResult.registration.employeeName}</h5>
                          <p className="text-xs font-medium text-slate-500">NIP: {lastScanResult.registration.employeeNip}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md uppercase">
                            {lastScanResult.registration.department}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-50 p-2 rounded-lg">
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">ID Tiket</span>
                          <span className="font-bold text-indigo-600">{lastScanResult.registration.id.toUpperCase()}</span>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg">
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">Waktu Masuk</span>
                          <span className="font-bold text-slate-800">{lastScanResult.registration.checkInTime || 'Baru saja'}</span>
                        </div>
                      </div>

                      {/* Automated Notification Confirmation */}
                      <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2 text-[11px] font-semibold text-emerald-800">
                        <Smartphone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Notifikasi WhatsApp & Email presensi terkirim otomatis ke <b>{lastScanResult.registration.phone}</b></span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-3 my-auto">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 mx-auto flex items-center justify-center">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider">Menunggu Pindaian QR</h4>
                    <p className="text-xs text-slate-400 mt-1">Arahkan QR Tiket Peserta atau masukkan ID Tiket di sebelah kiri untuk melihat verifikasi.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Gate Stats Counter */}
            <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-600 rounded-xl text-white">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Kehadiran Pintu Masuk</span>
                  <span className="text-xs font-bold text-slate-200">
                    {selectedTraining?.title.slice(0, 24)}...
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-emerald-400">{checkedInList.length} / {trainingRegistrations.length}</span>
                <span className="text-[10px] font-bold text-slate-400 block">
                  {trainingRegistrations.length > 0 ? Math.round((checkedInList.length / trainingRegistrations.length) * 100) : 0}% Hadir
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Gate Live Activity Log Stream */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-100 text-slate-700 rounded-xl">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Riwayat Presensi Gate Pintu Masuk</h3>
              <p className="text-xs text-slate-500">Daftar kehadiran real-time peserta pelatihan yang dipilih</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Total Hadir: <strong className="text-emerald-600">{checkedInList.length} Peserta</strong></span>
          </div>
        </div>

        {checkedInList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3">Waktu Gate</th>
                  <th className="py-2.5 px-3">ID Tiket</th>
                  <th className="py-2.5 px-3">Peserta</th>
                  <th className="py-2.5 px-3">NIP / Departemen</th>
                  <th className="py-2.5 px-3">Kontak WA / Email</th>
                  <th className="py-2.5 px-3">Notifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {checkedInList.map((reg) => (
                  <tr key={reg.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-2.5 px-3 font-bold text-emerald-700 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" />
                      {reg.checkInTime || '08:52 WIB'}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-indigo-600 uppercase">{reg.id}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{reg.employeeName}</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {reg.employeeNip} <span className="text-slate-400">•</span> {reg.department}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{reg.phone}</td>
                    <td className="py-2.5 px-3">
                      <button
                        onClick={async () => {
                          const res = await sendNotification({
                            registrationId: reg.id,
                            channel: 'Both',
                            type: 'Attendance_Success'
                          });
                          if (res.whatsappUrl) {
                            window.open(res.whatsappUrl, '_blank');
                          }
                          setNotificationToast(`📱 WA & Email dikirim ke ${reg.employeeName}`);
                          setTimeout(() => setNotificationToast(null), 3000);
                        }}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg font-bold text-[11px] border border-emerald-200 transition flex items-center gap-1"
                      >
                        <MessageSquare className="w-3 h-3 text-emerald-600" />
                        <span>Kirim Ulang WA</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 text-xs">
            Belum ada peserta yang presensi di pintu masuk untuk pelatihan ini hari ini.
          </div>
        )}
      </div>
    </div>
  );
};
