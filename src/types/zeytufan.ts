export type UserRole = "student" | "advisor" | "institution" | "sysop";

export type PackageTargetType = "student" | "advisor" | "institution";

export interface SubscriptionPackage {
  id: string;
  name: string;
  target: PackageTargetType;
  badge?: string;
  description: string;
  monthlyPrice: number | null; // null = Özel Teklif, 0 = Ücretsiz
  yearlyPrice: number | null;
  priceLabel?: string;
  studentLimit: number | "unlimited";
  advisorLimit: number | "unlimited";
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface RoleProfile {
  role: UserRole;
  roleLabel: string;
  fullName: string;
  title: string;
  email: string;
  avatarInitials: string;
  avatarColor: string;
  organizationName?: string;
  packageName: string;
}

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
  department: string;
  gpa: number;
  lastMeeting: string;
  status: "İyi" | "Takipte" | "Riskli";
  assignedAdvisorId?: string;
  assignedAdvisorName?: string;
  email: string;
  completedCourses: number;
  totalCourses: number;
}

export interface AdvisorRecord {
  id: string;
  name: string;
  title: string;
  department: string;
  mode: "individual" | "institution";
  studentCount: number;
  studentQuota: number;
  monthlyMeetings: number;
  rating: number;
  status: "Aktif" | "İzinli";
  packageTier: string;
}

export interface MeetingItem {
  id: string;
  time: string;
  date: string;
  studentName: string;
  advisorName: string;
  topic: string;
  type: "Online" | "Yüz Yüze";
  status: "Planlandı" | "Tamamlandı" | "İptal";
}

export interface TaskItem {
  id: string;
  studentName: string;
  title: string;
  dueLabel: string;
  urgency: "urgent" | "soon" | "normal";
  completed: boolean;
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
  type: "Üniversite" | "Özel Okul" | "Eğitim Kurumu" | "Kurs Merkezi";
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
