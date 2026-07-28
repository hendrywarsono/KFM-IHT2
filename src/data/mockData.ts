import { TrainingSession, Registration, Speaker } from '../types';

export const INITIAL_SPEAKERS: Speaker[] = [
  {
    id: 'spk-1',
    name: 'Dr. Bambang Sugiarto, M.M.',
    title: 'Senior Executive Leadership Coach',
    organization: 'PT Excellence Leadership Indonesia',
    email: 'bambang.sugiarto@excellence.co.id',
    expertise: ['Leadership', 'Strategic Thinking', 'Change Management'],
    isExternal: true,
  },
  {
    id: 'spk-2',
    name: 'Anisa Rahmawati, S.T., M.Kom.',
    title: 'Head of IT Infrastructure & Cyber Security',
    organization: 'Internal Tech Division',
    email: 'anisa.rahma@company.com',
    expertise: ['Cyber Security', 'Cloud Infrastructure', 'ISO 27001'],
    isExternal: false,
  },
  {
    id: 'spk-3',
    name: 'Deni Kurniawan, SE, CFP',
    title: 'Financial Planning & Risk Consultant',
    organization: 'Finance Lead Academy',
    email: 'deni.k@financelead.com',
    expertise: ['Corporate Budgeting', 'Financial Risk', 'Taxation'],
    isExternal: true,
  },
  {
    id: 'spk-4',
    name: 'Maya Putri, M.Psi.',
    title: 'People & Culture Manager',
    organization: 'Internal HR Division',
    email: 'maya.putri@company.com',
    expertise: ['Communication', 'Emotional Intelligence', 'Service Excellence'],
    isExternal: false,
  },
  {
    id: 'spk-5',
    name: 'Ir. Hendra Wijaya, CSP',
    title: 'Lead Auditor & K3 Expert',
    organization: 'Internal Quality & EHS Dept',
    email: 'hendra.w@company.com',
    expertise: ['K3 Lingkungan Kerja', 'ISO 9001:2015', 'Risk Assessment'],
    isExternal: false,
  }
];

