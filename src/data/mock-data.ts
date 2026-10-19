import type {
  AdvisorRecord,
  AnnouncementItem,
  CourseItem,
  DonutSegment,
  InstitutionRecord,
  MeetingItem,
  RoleProfile,
  StatMetric,
  StudentRecord,
  SubscriptionPackage,
  SystemActivityItem,
  SystemHealthItem,
  TaskItem,
  UserRole,
} from "@/types/zeytufan";

export const ROLE_PROFILES: Record<UserRole, RoleProfile> = {
  student: {
    role: "student",
    roleLabel: "Öğrenci",
    fullName: "Zeynep Arslan",
    title: "Bilgisayar Mühendisliği • 3. Sınıf",
    email: "zeynep.arslan@zeytufan.com",
    avatarInitials: "ZA",
    avatarColor: "bg-emerald-700",
    organizationName: "Bahçeşehir Üniversitesi",
    packageName: "Öğrenci (Ücretsiz)",
  },
  advisor: {
    role: "advisor",
    roleLabel: "Danışman",
    fullName: "Ayşe Demir",
    title: "Bireysel & Akademik Eğitim Danışmanı",
    email: "ayse.demir@zeytufan.com",
    avatarInitials: "AD",
    avatarColor: "bg-teal-800",
    organizationName: "Bağımsız Danışman Çalışma Alanı",
    packageName: "Profesyonel Danışman Paketi",
  },
  institution: {
    role: "institution",
    roleLabel: "Kurum Sahibi",
    fullName: "Mehmet Kaya",
    title: "Kurum Sahibi & Akademik Direktör",
    email: "mehmet.kaya@modernkolej.edu.tr",
    avatarInitials: "MK",
    avatarColor: "bg-[#0b2e22]",
    organizationName: "Modern Kolej & Akademi",
    packageName: "Kurumsal Enterprise Paketi",
  },
  sysop: {
    role: "sysop",
    roleLabel: "Sistem Yöneticisi",
    fullName: "Ahmet Yılmaz",
    title: "Sysop • Baş Sistem Yöneticisi",
    email: "ahmet.yilmaz@zeytufan.com",
    avatarInitials: "AY",
    avatarColor: "bg-slate-800",
    organizationName: "Zeytufan Cloud HQ",
    packageName: "Root Sysop Erişimi",
  },
};

/**
 * Danışman ve Kurum tabanlı hibrit paketlendirme yapısı:
 * - Öğretmen/Danışman bireysel olarak abone olup kendi öğrencilerini davet edip yönetebilir.
 * - Kurum kendi paketini alıp bünyesine öğretmenler (danışmanlar) ve öğrenciler ekleyip eşleştirebilir.
 */
