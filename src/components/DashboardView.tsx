import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { 
  BarChart, Bar, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, XAxis
} from 'recharts';
import { 
  GraduationCap, 
  Users, 
  Clock, 
  CheckCircle2, 
  Star, 
  Sparkles, 
  Download, 
  Printer, 
  TrendingUp, 
  Building2, 
  Award,
  ChevronRight,
  CalendarCheck
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    trainings, 
    registrations, 
    getDashboardMetrics, 
    getCategoryStats, 
    getDepartmentStats, 
    getMonthlyTrends,
    generateAIReportSummary,
    setActiveTab
  } = useTraining();

  const metrics = getDashboardMetrics();
  const categoryStats = getCategoryStats();
  const departmentStats = getDepartmentStats();
  const monthlyTrends = getMonthlyTrends();

  const [aiReport, setAiReport] = useState<{
    summary: string;
    highlights: string[];
    recommendations: string[];
  } | null>(null);

  const [loadingAi, setLoadingAi] = useState(false);

  const handleGenerateAiReport = async () => {
    setLoadingAi(true);
    const result = await generateAIReportSummary();
    setAiReport(result);
    setLoadingAi(false);
  };

  const exportToCSV = () => {
    const headers = ['ID Training', 'Judul Pelatihan', 'Kategori', 'Pembicara', 'Tanggal', 'Status', 'Jumlah Peserta', 'Durasi (Jam)'];
    const rows = trainings.map(t => [
      t.id,
      `"${t.title.replace(/"/g, '""')}"`,
      `"${t.category}"`,
      `"${t.speakerName}"`,
      t.startDate,
      t.status,
      t.registeredCount,
      t.durationHours
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rekap_Inhouse_Training_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Quick Controls - Bento Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-3 py-1 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 rounded-full uppercase tracking-wider">
              Laporan Analytics HR & L&D
            </span>
            <span className="text-xs text-slate-400 font-semibold">• Periode Tahun 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Dashboard Inhouse Training
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Ringkasan performa pelatihan internal, partisipasi karyawan antar divisi, serta evaluasi kepuasan peserta.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={exportToCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition shadow-xs border border-slate-200"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>Ekspor CSV</span>
          </button>

          <button
            onClick={handlePrintReport}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition shadow-xs border border-slate-200"
          >
            <Printer className="w-4 h-4 text-indigo-600" />
            <span>Cetak PDF</span>
          </button>

          <button
            onClick={handleGenerateAiReport}
            disabled={loadingAi}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 transition disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{loadingAi ? 'Menganalisis...' : 'Analisis AI Executive'}</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Bento Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Metric 1 - Featured Indigo KPI Bento Card */}
        <div className="bg-indigo-600 text-white rounded-3xl p-5 shadow-lg shadow-indigo-200 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Total Training</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/80 text-white flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold">{metrics.totalTrainings}</div>
            <div className="text-[11px] text-indigo-100 mt-1 flex items-center gap-1 font-medium">
              <span className="bg-indigo-700/80 px-1.5 py-0.5 rounded-md font-semibold text-emerald-300">{metrics.completedTrainings} selesai</span>
              <span>• {metrics.upcomingTrainings} jadwal</span>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Peserta</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">{metrics.totalParticipants}</div>
            <div className="text-[11px] font-medium text-slate-500 mt-1">Karyawan terdaftar</div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Jam Pelatihan</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">{metrics.totalHours} <span className="text-xs font-semibold text-slate-400">Jam</span></div>
            <div className="text-[11px] font-medium text-slate-500 mt-1">Selesai terlaksana</div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tingkat Kehadiran</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-emerald-600">{metrics.attendanceRate}%</div>
            <div className="text-[11px] font-medium text-slate-500 mt-1">Presensi aktual/pendaftar</div>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between col-span-2 sm:col-span-1 hover:border-slate-300 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rating Kepuasan</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">{metrics.averageRating} <span className="text-xs font-normal text-slate-400">/ 5.0</span></div>
            <div className="text-[11px] font-medium text-slate-500 mt-1">Berdasarkan ulasan peserta</div>
          </div>
        </div>
      </div>

      {/* AI Executive Report Panel (When Generated) */}
      {aiReport && (
        <div className="bg-white rounded-3xl p-6 border border-indigo-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                Executive AI Report Summary
                <span className="px-2 py-0.5 text-[9px] font-bold bg-indigo-100 text-indigo-700 rounded-full uppercase">Gemini AI</span>
              </h3>
              <p className="text-xs text-slate-500">Analisis Otomatis Performa Pelatihan</p>
            </div>
          </div>

          <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {aiReport.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Capaian Utama (Highlights)
              </h4>
              <ul className="space-y-1.5 text-slate-600 list-disc list-inside font-medium">
                {aiReport.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-600" />
                Rekomendasi Strategis L&D
              </h4>
              <ul className="space-y-1.5 text-slate-600 list-disc list-inside font-medium">
                {aiReport.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Visual Analytics Charts Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend Chart Bento Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
                Tren Pelatihan per Bulan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Jumlah program pelatihan & peserta sepanjang tahun</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded bg-indigo-600"></span> Training
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded bg-indigo-300"></span> Peserta
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '16px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="trainingCount" name="Jumlah Training" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="participantCount" name="Jumlah Peserta" fill="#A5B4FC" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie Chart Bento Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
              Distribusi Kategori
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Proporsi topik pelatihan</p>
          </div>

          <div className="h-52 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="count"
                  nameKey="category"
                >
                  {categoryStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '16px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 text-xs">
            {categoryStats.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-2 truncate text-slate-700 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }}></span>
                  <span className="truncate">{cat.category}</span>
                </span>
                <span className="font-bold text-slate-900 ml-2 bg-slate-100 px-2 py-0.5 rounded-md">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Participation & Recent Trainings Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Department Participation Bento Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
                Partisipasi per Departemen
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Jumlah pendaftaran peserta berdasarkan divisi karyawan</p>
            </div>
            <Building2 className="w-5 h-5 text-slate-400" />
          </div>

          <div className="space-y-3.5">
            {departmentStats.slice(0, 6).map((dept, i) => {
              const maxCount = departmentStats[0]?.participantCount || 1;
              const percent = Math.round((dept.participantCount / maxCount) * 100);

              return (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">{dept.department}</span>
                    <span className="text-slate-500 font-semibold">{dept.participantCount} peserta</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming & Active Training Schedule Preview Bento Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                  <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
                  Agenda Training Mendatang
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Sesi pelatihan terbaru yang akan segera dimulai</p>
              </div>
              <button
                onClick={() => setActiveTab('calendar')}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1"
              >
                Lihat Kalender <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {trainings.filter(t => t.status === 'Upcoming').slice(0, 3).map((t) => (
                <div 
                  key={t.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-indigo-300 transition flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700 rounded-full">
                        {t.category}
                      </span>
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                        <CalendarCheck className="w-3 h-3 text-slate-400" />
                        {t.startDate}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{t.title}</h4>
                    <p className="text-[11px] text-slate-500">Pembicara: {t.speakerName}</p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="text-xs font-bold text-indigo-600">{t.registeredCount} / {t.quota}</div>
                    <div className="text-[10px] text-slate-400">Kuota Terisi</div>
                    <button
                      onClick={() => setActiveTab('register')}
                      className="mt-1 px-3 py-1 text-[10px] font-bold bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition"
                    >
                      Daftar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Butuh menambahkan jadwal baru?</span>
            <button
              onClick={() => setActiveTab('manage')}
              className="font-bold text-indigo-600 hover:underline"
            >
              + Input Training
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
