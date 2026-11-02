export type ExamGroupType =
  | "LGS (8. Sınıf)"
  | "Ara Sınıf (6-7. Sınıf)"
  | "Lise Ara Sınıf (9-10-11)"
  | "YKS Sayısal"
  | "YKS Eşit Ağırlık"
  | "YKS Sözel"
  | "YDT (Dil)"
  | "DGS"
  | "KPSS";

export type HybridModelType =
  | "Hibrit (Yüz Yüze + Online)"
  | "Online Koçluk"
  | "Yüz Yüze Ofis";

export interface StatMetric {
  id: string;
  label: string;
  value: string;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  subtext?: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  department: string; // e.g. "YKS Sayısal • Hedef: Tıp / Mühendislik"
  examGroup?: ExamGroupType;
  gradeLevel?: string;
  targetGoal?: string;
  targetScore?: number;
  gpa: number;
  lastNet?: number;
  targetNet?: number;
  weeklyPlanCompletion?: number;
  parentName?: string;
  parentPhone?: string;
  studentPhone?: string;
  hybridMode?: HybridModelType;
  lastMeeting: string;
  status: "İyi" | "Takipte" | "Riskli";
  assignedAdvisorId?: string;
  assignedAdvisorName?: string;
  email: string;
  avatarUrl?: string;
  completedCourses: number;
  totalCourses: number;
}

export interface AdvisorRecord {
  id: string;
  name: string;
  title: string;
  department: string;
  mode: "individual" | "institution";
  avatarUrl?: string;
  studentCount: number;
  studentQuota: number;
  monthlyMeetings: number;
  rating: number;
  status: "Aktif" | "İzinli";
  packageTier: string;
  city?: string;
}

export type OnlineSolutionCategory =
  | "Online Koçluk"
  | "Online Soru Çözümü"
  | "Online Deneme"
  | "Online Özel Ders"
  | "Online Seminer"
  | "Yüz Yüze Koçluk";

export interface MeetingItem {
  id: string;
  time: string;
  date: string;
  studentName: string;
  studentAvatarUrl?: string;
  advisorName: string;
  topic: string;
  type: "Online" | "Yüz Yüze";
  solutionCategory?: OnlineSolutionCategory;
  zoomLink?: string;
  zoomMeetingId?: string;
  zoomPasscode?: string;
  sessionNotes?: string;
  status: "Planlandı" | "Tamamlandı" | "İptal";
}

export interface TaskItem {
  id: string;
  studentName: string;
  title: string;
  subject?: string;
  topic?: string;
  resourceName?: string;
  targetQuestions?: number;
  dayOfWeek?: string;
  dueLabel: string;
  urgency: "urgent" | "soon" | "normal";
  completed: boolean;
}

export interface WeeklyPlanSlot {
  id: string;
  studentId: string;
  studentName: string;
  day: "Pazartesi" | "Salı" | "Çarşamba" | "Perşembe" | "Cuma" | "Cumartesi" | "Pazar";
  timeRange: string;
  subject: string;
  topic: string;
  activityType: "Konu Çalışması" | "Soru Çözümü" | "Deneme Sınavı" | "Video Çözüm" | "Online Koçluk";
  resourceBook?: string;
  targetQuestions: number;
  completed: boolean;
  aiGenerated?: boolean;
}

export interface ExamSubjectBreakdown {
  subject: string;
  questionCount: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
}

export interface ExamResultRecord {
  id: string;
  examTitle: string;
  examType: "TYT" | "AYT" | "LGS" | "KPSS" | "DGS" | "Kurumsal Deneme";
  studentId: string;
  studentName: string;
  date: string;
  totalCorrect: number;
  totalWrong: number;
  totalBlank: number;
  totalNet: number;
  score: number;
  percentileRank: string;
  isOriginalEdumyExam: boolean;
  subjects: ExamSubjectBreakdown[];
  aiDetectedMissingTopics: string[];
}

export interface MissingTopicAnalysisItem {
  id: string;
  studentId: string;
  studentName: string;
  examType: "TYT" | "AYT" | "LGS" | "KPSS" | "DGS";
  subject: string;
  topicCode: string;
  topicName: string;
  accuracyRate: number; // 0-100
  severity: "Kritik Eksik" | "Geliştirilmeli" | "İyi";
  recommendedQuestionCount: number;
  videoSolutionAvailable: boolean;
  videoTitle?: string;
  videoDuration?: string;
  addedToWeeklyPlan: boolean;
}

