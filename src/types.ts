export type TrainingStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

export type TrainingCategory = 
  | 'Leadership & Management'
  | 'Technical & IT'
  | 'Soft Skills & Communication'
  | 'Compliance & Quality (K3/ISO)'
  | 'Finance & Operations'
  | 'Sales & Customer Care';

export interface Speaker {
  id: string;
  name: string;
  title: string;
  organization: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  expertise: string[];
  isExternal: boolean;
}

export interface SyllabusItem {
  time: string;
  topic: string;
  activity: string;
}

export interface TrainingSession {
  id: string;
  title: string;
  description: string;
  category: TrainingCategory;
  speakerId: string;
  speakerName: string;
  speakerTitle: string;
  speakerOrganization: string;
  isExternalSpeaker: boolean;
  startDate: string; // ISO string 'YYYY-MM-DD'
  endDate: string;   // ISO string 'YYYY-MM-DD'
  startTime: string; // '09:00'
  endTime: string;   // '16:00'
  durationHours: number;
  location: string;  // e.g., 'Auditorium Gd. A Lt. 3' or 'Zoom Online'
  isOnline: boolean;
  meetingLink?: string;
  quota: number;
  registeredCount: number;
  status: TrainingStatus;
  targetAudience: string;
  prerequisites?: string;
  materialUrl?: string;
  syllabus?: SyllabusItem[];
  learningObjectives?: string[];
  createdAt: string;
}

export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Tanpa Keterangan' | 'Belum Presensi';

export type NotificationChannel = 'WhatsApp' | 'Email' | 'Both';
export type NotificationType = 'Ticket_Confirmation' | 'Reminder_H1' | 'Attendance_Success' | 'Certificate_Ready';

export interface NotificationLog {
  id: string;
  registrationId: string;
  trainingId: string;
  employeeName: string;
  phone: string;
  email: string;
  channel: NotificationChannel;
  type: NotificationType;
  title: string;
  message: string;
  sentAt: string; // ISO String
  status: 'Sent' | 'Delivered' | 'Read' | 'Failed';
  whatsappUrl?: string;
}

export interface Registration {
  id: string;
  trainingId: string;
  trainingTitle: string;
  employeeNip: string;
  employeeName: string;
  department: string;
  email: string;
  phone: string;
  registrationDate: string; // ISO string timestamp
  attendanceStatus: AttendanceStatus;
  checkInTime?: string; // e.g., '08:45 WIB'
  postTestScore?: number; // 0 - 100
  rating?: number; // 1 - 5 stars
  feedback?: string;
  certificateNumber?: string;
  notes?: string;
  notificationHistory?: NotificationLog[];
}

export interface DashboardMetrics {
  totalTrainings: number;
  upcomingTrainings: number;
  completedTrainings: number;
  totalParticipants: number;
  totalHours: number;
  attendanceRate: number; // percentage
  averageRating: number; // out of 5
}

export interface DepartmentStat {
  department: string;
  participantCount: number;
  trainingCount: number;
}

export interface CategoryStat {
  category: string;
  count: number;
  color: string;
}

export interface MonthlyTrendStat {
  month: string;
  trainingCount: number;
  participantCount: number;
}