export const SUBSCRIPTION_PACKAGES: SubscriptionPackage[] = [
  {
    id: "pkg-student-free",
    name: "Öğrenci",
    target: "student",
    description: "Kendi gelişimini takip etmek ve danışmanıyla çalışmak isteyen öğrenciler için.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    priceLabel: "Ücretsiz",
    studentLimit: 1,
    advisorLimit: 1,
    features: [
      "Kişisel akademik ve kariyer profili",
      "Bireysel danışman veya kurum koduyla bağlanma",
      "Görüşme talepleri ve randevu takibi",
      "Görev ve ödev kontrol listesi",
      "Temel dönem ve GPA raporları",
    ],
    ctaLabel: "Hemen Başla",
  },
  {
    id: "pkg-advisor-starter",
    name: "Bireysel Danışman",
    target: "advisor",
    description: "Kendi öğrencilerine bağımsız danışmanlık/koçluk veren öğretmenler için.",
    monthlyPrice: 499,
    yearlyPrice: 399,
    studentLimit: 50,
    advisorLimit: 1,
    features: [
      "50 öğrenciye kadar bireysel portföy yönetimi",
      "Öğrenci davet linki ile doğrudan öğrenci ekleme",
      "Görüşme, ödev ve görev yönetimi",
      "Takvim ve online görüşme entegrasyonu",
      "Bireysel gelişim ve veli/öğrenci raporları",
    ],
    ctaLabel: "14 Gün Ücretsiz Dene",
  },
  {
    id: "pkg-advisor-pro",
    name: "Profesyonel Danışman",
    target: "advisor",
    badge: "En Popüler",
    highlighted: true,
    description: "Daha fazla öğrenciye bireysel hizmet veren kıdemli öğretmen ve koçlar için.",
    monthlyPrice: 999,
    yearlyPrice: 799,
    studentLimit: 250,
    advisorLimit: 1,
    features: [
      "250 öğrenciye kadar bağımsız öğrenci yönetimi",
      "Gelişmiş akademik analiz ve erken risk uyarısı",
      "Otomatik görev, hatırlatıcı ve şablonlar",
      "Özel markalı öğrenci/veli PDF karneleri",
      "Öncelikli 7/24 danışman desteği",
    ],
    ctaLabel: "14 Gün Ücretsiz Dene",
  },
  {
    id: "pkg-institution-enterprise",
    name: "Kurum & Okul Paketi",
    target: "institution",
    badge: "Çoklu Öğretmen & Öğrenci",
    description: "Kendi öğretmenlerini ve öğrencilerini tek çatı altında yöneten kurumlar için.",
    monthlyPrice: 4990,
    yearlyPrice: 3990,
    priceLabel: "Özel Teklif",
    studentLimit: "unlimited",
    advisorLimit: "unlimited",
    features: [
      "Sınırsız öğrenci ve çoklu öğretmen/danışman ekleme",
      "Bölüm, sınıf ve zümre bazlı hiyerarşik yapı",
      "Öğrencileri kurum öğretmenlerine atama/transfer",
      "Toplu öğrenci/öğretmen (Excel/CSV & SSO) aktarımı",
      "Kurum geneli danışman performans analitiği ve SLA",
    ],
    ctaLabel: "Kurumsal Teklif Al",
  },
];

// ============================================================================
// 1. ÖĞRENCİ (STUDENT) DEMO DATA
// ============================================================================
export const STUDENT_STATS: StatMetric[] = [
  {
    id: "st-gpa",
    label: "Genel Not Ortalaması",
    value: "3.24",
    trend: "+0.18 bu dönem",
    trendDirection: "up",
  },
  {
    id: "st-courses",
    label: "Tamamlanan Ders",
    value: "18 / 24",
    subtext: "%75 müfredat tamamlandı",
  },
  {
    id: "st-attendance",
    label: "Devamsızlık Oranı",
    value: "%4",
    trend: "Güvenli sınırda",
    trendDirection: "neutral",
  },
  {
    id: "st-advisor",
    label: "Danışmanım",
    value: "Ayşe Demir",
    subtext: "Bireysel & Kurum Danışmanı",
  },
];

export const STUDENT_GPA_SERIES = [
  { label: "Eyl", value: 2.85 },
  { label: "Eki", value: 2.95 },
  { label: "Kas", value: 3.1 },
  { label: "Ara", value: 2.98 },
  { label: "Oca", value: 3.18 },
  { label: "Şub", value: 3.12 },
  { label: "Mar", value: 3.24 },
];

export const STUDENT_REMAINING_COURSES: CourseItem[] = [
  {
    id: "crs-1",
    code: "BIL201",
    name: "Veri Yapıları ve Algoritmalar",
    credits: 4,
    status: "Devam Ediyor",
    color: "bg-amber-500",
  },
  {
    id: "crs-2",
    code: "BIL401",
    name: "Makine Öğrenmesi Temelleri",
    credits: 3,
    status: "Devam Ediyor",
    color: "bg-emerald-600",
  },
  {
    id: "crs-3",
    code: "MAT302",
    name: "İleri Mühendislik Matematiği",
    credits: 4,
    status: "Kalan",
    color: "bg-sky-500",
  },
  {
    id: "crs-4",
    code: "SEC104",
    name: "Teknik Girişimcilik (Seçmeli Ders)",
    credits: 3,
    status: "Seçmeli",
    color: "bg-teal-600",
  },
];

