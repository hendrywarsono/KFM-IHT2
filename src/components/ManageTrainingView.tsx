import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { TrainingSession, TrainingCategory, Speaker, SyllabusItem } from '../types';
import { 
  PlusCircle, 
  Sparkles, 
  Trash2, 
  Edit3, 
  UserPlus, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle,
  X,
  FileText
} from 'lucide-react';

export const ManageTrainingView: React.FC = () => {
  const { 
    trainings, 
    speakers, 
    addTraining, 
    updateTraining, 
    deleteTraining, 
    addSpeaker, 
    generateAISyllabus,
    setActiveTab
  } = useTraining();

  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TrainingCategory>('Leadership & Management');
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string>(speakers[0]?.id || '');
  const [startDate, setStartDate] = useState('2026-08-15');
  const [endDate, setEndDate] = useState('2026-08-15');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('16:00');
  const [durationHours, setDurationHours] = useState(7);
  const [isOnline, setIsOnline] = useState(false);
  const [location, setLocation] = useState('Ruang Training A Lt. 2');
  const [meetingLink, setMeetingLink] = useState('');
  const [quota, setQuota] = useState(30);
  const [targetAudience, setTargetAudience] = useState('Karyawan All Division');
  const [prerequisites, setPrerequisites] = useState('Pemahaman harian tugas divisi');
  const [description, setDescription] = useState('');
  const [learningObjectives, setLearningObjectives] = useState<string[]>(['Memahami konsep dasar', 'Praktik studi kasus']);
  const [syllabus, setSyllabus] = useState<SyllabusItem[]>([
    { time: '09:00 - 10:30', topic: 'Modul 1: Konsep Dasar', activity: 'Paparan & QnA' },
    { time: '10:45 - 12:00', topic: 'Modul 2: Praktik & Studi Kasus', activity: 'Diskusi Kelompok' }
  ]);

  // UI Helper States
  const [loadingAi, setLoadingAi] = useState(false);
  const [showSpeakerModal, setShowSpeakerModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // New Speaker State
  const [newSpeakerName, setNewSpeakerName] = useState('');
  const [newSpeakerTitle, setNewSpeakerTitle] = useState('');
  const [newSpeakerOrg, setNewSpeakerOrg] = useState('');
  const [newSpeakerEmail, setNewSpeakerEmail] = useState('');
  const [newSpeakerExternal, setNewSpeakerExternal] = useState(true);

  // Trigger Gemini AI Syllabus Generator
  const handleAiAutoFill = async () => {
    if (!title.trim()) {
      alert('Silakan masukkan Judul Training terlebih dahulu.');
      return;
    }
    setLoadingAi(true);
    try {
      const data = await generateAISyllabus(title, targetAudience, category, durationHours);
      if (data) {
        if (data.description) setDescription(data.description);
        if (data.learningObjectives) setLearningObjectives(data.learningObjectives);
        if (data.syllabus) setSyllabus(data.syllabus);
        if (data.prerequisites) setPrerequisites(data.prerequisites);
        setNotification('✨ Deskripsi & Silabus AI berhasil dihasilkan!');
        setTimeout(() => setNotification(null), 4000);
      }
    } catch (err) {
      alert('Gagal menghasilkan AI syllabus.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAddSpeakerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpeakerName.trim()) return;

    const created = addSpeaker({
      name: newSpeakerName,
      title: newSpeakerTitle || 'Instruktur Professional',
      organization: newSpeakerOrg || 'Corporate Trainer',
      email: newSpeakerEmail || 'trainer@company.com',
      expertise: [category],
      isExternal: newSpeakerExternal
    });

    setSelectedSpeakerId(created.id);
    setShowSpeakerModal(false);
    setNewSpeakerName('');
    setNewSpeakerTitle('');
    setNewSpeakerOrg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Judul training wajib diisi.');
      return;
    }

    const speakerObj = speakers.find(s => s.id === selectedSpeakerId) || speakers[0];

    const trainingData = {
      title,
      description: description || `Pelatihan ${title} untuk karyawan perusahaan.`,
      category,
      speakerId: speakerObj.id,
      speakerName: speakerObj.name,
      speakerTitle: speakerObj.title,
      speakerOrganization: speakerObj.organization,
      isExternalSpeaker: speakerObj.isExternal,
      startDate,
      endDate,
      startTime,
      endTime,
      durationHours: Number(durationHours),
      location: isOnline ? (meetingLink || 'Zoom Meeting Online') : location,
      isOnline,
      meetingLink: isOnline ? meetingLink : undefined,
      quota: Number(quota),
      status: 'Upcoming' as const,
      targetAudience,
      prerequisites,
      learningObjectives,
      syllabus
    };

    if (editingId) {
      updateTraining(editingId, trainingData);
      setNotification('Jadwal training berhasil diperbarui.');
      setEditingId(null);
    } else {
      addTraining(trainingData);
      setNotification('Jadwal training baru berhasil ditambahkan!');
    }

    // Reset Form
    resetForm();
    setTimeout(() => setNotification(null), 4000);
  };

  const startEdit = (t: TrainingSession) => {
    setEditingId(t.id);
    setTitle(t.title);
    setCategory(t.category);
    setSelectedSpeakerId(t.speakerId);
    setStartDate(t.startDate);
    setEndDate(t.endDate);
    setStartTime(t.startTime);
    setEndTime(t.endTime);
    setDurationHours(t.durationHours);
    setIsOnline(t.isOnline);
    setLocation(t.location);
    setMeetingLink(t.meetingLink || '');
    setQuota(t.quota);
    setTargetAudience(t.targetAudience);
    setPrerequisites(t.prerequisites || '');
    setDescription(t.description);
    setLearningObjectives(t.learningObjectives || []);
    setSyllabus(t.syllabus || []);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setQuota(30);
    setLocation('Ruang Training A Lt. 2');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner - Bento Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Penginputan & Manajemen Training</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Buat jadwal pelatihan baru, tentukan pembicara, kuota, serta silabus</p>
        </div>

        {notification && (
          <div className="bg-emerald-50 text-emerald-800 text-xs font-bold px-4 py-2.5 rounded-2xl border border-emerald-200 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {notification}
          </div>
        )}
      </div>

      {/* Main Form Box - Bento Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
            {editingId ? 'Edit Jadwal Pelatihan' : 'Form Buat Pelatihan Baru'}
          </h2>

          <button
            type="button"
            onClick={handleAiAutoFill}
            disabled={loadingAi}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 transition disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>{loadingAi ? 'Menulis Silabus...' : 'Bantu Tulis Silabus (AI Gemini)'}</span>
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          {/* Row 1: Title & Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Judul Training <span className="text-rose-500">*</span></label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Cybersecurity Awareness & Data Protection Essentials"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Kategori Pelatihan <span className="text-rose-500">*</span></label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TrainingCategory)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="Leadership & Management">Leadership & Management</option>
                <option value="Technical & IT">Technical & IT</option>
                <option value="Soft Skills & Communication">Soft Skills & Communication</option>
                <option value="Compliance & Quality (K3/ISO)">Compliance & Quality (K3/ISO)</option>
                <option value="Finance & Operations">Finance & Operations</option>
                <option value="Sales & Customer Care">Sales & Customer Care</option>
              </select>
            </div>
          </div>

          {/* Row 2: Speaker Selection */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Pembicara / Instruktur <span className="text-rose-500">*</span></label>
              <button
                type="button"
                onClick={() => setShowSpeakerModal(true)}
                className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" /> + Tambah Pembicara Baru
              </button>
            </div>

            <select
              value={selectedSpeakerId}
              onChange={(e) => setSelectedSpeakerId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {speakers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.title} - {s.organization}) {s.isExternal ? '[Eksternal]' : '[Internal]'}
                </option>
              ))}
            </select>
          </div>

          {/* Row 3: Dates, Time, Duration & Quota */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tanggal</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setEndDate(e.target.value);
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Jam Mulai</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Jam Selesai</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Durasi (Jam)</label>
              <input
                type="number"
                min="1"
                max="40"
                value={durationHours}
                onChange={(e) => setDurationHours(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5 col-span-2 md:col-span-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Kuota Peserta</label>
              <input
                type="number"
                min="5"
                max="500"
                value={quota}
                onChange={(e) => setQuota(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Row 4: Mode & Location */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Metode Pelaksanaan</label>
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="mode"
                    checked={!isOnline}
                    onChange={() => setIsOnline(false)}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  Tatap Muka (Luring)
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="mode"
                    checked={isOnline}
                    onChange={() => setIsOnline(true)}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  Online (Zoom/Teams)
                </label>
              </div>
            </div>

            {!isOnline ? (
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Ruangan / Tempat</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Auditorium Utama Lt. 3"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ) : (
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Link Telekonferensi</label>
                <input
                  type="text"
                  value={meetingLink}
                  onChange={(e) => setMeetingLink(e.target.value)}
                  placeholder="https://zoom.us/j/123456789"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}
          </div>

          {/* Row 5: Target Audience & Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Target Peserta</label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="Contoh: Manager, Supervisor & Lead All Division"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Persyaratan Awal</label>
              <input
                type="text"
                value={prerequisites}
                onChange={(e) => setPrerequisites(e.target.value)}
                placeholder="Contoh: Membawa laptop & menguasai Excel dasar"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Description Textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Deskripsi Ringkas Pelatihan</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan gambaran umum dan manfaat pelatihan ini..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Batal Edit
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 transition"
            >
              {editingId ? 'Simpan Perubahan' : 'Simpan & Publikasikan Jadwal Training'}
            </button>
          </div>
        </form>
      </div>

      {/* List of Managed Trainings - Bento Table Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
          Daftar Seluruh Jadwal Training Ditambahkan
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-3">Judul & Kategori</th>
                <th className="py-3 px-3">Pembicara</th>
                <th className="py-3 px-3">Waktu & Lokasi</th>
                <th className="py-3 px-3">Kuota</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {trainings.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-3 max-w-xs">
                    <div className="font-bold text-slate-900 line-clamp-1">{t.title}</div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full inline-block mt-0.5">
                      {t.category}
                    </span>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{t.speakerName}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{t.speakerOrganization}</div>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-800">{t.startDate}</div>
                    <div className="text-[10px] text-slate-500 font-medium">{t.startTime} WIB ({t.isOnline ? 'Online' : 'Luring'})</div>
                  </td>

                  <td className="py-3 px-3 font-bold text-indigo-600">
                    {t.registeredCount} / {t.quota}
                  </td>

                  <td className="py-3 px-3">
                    <select
                      value={t.status}
                      onChange={(e) => updateTraining(t.id, { status: e.target.value as any })}
                      className="bg-slate-100 border border-slate-200 text-[11px] font-bold rounded-xl px-2.5 py-1 focus:ring-1 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="py-3 px-3 text-right space-x-1">
                    <button
                      onClick={() => startEdit(t)}
                      className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-xl transition"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Hapus pelatihan "${t.title}"?`)) {
                          deleteTraining(t.id);
                        }
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-xl transition"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Speaker Modal */}
      {showSpeakerModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Tambah Pembicara / Instruktur Baru</h3>
              <button onClick={() => setShowSpeakerModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSpeakerSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={newSpeakerName}
                  onChange={(e) => setNewSpeakerName(e.target.value)}
                  placeholder="Dr. Ir. Budi Santoso, M.M."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Jabatan / Keahlian</label>
                <input
                  type="text"
                  value={newSpeakerTitle}
                  onChange={(e) => setNewSpeakerTitle(e.target.value)}
                  placeholder="Senior Agile Coach"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Organisasi / Institusi</label>
                <input
                  type="text"
                  value={newSpeakerOrg}
                  onChange={(e) => setNewSpeakerOrg(e.target.value)}
                  placeholder="PT Consulting Group Indonesia"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="ext"
                  checked={newSpeakerExternal}
                  onChange={(e) => setNewSpeakerExternal(e.target.checked)}
                />
                <label htmlFor="ext" className="text-xs font-medium text-slate-700">Pembicara Eksternal (Luar Perusahaan)</label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowSpeakerModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-sm"
                >
                  Simpan Pembicara
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
