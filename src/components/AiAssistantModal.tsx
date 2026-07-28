import React, { useState } from 'react';
import { useTraining } from '../context/TrainingContext';
import { Sparkles, X, BookOpen, Lightbulb, Check, ChevronRight } from 'lucide-react';

export const AiAssistantModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { generateAISyllabus, addTraining, setActiveTab, speakers } = useTraining();

  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState('Leadership & Management');
  const [duration, setDuration] = useState(6);
  const [target, setTarget] = useState('Karyawan & Staff Division');

  const [loading, setLoading] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setGeneratedResult(null);

    const result = await generateAISyllabus(topic, target, category, duration);
    setGeneratedResult(result);
    setLoading(false);
  };

  const handleApplyToForm = () => {
    if (!generatedResult) return;

    const speakerObj = speakers[0];

    addTraining({
      title: topic,
      description: generatedResult.description || `Pelatihan ${topic}`,
      category: category as any,
      speakerId: speakerObj.id,
      speakerName: speakerObj.name,
      speakerTitle: speakerObj.title,
      speakerOrganization: speakerObj.organization,
      isExternalSpeaker: speakerObj.isExternal,
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date().toISOString().slice(0, 10),
      startTime: '09:00',
      endTime: '16:00',
      durationHours: duration,
      location: 'Ruang Training Utama',
      isOnline: false,
      quota: 30,
      status: 'Upcoming',
      targetAudience: target,
      prerequisites: generatedResult.prerequisites || 'Persiapan umum',
      learningObjectives: generatedResult.learningObjectives || [],
      syllabus: generatedResult.syllabus || []
    });

    onClose();
    setActiveTab('manage');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow-sm">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base tracking-tight">Gemini AI Training Generator</h3>
              <p className="text-xs text-slate-500 mt-0.5">Rancang silabus & deskripsi pelatihan otomatis</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Topik / Judul Pelatihan</label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Digital Transformation Strategy for Managers"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none"
              >
                <option value="Leadership & Management">Leadership & Management</option>
                <option value="Technical & IT">Technical & IT</option>
                <option value="Soft Skills & Communication">Soft Skills & Communication</option>
                <option value="Compliance & Quality (K3/ISO)">Compliance & Quality (K3/ISO)</option>
                <option value="Finance & Operations">Finance & Operations</option>
                <option value="Sales & Customer Care">Sales & Customer Care</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Durasi (Jam)</label>
              <input
                type="number"
                min="1"
                max="24"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{loading ? 'Generasi Silabus dengan AI...' : 'Buat Silabus & Modul Otomatis'}</span>
          </button>
        </form>

        {/* AI Result Card */}
        {generatedResult && (
          <div className="bg-indigo-50/70 rounded-2xl p-5 border border-indigo-100 text-xs space-y-3.5 animate-in fade-in">
            <h4 className="font-bold text-indigo-950 flex items-center gap-1.5 text-sm">
              <Lightbulb className="w-4 h-4 text-amber-500" /> Hasil Rekomendasi AI
            </h4>

            <p className="text-slate-700 font-medium leading-relaxed">{generatedResult.description}</p>

            {generatedResult.learningObjectives && (
              <div className="space-y-1.5">
                <span className="font-bold text-slate-900 block uppercase text-[10px] tracking-wider">Tujuan Pembelajaran:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600 font-medium">
                  {generatedResult.learningObjectives.map((o: string, i: number) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </div>
            )}

            {generatedResult.syllabus && (
              <div className="space-y-1.5">
                <span className="font-bold text-slate-900 block uppercase text-[10px] tracking-wider">Rencana Modul/Jam:</span>
                <div className="space-y-1.5">
                  {generatedResult.syllabus.map((s: any, i: number) => (
                    <div key={i} className="bg-white p-2.5 rounded-xl border border-indigo-100/80 flex justify-between shadow-2xs">
                      <span className="font-bold text-indigo-700">{s.time}</span>
                      <span className="font-bold text-slate-800">{s.topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleApplyToForm}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-200 transition flex items-center justify-center gap-1.5 mt-3"
            >
              <Check className="w-4 h-4" />
              <span>Gunakan Silabus Ini & Buat Jadwal Training</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