// ============================================================================
// 2. DANIŞMAN / BİREYSEL ÖĞRETMEN (ADVISOR) DEMO DATA
// ============================================================================
export const ADVISOR_STATS: StatMetric[] = [
  {
    id: "adv-students",
    label: "Öğrencilerim",
    value: "48",
    trend: "+6 bu ay",
    trendDirection: "up",
  },
  {
    id: "adv-today-meetings",
    label: "Bugünkü Görüşmeler",
    value: "3",
    subtext: "2 Online • 1 Yüz Yüze",
  },
  {
    id: "adv-pending-tasks",
    label: "Bekleyen Görevler",
    value: "5",
    trend: "2 tanesi bugün son",
    trendDirection: "down",
  },
  {
    id: "adv-completed-tasks",
    label: "Tamamlanan Görevler",
    value: "12",
    trend: "+%24 geçen haftaya göre",
    trendDirection: "up",
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "stu-1",
    name: "Zeynep Arslan",
    department: "Bilgisayar Mühendisliği",
    gpa: 3.24,
    lastMeeting: "5 gün önce",
    status: "İyi",
    assignedAdvisorId: "adv-1",
    assignedAdvisorName: "Ayşe Demir",
    email: "zeynep.arslan@ogrenci.edu.tr",
    completedCourses: 18,
    totalCourses: 24,
  },
  {
    id: "stu-2",
    name: "Emre Yıldız",
    department: "İşletme",
    gpa: 2.85,
    lastMeeting: "12 gün önce",
    status: "Takipte",
    assignedAdvisorId: "adv-1",
    assignedAdvisorName: "Ayşe Demir",
    email: "emre.yildiz@ogrenci.edu.tr",
    completedCourses: 15,
    totalCourses: 24,
  },
  {
    id: "stu-3",
    name: "Elif Demir",
    department: "Psikoloji",
    gpa: 3.67,
    lastMeeting: "2 gün önce",
    status: "İyi",
    assignedAdvisorId: "adv-2",
    assignedAdvisorName: "Doç. Dr. Selin Arı",
    email: "elif.demir@ogrenci.edu.tr",
    completedCourses: 21,
    totalCourses: 24,
  },
  {
    id: "stu-4",
    name: "Mert Özkan",
    department: "Makine Mühendisliği",
    gpa: 2.12,
    lastMeeting: "1 ay önce",
    status: "Riskli",
    assignedAdvisorId: "adv-1",
    assignedAdvisorName: "Ayşe Demir",
    email: "mert.ozkan@ogrenci.edu.tr",
    completedCourses: 11,
    totalCourses: 24,
  },
  {
    id: "stu-5",
    name: "Seda Karaca",
    department: "Endüstri Mühendisliği",
    gpa: 3.41,
    lastMeeting: "4 gün önce",
    status: "İyi",
    assignedAdvisorId: "adv-3",
    assignedAdvisorName: "Murat Demir",
    email: "seda.karaca@ogrenci.edu.tr",
    completedCourses: 19,
    totalCourses: 24,
  },
];