export const INITIAL_TRAININGS: TrainingSession[] = [
  {
    id: 'trn-101',
    title: 'Effective Leadership & Strategic Decision Making 2026',
    description: 'Pelatihan intensif pengembangan kemampuan kepemimpinan, manajemen konflik tim, serta pembuatan keputusan strategis berbasis data untuk Supervisor dan Manager.',
    category: 'Leadership & Management',
    speakerId: 'spk-1',
    speakerName: 'Dr. Bambang Sugiarto, M.M.',
    speakerTitle: 'Senior Executive Leadership Coach',
    speakerOrganization: 'PT Excellence Leadership Indonesia',
    isExternalSpeaker: true,
    startDate: '2026-08-05',
    endDate: '2026-08-05',
    startTime: '08:30',
    endTime: '16:30',
    durationHours: 8,
    location: 'Auditorium Gd. Utama Lt. 3',
    isOnline: false,
    quota: 30,
    registeredCount: 26,
    status: 'Upcoming',
    targetAudience: 'Manager, Assistant Manager, dan Supervisor All Division',
    prerequisites: 'Memiliki pengalaman memimpin tim minimal 1 tahun.',
    materialUrl: 'https://drive.google.com/training-leadership-2026',
    learningObjectives: [
      'Memahami gaya kepemimpinan situasional',
      'Menguasai teknik negosiasi dan resolusi konflik',
      'Mampu mengeksekusi rencana strategis divisi'
    ],
    syllabus: [
      { time: '08:30 - 10:00', topic: 'Modern Leadership Mindset & Self Awareness', activity: 'Paparan & Asesmen Mandiri' },
      { time: '10:15 - 12:00', topic: 'Strategic Thinking & Problem Solving Tools', activity: 'Studi Kasus Kelompok' },
      { time: '13:00 - 15:00', topic: 'People Empowerment & Performance Feedback', activity: 'Roleplay Coaching' },
      { time: '15:15 - 16:30', topic: 'Personal Leadership Action Plan', activity: 'Presentasi Group' }
    ],
    createdAt: '2026-07-15T09:00:00.000Z'
  },
  {
    id: 'trn-102',
    title: 'Cyber Security Awareness & Data Protection Essentials',
    description: 'Pelatihan wajib keamanan informasi dan perlindungan data sensitif perusahaan untuk mencegah phishing, malware, serta kebocoran data operasional.',
    category: 'Technical & IT',
    speakerId: 'spk-2',
    speakerName: 'Anisa Rahmawati, S.T., M.Kom.',
    speakerTitle: 'Head of IT Infrastructure & Cyber Security',
    speakerOrganization: 'Internal Tech Division',
    isExternalSpeaker: false,
    startDate: '2026-08-12',
    endDate: '2026-08-12',
    startTime: '09:00',
    endTime: '12:00',
    durationHours: 3,
    location: 'MS Teams Live Event (Online)',
    isOnline: true,
    meetingLink: 'https://teams.microsoft.com/l/meetup-join/cybersecurity-awareness-2026',
    quota: 100,
    registeredCount: 88,
    status: 'Upcoming',
    targetAudience: 'Seluruh Karyawan & Staf Operasional',
    materialUrl: 'https://company.internal/docs/cybersecurity-guide.pdf',
    learningObjectives: [
      'Mengenali ciri ancaman phishing dan social engineering',
      'Menerapkan praktik terbaik password & MFA',
      'Memahami mekanisme pelaporan insiden keamanan IT'
    ],
    syllabus: [
      { time: '09:00 - 09:45', topic: 'Ancaman Keamanan Siber Terkini di Industri', activity: 'Paparan Visi IT' },
      { time: '09:45 - 10:45', topic: 'Simulasi Phishing & Penanganan Kejadian', activity: 'Demo Interaktif' },
      { time: '11:00 - 12:00', topic: 'Prosedur Privasi Data PDP Act 2026', activity: 'Tanya Jawab & QnA' }
    ],
    createdAt: '2026-07-20T10:00:00.000Z'
  },
  {
    id: 'trn-103',
    title: 'Penerapan Sistem Manajemen K3 & ISO 45001:2018',
    description: 'Sosialisasi dan pelatihan standar Kesehatan, Keselamatan Kerja, dan Lingkungan (K3L) dalam operasional kerja harian guna mencapai Zero Accident.',
    category: 'Compliance & Quality (K3/ISO)',
    speakerId: 'spk-5',
    speakerName: 'Ir. Hendra Wijaya, CSP',
    speakerTitle: 'Lead Auditor & K3 Expert',
    speakerOrganization: 'Internal Quality & EHS Dept',
    isExternalSpeaker: false,
    startDate: '2026-07-18',
    endDate: '2026-07-18',
    startTime: '09:00',
    endTime: '15:00',
    durationHours: 6,
    location: 'Training Room B - Lt. 2',
    isOnline: false,
    quota: 40,
    registeredCount: 38,
    status: 'Completed',
    targetAudience: 'Petugas K3, Supervisor Pabrik, & Staf Facility Management',
    materialUrl: 'https://company.internal/k3/iso45001-materials.pdf',
    learningObjectives: [
      'Memahami HIRADC (Hazard Identification & Risk Assessment)',
      'Penanganan kondisi darurat evakuasi gedung',
      'Inspeksi keselamatan kerja mandiri'
    ],
    syllabus: [
      { time: '09:00 - 10:30', topic: 'Dasar Hukum K3 & ISO 45001', activity: 'Presentasi Materi' },
      { time: '10:45 - 12:00', topic: 'Identifikasi Bahaya & Analisis Risiko', activity: 'Workshop Identifikasi' },
      { time: '13:00 - 15:00', topic: 'Simulasi Tanggap Darurat & Fire Drill', activity: 'Praktik Lapangan' }
    ],
    createdAt: '2026-07-01T08:00:00.000Z'
  },
  {
    id: 'trn-104',
    title: 'Customer Service Excellence & Handling Difficult Clients',
    description: 'Strategi pelayanan prima, komunikasi empati, dan resolusi komplain pelanggan dengan standar pelayanan perusahaan tingkat dunia.',
    category: 'Sales & Customer Care',
    speakerId: 'spk-4',
    speakerName: 'Maya Putri, M.Psi.',
    speakerTitle: 'People & Culture Manager',
    speakerOrganization: 'Internal HR Division',
    isExternalSpeaker: false,
    startDate: '2026-07-10',
    endDate: '2026-07-10',
    startTime: '09:00',
    endTime: '16:00',
    durationHours: 7,
    location: 'Ruang Meeting Melati Lt. 1',
    isOnline: false,
    quota: 25,
    registeredCount: 24,
    status: 'Completed',
    targetAudience: 'Tim Customer Support, Sales Frontliner, & Account Executive',
    materialUrl: 'https://company.internal/training/cs-excellence.pdf',
    learningObjectives: [
      'Mengembangkan sikap Service Mindset prima',
      'Mengendalikan emosi saat menghadapi keluhan tajam',
      'Membuat kesepakatan win-win dengan klien'
    ],
    syllabus: [
      { time: '09:00 - 11:30', topic: 'Service Mindset & Active Listening', activity: 'Diskusi Interaktif' },
      { time: '13:00 - 15:00', topic: 'Handling Difficult Conversation Technique', activity: 'Roleplay Pelanggan' },
      { time: '15:15 - 16:00', topic: 'Standard Operating Procedure Complaints', activity: 'Refleksi Group' }
    ],
    createdAt: '2026-06-25T11:00:00.000Z'
  },
  {
    id: 'trn-105',
    title: 'Financial Literacy & Corporate Budgeting for Non-Finance',
    description: 'Pemahaman laporan keuangan, alokasi anggaran operasional, dan efisiensi biaya proyek bagi manajer dan ketua tim operasional non-keuangan.',
    category: 'Finance & Operations',
    speakerId: 'spk-3',
    speakerName: 'Deni Kurniawan, SE, CFP',
    speakerTitle: 'Financial Planning & Risk Consultant',
    speakerOrganization: 'Finance Lead Academy',
    isExternalSpeaker: true,
    startDate: '2026-08-20',
    endDate: '2026-08-20',
    startTime: '09:00',
    endTime: '15:00',
    durationHours: 6,
    location: 'Zoom Meeting Online',
    isOnline: true,
    meetingLink: 'https://zoom.us/j/9876543210-finance-non-finance',
    quota: 50,
    registeredCount: 32,
    status: 'Upcoming',
    targetAudience: 'Manager & Lead Project dari seluruh divisi non-Keuangan',
    materialUrl: 'https://drive.google.com/financial-literacy-2026',
    learningObjectives: [
      'Membaca Laporan Laba Rugi dan Arus Kas Divisi',
      'Menyusun pengajuan OPEX & CAPEX akurat',
      'Menganalisis ROI proyek kerja'
    ],
    syllabus: [
      { time: '09:00 - 10:30', topic: 'Memahami Bahasa Keuangan Perusahaan', activity: 'Paparan Kasus' },
      { time: '10:45 - 12:00', topic: 'Penyusunan Anggaran Harian & Bulanan', activity: 'Latihan Spreadsheet' },
      { time: '13:00 - 15:00', topic: 'Cost Control & ROI Calculation', activity: 'Studi Kasus Proyek' }
    ],
    createdAt: '2026-07-22T14:00:00.000Z'
  }
];