export interface QuestionPoolItem {
  id: string;
  examType: "TYT" | "AYT" | "LGS" | "KPSS" | "DGS";
  subject: string;
  topic: string;
  kazanimCode: string;
  difficulty: "Kolay" | "Orta" | "Zor";
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  videoSolutionTitle: string;
  videoSolutionSteps: string[];
}

export interface DailyQuestionLog {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  subject: string;
  topic: string;
  sourceBook: string;
  correct: number;
  wrong: number;
  blank: number;
  durationMinutes: number;
}

export interface ResourceBookTracker {
  id: string;
  studentId: string;
  studentName: string;
  bookTitle: string;
  publisher: string;
  subject: string;
  totalTests: number;
  completedTests: number;
  totalQuestions: number;
  solvedQuestions: number;
  status: "Devam Ediyor" | "Tamamlandı" | "Yeni Başladı";
}

export interface InstallmentItem {
  installmentNo: number;
  dueDate: string;
  amount: number;
  status: "Ödendi" | "Bekliyor" | "Gecikti";
  paidDate?: string;
  paymentMethod?: "Kredi Kartı" | "Havale / EFT" | "Nakit" | "Online POS";
}

export interface AccountingRecord {
  id: string;
  studentId: string;
  studentName: string;
  parentName: string;
  parentPhone: string;
  coachingPackageName: string;
  totalAmount: number;
  paidAmount: number;
  remainingDebt: number;
  overdueAmount: number;
  paymentMethod: "Kredi Kartı" | "Havale / EFT" | "Nakit" | "Online POS";
  installmentCount: number;
  status: "Düzenli" | "Gecikmiş Ödeme" | "Tamamlandı";
  lastReminderSent?: string;
  installments: InstallmentItem[];
}

export interface SmsLogItem {
  id: string;
  recipientName: string;
  recipientRole: "Veli" | "Öğrenci" | "Koç";
  phone: string;
  category:
    | "Gelişim Raporu"
    | "Deneme Sonucu"
    | "Gecikmiş Ödeme Hatırlatıcı"
    | "Ödev & Plan Bildirimi"
    | "Zoom Randevu Hatırlatma";
  message: string;
  sentAt: string;
  status: "İletildi" | "Gönderiliyor";
}

export interface EduStoreProduct {
  id: string;
  title: string;
  category: "Deneme Seti" | "Soru Bankası" | "Dijital Eğitim" | "Koçluk Lisansı";
  examTarget: string;
  price: number;
  oldPrice?: number;
  questionCount?: number;
  examCount?: number;
  videoSolution: boolean;
  aiAnalysisIncluded: boolean;
  badge?: string;
  stockStatus: "Stokta" | "Dijital Anında Teslim";
  assignedCount: number;
}

export interface DealerSalesPoint {
  id: string;
  representativeName: string;
  branchTitle: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  email: string;
  coachCount: number;
  studentCount: number;
  status: "Aktif Bayi" | "Yeni Başvuru";
}

export interface AnnouncementItem {
  id: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  category: "academic" | "meeting" | "career" | "system";
}

export interface CourseItem {
  id: string;
  code: string;
  name: string;
  credits: number;
  status: "Devam Ediyor" | "Kalan" | "Seçmeli";
  color: string;
}

export interface InstitutionRecord {
  id: string;
  name: string;
  type: "Üniversite" | "Özel Okul" | "Eğitim Kurumu" | "Kurs Merkezi" | "Başarı Atölyesi Bayi";
  logoUrl?: string;
  advisorCount: number;
  studentCount: number;
  packageTier: string;
  joinedAgo: string;
  mrr: string;
}

export interface SystemActivityItem {
  id: string;
  title: string;
  OrganizationOrUser: string;
  timeAgo: string;
  type: "institution" | "upgrade" | "advisor" | "payment";
}

export interface SystemHealthItem {
  id: string;
  service: string;
  status: "Aktif" | "Bakımda";
  uptime: string;
}

export interface DonutSegment {
  label: string;
  percentage: number;
  color: string;
}