export const INITIAL_MEETINGS: MeetingItem[] = [
  {
    id: "mtg-1",
    time: "10:00",
    date: "15 Eylül 2025",
    studentName: "Zeynep Arslan",
    advisorName: "Ayşe Demir",
    topic: "Akademik Planlama ve Ders Seçimi",
    type: "Online",
    status: "Planlandı",
  },
  {
    id: "mtg-2",
    time: "11:30",
    date: "15 Eylül 2025",
    studentName: "Emre Yıldız",
    advisorName: "Ayşe Demir",
    topic: "Staj Başvurusu ve Portfolyo İncelemesi",
    type: "Yüz Yüze",
    status: "Planlandı",
  },
  {
    id: "mtg-3",
    time: "14:00",
    date: "15 Eylül 2025",
    studentName: "Elif Demir",
    advisorName: "Ayşe Demir",
    topic: "Güz Dönemi Seçmeli Ders Seçimi",
    type: "Online",
    status: "Planlandı",
  },
  {
    id: "mtg-4",
    time: "13:00",
    date: "16 Eylül 2025",
    studentName: "Kerem Yılmaz",
    advisorName: "Ayşe Demir",
    topic: "Burs ve Değişim Programı Rehberliği",
    type: "Online",
    status: "Planlandı",
  },
  {
    id: "mtg-5",
    time: "15:00",
    date: "17 Eylül 2025",
    studentName: "Duru Çetin",
    advisorName: "Ayşe Demir",
    topic: "YKS / Üniversite Hedef Takibi",
    type: "Yüz Yüze",
    status: "Planlandı",
  },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: "tsk-1",
    studentName: "Emre Yıldız",
    title: "Staj başvuru dosyalarını tamamla",
    dueLabel: "Bugün",
    urgency: "urgent",
    completed: false,
  },
  {
    id: "tsk-2",
    studentName: "Mert Özkan",
    title: "Kariyer planı taslağı ve akademik kurtarma planı",
    dueLabel: "Yarın",
    urgency: "soon",
    completed: false,
  },
  {
    id: "tsk-3",
    studentName: "Seda Karaca",
    title: "Ders seçim formu danışman onayı",
    dueLabel: "2 gün",
    urgency: "normal",
    completed: false,
  },
  {
    id: "tsk-4",
    studentName: "Ahmet Tuncer",
    title: "CV güncellemesi ve LinkedIn profil kontrolü",
    dueLabel: "3 gün",
    urgency: "normal",
    completed: false,
  },
];

// ============================================================================
// 3. KURUM (INSTITUTION) DEMO DATA
// ============================================================================
export const INSTITUTION_STATS: StatMetric[] = [
  {
    id: "inst-students",
    label: "Toplam Öğrenci",
    value: "1.248",
    trend: "+%5",
    trendDirection: "up",
  },
  {
    id: "inst-advisors",
    label: "Aktif Danışman",
    value: "28",
    trend: "+%12",
    trendDirection: "up",
  },
  {
    id: "inst-departments",
    label: "Toplam Bölüm",
    value: "12",
    subtext: "4 Fakülte / Zümre",
  },
  {
    id: "inst-meetings",
    label: "Görüşme Sayısı",
    value: "432",
    trend: "+%18",
    trendDirection: "up",
  },
];

export const INSTITUTION_DEPARTMENT_DONUT: DonutSegment[] = [
  { label: "Mühendislik", percentage: 28, color: "#0b2e22" },
  { label: "İşletme", percentage: 22, color: "#1a5c43" },
  { label: "Sağlık Bilimleri", percentage: 18, color: "#2d8a67" },
  { label: "Sosyal Bilimler", percentage: 16, color: "#55b991" },
  { label: "Diğer", percentage: 16, color: "#a5dec6" },
];

export const INSTITUTION_PERFORMANCE_BARS = [
  { label: "Nis", value: 240 },
  { label: "May", value: 310 },
  { label: "Haz", value: 275 },
  { label: "Tem", value: 350 },
  { label: "Ağu", value: 390 },
  { label: "Eyl", value: 432 },
];

