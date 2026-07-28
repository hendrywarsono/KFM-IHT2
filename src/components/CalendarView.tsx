import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { TrainingSession, TrainingCategory } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  List, 
  Clock, 
  MapPin, 
  User, 
  Video, 
  Users, 
  CheckCircle2, 
  Filter,
  X,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { trainings, setActiveTab } = useTraining();

  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 7, 1)); // Default Aug 2026
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedTraining, setSelectedTraining] = useState<TrainingSession | null>(null);

  // Month navigation
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNamesIndonesian = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Filtered trainings
  const filteredTrainings = trainings.filter(t => {
    const matchCategory = selectedCategory === 'ALL' || t.category === selectedCategory;
    const matchStatus = selectedStatus === 'ALL' || t.status === selectedStatus;
    return matchCategory && matchStatus;
  });

  // Calendar days grid calculations
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sunday
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const daysGrid: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    daysGrid.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    daysGrid.push(day);
  }

  // Get trainings for a specific day cell
  const getTrainingsForDay = (day: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;

    return filteredTrainings.filter(t => t.startDate === dateStr);
  };

  const categoryColors: Record<string, string> = {
    'Leadership & Management': 'bg-blue-600 text-white',
    'Technical & IT': 'bg-purple-600 text-white',
    'Soft Skills & Communication': 'bg-pink-600 text-white',
    'Compliance & Quality (K3/ISO)': 'bg-emerald-600 text-white',
    'Finance & Operations': 'bg-amber-600 text-white',
    'Sales & Customer Care': 'bg-cyan-600 text-white'
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Controls - Bento Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Kalender Training</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Jadwal pelaksanaan inhouse training karyawan</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition ${
                viewMode === 'calendar' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Kalender</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition ${
                viewMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Daftar</span>
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3.5 py-2 font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="ALL">Semua Kategori</option>
              <option value="Leadership & Management">Leadership & Management</option>
              <option value="Technical & IT">Technical & IT</option>
              <option value="Soft Skills & Communication">Soft Skills & Communication</option>
              <option value="Compliance & Quality (K3/ISO)">Compliance & Quality (K3/ISO)</option>
              <option value="Finance & Operations">Finance & Operations</option>
              <option value="Sales & Customer Care">Sales & Customer Care</option>
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3.5 py-2 font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="ALL">Semua Status</option>
            <option value="Upcoming">Akan Datang (Upcoming)</option>
            <option value="Completed">Selesai (Completed)</option>
            <option value="Cancelled">Dibatalkan</option>
          </select>
        </div>
      </div>

      {/* Calendar Grid View */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Month Navigator Header */}
          <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight">
              {monthNamesIndonesian[currentMonth]} {currentYear}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-slate-800 rounded-xl transition text-slate-300 hover:text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentDate(new Date(2026, 7, 1))}
                className="px-3.5 py-1.5 text-xs font-bold bg-slate-800 hover:bg-slate-700 rounded-xl transition text-slate-200"
              >
                Bulan Ini
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-slate-800 rounded-xl transition text-slate-300 hover:text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Day of Week Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-[10px] font-bold uppercase tracking-wider text-slate-500 py-3">
            <div>Minggu</div>
            <div>Senin</div>
            <div>Selasa</div>
            <div>Rabu</div>
            <div>Kamis</div>
            <div>Jumat</div>
            <div>Sabtu</div>
          </div>

          {/* Calendar Day Cells */}
          <div className="grid grid-cols-7 auto-rows-fr gap-px bg-slate-200">
            {daysGrid.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="bg-slate-50/50 min-h-[110px] p-2"></div>;
              }

              const dayTrainings = getTrainingsForDay(day);
              const isToday = day === 27 && currentMonth === 7 && currentYear === 2026;

              return (
                <div 
                  key={`day-${day}`} 
                  className={`bg-white min-h-[110px] p-2 flex flex-col justify-between hover:bg-slate-50 transition relative ${
                    isToday ? 'ring-2 ring-indigo-500 ring-inset bg-indigo-50/20' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center ${
                      isToday ? 'bg-indigo-600 text-white' : 'text-slate-700'
                    }`}>
                      {day}
                    </span>
                    {dayTrainings.length > 0 && (
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md">
                        {dayTrainings.length} Sesi
                      </span>
                    )}
                  </div>

                  {/* Day Events Stack */}
                  <div className="space-y-1 overflow-y-auto max-h-[85px] no-scrollbar">
                    {dayTrainings.map(t => (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTraining(t)}
                        className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer transition hover:opacity-90 shadow-xs truncate ${
                          categoryColors[t.category] || 'bg-slate-800 text-white'
                        }`}
                        title={`${t.title} (${t.startTime})`}
                      >
                        <div className="font-bold truncate">{t.title}</div>
                        <div className="text-[10px] opacity-90 flex items-center gap-1 font-normal">
                          <span>{t.startTime}</span> • <span>{t.isOnline ? 'Online' : t.location.split(' ')[0]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Schedule List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filteredTrainings.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
              <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">Tidak ada jadwal training ditemukan</h3>
              <p className="text-xs text-slate-500 mt-1">Coba ubah filter kategori atau status.</p>
            </div>
          ) : (
            filteredTrainings.map(t => (
              <div
                key={t.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${categoryColors[t.category]}`}>
                      {t.category}
                    </span>
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                      t.status === 'Upcoming' ? 'bg-amber-100 text-amber-800' :
                      t.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {t.status === 'Upcoming' ? 'Akan Datang' : t.status === 'Completed' ? 'Selesai' : 'Dibatalkan'}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{t.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2 max-w-2xl font-medium">{t.description}</p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <CalendarIcon className="w-4 h-4 text-indigo-600" />
                      {t.startDate} ({t.startTime} - {t.endTime} WIB)
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <User className="w-4 h-4 text-purple-600" />
                      {t.speakerName}
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      {t.isOnline ? <Video className="w-4 h-4 text-purple-600" /> : <MapPin className="w-4 h-4 text-rose-600" />}
                      {t.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Kuota Terisi:</span>
                    <div className="text-base font-bold text-indigo-600">
                      {t.registeredCount} / {t.quota}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedTraining(t)}
                      className="px-4 py-2 text-xs font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-xl transition"
                    >
                      Detail
                    </button>
                    {t.status === 'Upcoming' && (
                      <button
                        onClick={() => setActiveTab('register')}
                        className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition"
                      >
                        Daftar Sekarang
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Detail Training Modal */}
      {selectedTraining && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in duration-200">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${categoryColors[selectedTraining.category]}`}>
                  {selectedTraining.category}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mt-2">{selectedTraining.title}</h2>
              </div>
              <button
                onClick={() => setSelectedTraining(null)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {selectedTraining.description}
            </p>

            {/* Key Metadata Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">Pembicara / Instruktur:</span>
                <p className="font-bold text-slate-900">{selectedTraining.speakerName}</p>
                <p className="text-[11px] text-slate-500">{selectedTraining.speakerTitle} - {selectedTraining.speakerOrganization}</p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">Waktu & Lokasi:</span>
                <p className="font-bold text-slate-900">{selectedTraining.startDate}, {selectedTraining.startTime} - {selectedTraining.endTime} WIB</p>
                <p className="text-[11px] text-slate-500">{selectedTraining.location}</p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">Target Peserta:</span>
                <p className="font-bold text-slate-900">{selectedTraining.targetAudience}</p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">Kuota Pendaftaran:</span>
                <p className="font-bold text-indigo-600">{selectedTraining.registeredCount} / {selectedTraining.quota} Peserta Terdaftar</p>
              </div>
            </div>

            {/* Syllabus Section */}
            {selectedTraining.syllabus && selectedTraining.syllabus.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  Rencana Silabus / Agenda
                </h4>
                <div className="space-y-1.5">
                  {selectedTraining.syllabus.map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 text-xs border border-slate-100">
                      <span className="font-bold text-blue-600 w-28 flex-shrink-0">{s.time}</span>
                      <span className="font-medium text-slate-800 flex-1 px-2">{s.topic}</span>
                      <span className="text-[11px] text-slate-500 italic">{s.activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Online Link or Materials */}
            {selectedTraining.isOnline && selectedTraining.meetingLink && (
              <div className="p-3 bg-purple-50 text-purple-900 rounded-xl text-xs flex items-center justify-between border border-purple-100">
                <span className="font-semibold flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-purple-600" />
                  Link Meeting Online:
                </span>
                <a 
                  href={selectedTraining.meetingLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-bold text-purple-700 underline flex items-center gap-1 hover:text-purple-900"
                >
                  Buka Meeting <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedTraining(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Tutup
              </button>
              {selectedTraining.status === 'Upcoming' && (
                <button
                  onClick={() => {
                    setSelectedTraining(null);
                    setActiveTab('register');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition"
                >
                  Daftarkan Diri Sekarang
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