export const INITIAL_REGISTRATIONS: Registration[] = [
  // Participants for trn-101 (Leadership)
  {
    id: 'reg-1',
    trainingId: 'trn-101',
    trainingTitle: 'Effective Leadership & Strategic Decision Making 2026',
    employeeNip: 'EMP-2021001',
    employeeName: 'Ahmad Fauzi',
    department: 'Human Resources',
    email: 'ahmad.fauzi@company.com',
    phone: '081234567890',
    registrationDate: '2026-07-16T08:30:00.000Z',
    attendanceStatus: 'Belum Presensi'
  },
  {
    id: 'reg-2',
    trainingId: 'trn-101',
    trainingTitle: 'Effective Leadership & Strategic Decision Making 2026',
    employeeNip: 'EMP-2020042',
    employeeName: 'Rina Wijaya',
    department: 'Information Technology',
    email: 'rina.wijaya@company.com',
    phone: '081298765432',
    registrationDate: '2026-07-16T09:15:00.000Z',
    attendanceStatus: 'Belum Presensi'
  },
  {
    id: 'reg-3',
    trainingId: 'trn-101',
    trainingTitle: 'Effective Leadership & Strategic Decision Making 2026',
    employeeNip: 'EMP-2019015',
    employeeName: 'Budi Santoso',
    department: 'Operations',
    email: 'budi.santoso@company.com',
    phone: '081311223344',
    registrationDate: '2026-07-17T11:00:00.000Z',
    attendanceStatus: 'Belum Presensi'
  },
  {
    id: 'reg-4',
    trainingId: 'trn-101',
    trainingTitle: 'Effective Leadership & Strategic Decision Making 2026',
    employeeNip: 'EMP-2022088',
    employeeName: 'Dewi Lestari',
    department: 'Finance & Accounting',
    email: 'dewi.lestari@company.com',
    phone: '081566778899',
    registrationDate: '2026-07-18T14:20:00.000Z',
    attendanceStatus: 'Belum Presensi'
  },

  // Completed Training trn-103 (K3) Registrations & Scores
  {
    id: 'reg-5',
    trainingId: 'trn-103',
    trainingTitle: 'Penerapan Sistem Manajemen K3 & ISO 45001:2018',
    employeeNip: 'EMP-2018003',
    employeeName: 'Eko Prasetyo',
    department: 'Operations',
    email: 'eko.prasetyo@company.com',
    phone: '081722334455',
    registrationDate: '2026-07-02T10:00:00.000Z',
    attendanceStatus: 'Hadir',
    postTestScore: 92,
    rating: 5,
    feedback: 'Pelatihan K3 yang sangat komprehensif dan instruktur sangat menguasai lapangan.',
    certificateNumber: 'CERT/K3/2026/07/001'
  },
  {
    id: 'reg-6',
    trainingId: 'trn-103',
    trainingTitle: 'Penerapan Sistem Manajemen K3 & ISO 45001:2018',
    employeeNip: 'EMP-2021055',
    employeeName: 'Siti Aminah',
    department: 'General Affairs',
    email: 'siti.aminah@company.com',
    phone: '081833445566',
    registrationDate: '2026-07-03T11:30:00.000Z',
    attendanceStatus: 'Hadir',
    postTestScore: 88,
    rating: 5,
    feedback: 'Simulasi evakuasi kebakaran sangat bermanfaat untuk kesiapan tim GA gedung.',
    certificateNumber: 'CERT/K3/2026/07/002'
  },
  {
    id: 'reg-7',
    trainingId: 'trn-103',
    trainingTitle: 'Penerapan Sistem Manajemen K3 & ISO 45001:2018',
    employeeNip: 'EMP-2023011',
    employeeName: 'Rian Pratama',
    department: 'Operations',
    email: 'rian.pratama@company.com',
    phone: '081944556677',
    registrationDate: '2026-07-04T09:00:00.000Z',
    attendanceStatus: 'Hadir',
    postTestScore: 85,
    rating: 4,
    feedback: 'Sangat praktis dan contoh-contohnya langsung relevan dengan pabrik.',
    certificateNumber: 'CERT/K3/2026/07/003'
  },
  {
    id: 'reg-8',
    trainingId: 'trn-103',
    trainingTitle: 'Penerapan Sistem Manajemen K3 & ISO 45001:2018',
    employeeNip: 'EMP-2020099',
    employeeName: 'Hendra Gunawan',
    department: 'Supply Chain',
    email: 'hendra.gunawan@company.com',
    phone: '081155667788',
    registrationDate: '2026-07-05T13:10:00.000Z',
    attendanceStatus: 'Izin',
    notes: 'Sedang tugas inspeksi mendadak ke Gudang Cabang'
  },

  // Completed Training trn-104 (Customer Service) Registrations & Scores
  {
    id: 'reg-9',
    trainingId: 'trn-104',
    trainingTitle: 'Customer Service Excellence & Handling Difficult Clients',
    employeeNip: 'EMP-2022014',
    employeeName: 'Nadia Safitri',
    department: 'Sales & Marketing',
    email: 'nadia.safitri@company.com',
    phone: '081266778899',
    registrationDate: '2026-06-26T09:00:00.000Z',
    attendanceStatus: 'Hadir',
    postTestScore: 95,
    rating: 5,
    feedback: 'Materi roleplay melatih rasa percaya diri saat menangani keluhan via telepon.',
    certificateNumber: 'CERT/CS/2026/07/012'
  },
  {
    id: 'reg-10',
    trainingId: 'trn-104',
    trainingTitle: 'Customer Service Excellence & Handling Difficult Clients',
    employeeNip: 'EMP-2021078',
    employeeName: 'Fajar Nugraha',
    department: 'Customer Service',
    email: 'fajar.nugraha@company.com',
    phone: '081377889900',
    registrationDate: '2026-06-27T10:45:00.000Z',
    attendanceStatus: 'Hadir',
    postTestScore: 90,
    rating: 4,
    feedback: 'Sangat berguna untuk menyusun script penanganan komplain harian.',
    certificateNumber: 'CERT/CS/2026/07/013'
  }
];

export const DEPARTMENTS = [
  'Human Resources',
  'Information Technology',
  'Operations',
  'Finance & Accounting',
  'Sales & Marketing',
  'Customer Service',
  'General Affairs',
  'Supply Chain & Logistics',
  'Quality & Compliance'
];