export const INITIAL_ADVISORS: AdvisorRecord[] = [
  {
    id: "adv-1",
    name: "Ayşe Demir",
    title: "Kıdemli Akademik Danışman",
    department: "Mühendislik",
    mode: "institution",
    studentCount: 48,
    studentQuota: 60,
    monthlyMeetings: 64,
    rating: 4.9,
    status: "Aktif",
    packageTier: "Kurumsal Lisans + Bireysel Pro",
  },
  {
    id: "adv-2",
    name: "Doç. Dr. Selin Arı",
    title: "Bölüm Koordinatörü & Öğretmen",
    department: "Sosyal Bilimler",
    mode: "institution",
    studentCount: 52,
    studentQuota: 60,
    monthlyMeetings: 71,
    rating: 4.95,
    status: "Aktif",
    packageTier: "Kurumsal Lisans",
  },
  {
    id: "adv-3",
    name: "Murat Demir",
    title: "Bağımsız & Kurum Kariyer Danışmanı",
    department: "İşletme",
    mode: "individual",
    studentCount: 39,
    studentQuota: 50,
    monthlyMeetings: 48,
    rating: 4.8,
    status: "Aktif",
    packageTier: "Bireysel Danışman Paketi",
  },
  {
    id: "adv-4",
    name: "Prof. Dr. Ayşe Korkmaz",
    title: "Akademik Rehber Öğretmen",
    department: "Sağlık Bilimleri",
    mode: "institution",
    studentCount: 44,
    studentQuota: 50,
    monthlyMeetings: 55,
    rating: 4.92,
    status: "Aktif",
    packageTier: "Kurumsal Lisans",
  },
];

export const ANNOUNCEMENTS_LIST: AnnouncementItem[] = [
  {
    id: "ann-1",
    title: "2025-2026 Güz Dönemi Başladı",
    subtitle: "Tüm öğrencilere ve danışmanlara yönelik dönem açılış duyurusu",
    timeAgo: "1 gün önce",
    category: "academic",
  },
  {
    id: "ann-2",
    title: "Danışman Koordinasyon Toplantısı",
    subtitle: "Danışman öğretmenler için zorunlu dönem planlama toplantısı",
    timeAgo: "3 gün önce",
    category: "meeting",
  },
  {
    id: "ann-3",
    title: "Kariyer Günleri ve Sektör Buluşması",
    subtitle: "Öğrencilerimiz ve mezunlarımız davetlidir",
    timeAgo: "5 gün önce",
    category: "career",
  },
];

// ============================================================================
// 4. SYSOP (YÖNETİCİ) DEMO DATA
// ============================================================================
export const SYSOP_STATS: StatMetric[] = [
  {
    id: "sys-students",
    label: "Toplam Öğrenci",
    value: "50.284",
    trend: "+%12",
    trendDirection: "up",
  },
  {
    id: "sys-advisors",
    label: "Toplam Danışman",
    value: "2.487",
    trend: "+%8",
    trendDirection: "up",
  },
  {
    id: "sys-institutions",
    label: "Toplam Kurum",
    value: "312",
    trend: "+%20",
    trendDirection: "up",
  },
  {
    id: "sys-revenue",
    label: "Aylık Gelir (MRR)",
    value: "₺1.248.520",
    trend: "+%18",
    trendDirection: "up",
  },
];

export const SYSOP_INSTITUTION_DONUT: DonutSegment[] = [
  { label: "Üniversite", percentage: 42, color: "#0b2e22" },
  { label: "Özel Okul", percentage: 28, color: "#1c664b" },
  { label: "Eğitim Kurumu", percentage: 20, color: "#369b74" },
  { label: "Diğer", percentage: 10, color: "#8ed4b8" },
];

export const SYSOP_GROWTH_MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl"];

export const SYSOP_RECENT_INSTITUTIONS: InstitutionRecord[] = [
  {
    id: "inst-1",
    name: "Modern Kolej",
    type: "Özel Okul",
    advisorCount: 28,
    studentCount: 1248,
    packageTier: "Kurum Enterprise",
    joinedAgo: "2 saat önce",
    mrr: "₺14.900",
  },
  {
    id: "inst-2",
    name: "Bilim Akademi",
    type: "Eğitim Kurumu",
    advisorCount: 16,
    studentCount: 640,
    packageTier: "Kurum Paketi",
    joinedAgo: "5 saat önce",
    mrr: "₺7.900",
  },
  {
    id: "inst-3",
    name: "Elif Eğitim",
    type: "Kurs Merkezi",
    advisorCount: 9,
    studentCount: 310,
    packageTier: "Kurum Başlangıç",
    joinedAgo: "1 gün önce",
    mrr: "₺4.990",
  },
];

export const SYSOP_RECENT_ACTIVITIES: SystemActivityItem[] = [
  {
    id: "act-1",
    title: "Yeni kurum kaydı",
    OrganizationOrUser: "Modern Kolej (28 Öğretmen, 1.248 Öğrenci)",
    timeAgo: "2 saat önce",
    type: "institution",
  },
  {
    id: "act-2",
    title: "Paket yükseltme",
    OrganizationOrUser: "Bahçeşehir Üniversitesi • Kurumsal Enterprise",
    timeAgo: "4 saat önce",
    type: "upgrade",
  },
  {
    id: "act-3",
    title: "Yeni bireysel danışman kaydı",
    OrganizationOrUser: "Ayşe Demir • Profesyonel Danışman Paketi",
    timeAgo: "6 saat önce",
    type: "advisor",
  },
  {
    id: "act-4",
    title: "Abonelik ödemesi alındı",
    OrganizationOrUser: "Rota Eğitim Kurumları (₺4.990)",
    timeAgo: "1 gün önce",
    type: "payment",
  },
];

export const SYSOP_HEALTH_STATUS: SystemHealthItem[] = [
  { id: "hlth-1", service: "Uygulama Sunucusu (EU-Central)", status: "Aktif", uptime: "%99.98" },
  { id: "hlth-2", service: "Veritabanı Kümesi (PostgreSQL)", status: "Aktif", uptime: "%99.99" },
  { id: "hlth-3", service: "Ödeme ve Paketleme Servisi", status: "Aktif", uptime: "%100" },
  { id: "hlth-4", service: "E-posta ve Bildirim Servisi", status: "Aktif", uptime: "%99.95" },
  { id: "hlth-5", service: "Otomatik Yedekleme", status: "Aktif", uptime: "%100" },
];

export const UNIVERSITY_PARTNERS = [
  { name: "BAHÇEŞEHİR ÜNİVERSİTESİ", short: "BAU" },
  { name: "İTÜ", short: "İTÜ" },
  { name: "ODTÜ", short: "ODTÜ" },
  { name: "BİLKENT ÜNİVERSİTESİ", short: "BİLKENT" },
  { name: "KOÇ ÜNİVERSİTESİ", short: "KOÇ" },
  { name: "SABANCI ÜNİVERSİTESİ", short: "SABANCI" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Zeytufan sayesinde tüm öğrencilerimin gelişimini tek yerden takip edebiliyorum. Bireysel danışmanlık sürecim çok daha verimli ve ölçülebilir hale geldi.",
    author: "Doç. Dr. Selin Arı",
    role: "Akademik Danışman & Öğretmen",
    initials: "SA",
  },
  {
    quote:
      "Görüşmelerimi, görevlerimi ve hedeflerimi düzenli bir şekilde takip edebiliyorum. Danışmanımla iletişimim hiç bu kadar hızlı olmamıştı.",
    author: "Emir Yılmaz",
    role: "Üniversite Öğrencisi",
    initials: "EY",
  },
  {
    quote:
      "Kurum olarak 28 öğretmenimizi ve 1.200'den fazla öğrencimizi tek pakette birleştirdik. Danışmanlık süreçlerimizi dijitalleştirmek büyük fark yarattı.",
    author: "Mehmet Kaya",
    role: "Eğitim Kurumları Direktörü",
    initials: "MK",
  },
];
