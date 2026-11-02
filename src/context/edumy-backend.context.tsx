"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_ADVISORS,
  INITIAL_MEETINGS,
  INITIAL_STUDENTS,
  INITIAL_TASKS,
  SYSOP_RECENT_ACTIVITIES,
  SYSOP_RECENT_INSTITUTIONS,
} from "@/constants";
import type {
  AccountingRecord,
  AdvisorRecord,
  DailyQuestionLog,
  DealerSalesPoint,
  EduStoreProduct,
  ExamGroupType,
  ExamResultRecord,
  HybridModelType,
  InstitutionRecord,
  MeetingItem,
  MissingTopicAnalysisItem,
  OnlineSolutionCategory,
  QuestionPoolItem,
  ResourceBookTracker,
  SmsLogItem,
  StudentRecord,
  SystemActivityItem,
  TaskItem,
  WeeklyPlanSlot,
} from "@/types";

const STORAGE_KEY = "zeytufan_edumy_backend_v1";

// ============================================================================
// RICH INITIAL SEED DATA (100% EDUMY.COM.TR FEATURE PARITY)
// ============================================================================

const SEED_STUDENTS: StudentRecord[] = INITIAL_STUDENTS.map((s, idx) => {
  const groups: ExamGroupType[] = [
    "YKS Sayısal",
    "YKS Eşit Ağırlık",
    "LGS (8. Sınıf)",
    "KPSS",
    "DGS",
  ];
  const goals = [
    "ODTÜ Bilgisayar Müh. (Hedef: İlk 2.000)",
    "Boğaziçi İşletme (Hedef: İlk 1.500)",
    "Ankara Fen Lisesi (Hedef: %0.5 Dilim)",
    "KPSS A Grubu Uzmanlık (Hedef: 90+ Puan)",
    "İTÜ Endüstri Mühendisliği (DGS Sayısal)",
  ];
  const nets = [98.5, 84.25, 81.5, 68.75, 92.0];
  const targetNets = [110, 98, 87, 88, 105];
  const planCompletions = [92, 76, 95, 54, 88];
  const parents = [
    { name: "Kemal Arslan", phone: "0532 412 88 19" },
    { name: "Fatma Yıldız", phone: "0533 618 40 22" },
    { name: "Hasan Demir", phone: "0542 890 11 34" },
    { name: "Cengiz Özkan", phone: "0505 319 77 45" },
    { name: "Nuran Karaca", phone: "0535 771 92 10" },
  ];
  const modes: HybridModelType[] = [
    "Hibrit (Yüz Yüze + Online)",
    "Online Koçluk",
    "Hibrit (Yüz Yüze + Online)",
    "Yüz Yüze Ofis",
    "Online Koçluk",
  ];
  return {
    ...s,
    examGroup: groups[idx % groups.length],
    gradeLevel: idx === 2 ? "8. Sınıf" : idx === 3 ? "Mezun" : "12. Sınıf",
    targetGoal: goals[idx % goals.length],
    lastNet: nets[idx % nets.length],
    targetNet: targetNets[idx % targetNets.length],
    weeklyPlanCompletion: planCompletions[idx % planCompletions.length],
    parentName: parents[idx % parents.length].name,
    parentPhone: parents[idx % parents.length].phone,
    studentPhone: `0554 30${idx} 16 18`,
    hybridMode: modes[idx % modes.length],
  };
});

const SEED_MEETINGS: MeetingItem[] = INITIAL_MEETINGS.map((m, idx) => {
  const categories: OnlineSolutionCategory[] = [
    "Online Koçluk",
    "Yüz Yüze Koçluk",
    "Online Soru Çözümü",
    "Online Özel Ders",
    "Online Seminer",
  ];
  return {
    ...m,
    solutionCategory: categories[idx % categories.length],
    zoomLink: `https://zoom.us/j/984120384${idx}?pwd=edumy2026`,
    zoomMeetingId: `984 120 384${idx}`,
    zoomPasscode: `EDUMY26`,
    sessionNotes:
      idx === 0
        ? "TYT Matematik Problemler eksik kazanımları haftalık plana eklendi."
        : "Haftalık soru hedefi 1.400 soruya çıkarıldı, deneme analizi yapıldı.",
  };
});

const SEED_WEEKLY_PLAN: WeeklyPlanSlot[] = [
  {
    id: "wp-1",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Pazartesi",
    timeRange: "09:00 - 11:00",
    subject: "TYT Matematik",
    topic: "Hız ve Hareket Problemleri (Eksik Kazanım)",
    activityType: "Konu Çalışması",
    resourceBook: "EduMy Orijinal TYT Matematik Fasikülü",
    targetQuestions: 40,
    completed: true,
    aiGenerated: true,
  },
  {
    id: "wp-2",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Pazartesi",
    timeRange: "14:00 - 16:00",
    subject: "TYT Türkçe",
    topic: "Paragrafta Anlam & Sözel Mantık",
    activityType: "Soru Çözümü",
    resourceBook: "Bilgi Sarmal TYT Türkçe Soru Bankası",
    targetQuestions: 50,
    completed: true,
    aiGenerated: false,
  },
  {
    id: "wp-3",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Salı",
    timeRange: "10:00 - 12:00",
    subject: "AYT Fizik",
    topic: "Elektrik ve Manyetizma (Yapay Zekâ Önerisi)",
    activityType: "Video Çözüm",
    resourceBook: "EduMy Video Çözüm Kütüphanesi",
    targetQuestions: 35,
    completed: true,
    aiGenerated: true,
  },
  {
    id: "wp-4",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Çarşamba",
    timeRange: "09:30 - 12:15",
    subject: "TYT Genel",
    topic: "EduMy Türkiye Geneli Kurumsal Deneme #4",
    activityType: "Deneme Sınavı",
    resourceBook: "EduMy Yayınları Kurumsal Deneme Seti",
    targetQuestions: 120,
    completed: true,
    aiGenerated: false,
  },
  {
    id: "wp-5",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Perşembe",
    timeRange: "15:00 - 17:00",
    subject: "AYT Matematik",
    topic: "Türev Uygulamaları & Maksimum-Minimum",
    activityType: "Soru Çözümü",
    resourceBook: "3D Yayınları AYT Matematik",
    targetQuestions: 60,
    completed: false,
    aiGenerated: true,
  },
  {
    id: "wp-6",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Cuma",
    timeRange: "16:00 - 17:00",
    subject: "Koçluk Seansı",
    topic: "Zoom Canlı Haftalık Değerlendirme & Net Analizi",
    activityType: "Online Koçluk",
    resourceBook: "Zoom Entegrasyonu",
    targetQuestions: 0,
    completed: false,
    aiGenerated: false,
  },
  {
    id: "wp-7",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Cumartesi",
    timeRange: "10:00 - 13:00",
    subject: "AYT Kimya",
    topic: "Kimyasal Tepkimelerde Denge (Eksik Konu Telafisi)",
    activityType: "Soru Çözümü",
    resourceBook: "Aydın Yayınları AYT Kimya",
    targetQuestions: 45,
    completed: false,
    aiGenerated: true,
  },
  {
    id: "wp-8",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    day: "Pazar",
    timeRange: "11:00 - 13:00",
    subject: "TYT Geometri",
    topic: "Çemberde Açı ve Uzunluk Genel Tekrar",
    activityType: "Soru Çözümü",
    resourceBook: "EduMy Geometri Soru Havuzu",
    targetQuestions: 50,
    completed: false,
    aiGenerated: false,
  },
];

const SEED_EXAM_RESULTS: ExamResultRecord[] = [
  {
    id: "ex-1",
    examTitle: "EduMy Türkiye Geneli Kurumsal TYT Denemesi #4",
    examType: "TYT",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    date: "14 Eylül 2025",
    totalCorrect: 102,
    totalWrong: 14,
    totalBlank: 4,
    totalNet: 98.5,
    score: 448.6,
    percentileRank: "%1.42 (Türkiye 1.840.)",
    isOriginalEdumyExam: true,
    subjects: [
      { subject: "Türkçe", questionCount: 40, correct: 36, wrong: 4, blank: 0, net: 35.0 },
      { subject: "Sosyal Bilimler", questionCount: 20, correct: 17, wrong: 2, blank: 1, net: 16.5 },
      { subject: "Temel Matematik", questionCount: 40, correct: 33, wrong: 4, blank: 3, net: 32.0 },
      { subject: "Fen Bilimleri", questionCount: 20, correct: 16, wrong: 4, blank: 0, net: 15.0 },
    ],
    aiDetectedMissingTopics: [
      "MAT.10.2.3 - Hız ve Hareket Problemleri",
      "FİZ.10.1.4 - Optik: Kırılma ve Mercekler",
      "TÜR.11.1.2 - Paragrafta Yardımcı Düşünce",
    ],
  },
  {
    id: "ex-2",
    examTitle: "EduMy Yapay Zekâ Destekli AYT Sayısal Denemesi #2",
    examType: "AYT",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    date: "07 Eylül 2025",
    totalCorrect: 69,
    totalWrong: 8,
    totalBlank: 3,
    totalNet: 67.0,
    score: 462.1,
    percentileRank: "%1.18 (Türkiye 1.320.)",
    isOriginalEdumyExam: true,
    subjects: [
      { subject: "AYT Matematik", questionCount: 40, correct: 36, wrong: 2, blank: 2, net: 35.5 },
      { subject: "AYT Fizik", questionCount: 14, correct: 11, wrong: 2, blank: 1, net: 10.5 },
      { subject: "AYT Kimya", questionCount: 13, correct: 11, wrong: 2, blank: 0, net: 10.5 },
      { subject: "AYT Biyoloji", questionCount: 13, correct: 11, wrong: 2, blank: 0, net: 10.5 },
    ],
    aiDetectedMissingTopics: [
      "MAT.12.3.2 - Türev: Maksimum ve Minimum Problemleri",
      "KİM.11.4.1 - Kimyasal Tepkimelerde Denge",
    ],
  },
  {
    id: "ex-3",
    examTitle: "EduMy Kurumsal TYT Denemesi #3",
    examType: "TYT",
    studentId: "stu-2",
    studentName: "Emre Yıldız",
    date: "14 Eylül 2025",
    totalCorrect: 88,
    totalWrong: 15,
    totalBlank: 17,
    totalNet: 84.25,
    score: 398.4,
    percentileRank: "%6.20 (Türkiye 14.200.)",
    isOriginalEdumyExam: true,
    subjects: [
      { subject: "Türkçe", questionCount: 40, correct: 33, wrong: 5, blank: 2, net: 31.75 },
      { subject: "Sosyal Bilimler", questionCount: 20, correct: 18, wrong: 2, blank: 0, net: 17.5 },
      { subject: "Temel Matematik", questionCount: 40, correct: 27, wrong: 4, blank: 9, net: 26.0 },
      { subject: "Fen Bilimleri", questionCount: 20, correct: 10, wrong: 4, blank: 6, net: 9.0 },
    ],
    aiDetectedMissingTopics: [
      "GEO.10.2.1 - Çokgenler ve Dörtgenler",
      "MAT.9.4.2 - Oran-Orantı ve Yüzde Problemleri",
    ],
  },
  {
    id: "ex-4",
    examTitle: "EduMy LGS Türkiye Geneli Kurumsal Deneme #2",
    examType: "LGS",
    studentId: "stu-3",
    studentName: "Elif Demir",
    date: "12 Eylül 2025",
    totalCorrect: 83,
    totalWrong: 4,
    totalBlank: 3,
    totalNet: 81.67,
    score: 478.9,
    percentileRank: "%0.48 (Türkiye Geneli)",
    isOriginalEdumyExam: true,
    subjects: [
      { subject: "LGS Türkçe", questionCount: 20, correct: 19, wrong: 1, blank: 0, net: 18.67 },
      { subject: "LGS Matematik", questionCount: 20, correct: 17, wrong: 1, blank: 2, net: 16.67 },
      { subject: "LGS Fen Bilimleri", questionCount: 20, correct: 18, wrong: 1, blank: 1, net: 17.67 },
      { subject: "İnkılap / Din / İng.", questionCount: 30, correct: 29, wrong: 1, blank: 0, net: 28.67 },
    ],
    aiDetectedMissingTopics: ["LGS.MAT.8.1.2 - Üslü İfadeler Yeni Nesil Problemler"],
  },
];

const SEED_MISSING_TOPICS: MissingTopicAnalysisItem[] = [
  {
    id: "mt-1",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    examType: "TYT",
    subject: "Temel Matematik",
    topicCode: "MAT.10.2.3",
    topicName: "Hız, Hareket ve Rutin Olmayan Problemler",
    accuracyRate: 38,
    severity: "Kritik Eksik",
    recommendedQuestionCount: 80,
    videoSolutionAvailable: true,
    videoTitle: "EduMy Orijinal Çözüm: Hız Problemleri Taktikleri (18 Soru)",
    videoDuration: "34 dk",
    addedToWeeklyPlan: true,
  },
  {
    id: "mt-2",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    examType: "AYT",
    subject: "AYT Matematik",
    topicCode: "MAT.12.3.2",
    topicName: "Türevin Geometrik Yorumu & Maksimum-Minimum",
    accuracyRate: 44,
    severity: "Kritik Eksik",
    recommendedQuestionCount: 90,
    videoSolutionAvailable: true,
    videoTitle: "Türev Geometrik Yorum Kazanım Kampı & Video Çözümleri",
    videoDuration: "46 dk",
    addedToWeeklyPlan: false,
  },
  {
    id: "mt-3",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    examType: "TYT",
    subject: "Fen Bilimleri (Fizik)",
    topicCode: "FİZ.10.1.4",
    topicName: "Optik: Kırılma, Renk ve Mercekler",
    accuracyRate: 52,
    severity: "Geliştirilmeli",
    recommendedQuestionCount: 60,
    videoSolutionAvailable: true,
    videoTitle: "Optik Mercekler 25 Orijinal Soru Video Çözümü",
    videoDuration: "29 dk",
    addedToWeeklyPlan: false,
  },
  {
    id: "mt-4",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    examType: "AYT",
    subject: "AYT Kimya",
    topicCode: "KİM.11.4.1",
    topicName: "Kimyasal Tepkimelerde Denge ve Le Chatelier",
    accuracyRate: 58,
    severity: "Geliştirilmeli",
    recommendedQuestionCount: 50,
    videoSolutionAvailable: true,
    videoTitle: "Kimyasal Denge Grafik Soruları Video Çözümü",
    videoDuration: "24 dk",
    addedToWeeklyPlan: true,
  },
  {
    id: "mt-5",
    studentId: "stu-2",
    studentName: "Emre Yıldız",
    examType: "TYT",
    subject: "Geometri",
    topicCode: "GEO.10.2.1",
    topicName: "Özel Dörtgenler ve Katlama Soruları",
    accuracyRate: 32,
    severity: "Kritik Eksik",
    recommendedQuestionCount: 100,
    videoSolutionAvailable: true,
    videoTitle: "Yeni Nesil Katlama Soruları Video Çözüm Kampı",
    videoDuration: "41 dk",
    addedToWeeklyPlan: false,
  },
];

const SEED_QUESTION_POOL: QuestionPoolItem[] = [
  {
    id: "q-1",
    examType: "TYT",
    subject: "Matematik",
    topic: "Hız ve Hareket Problemleri",
    kazanimCode: "MAT.9.3.5",
    difficulty: "Zor",
    questionText:
      "Aralarında 480 km mesafe bulunan A ve B kentlerinden iki araç aynı anda birbirlerine doğru sabit hızlarla harekete başlıyor. Hızlı olan araç karşılaşmalarından 2 saat sonra B kentine vardığına ve hızları oranı 3/2 olduğuna göre, yavaş olan aracın hızı saatte kaç km'dir?",
    options: ["60", "72", "80", "90", "96"],
    correctOptionIndex: 2,
    videoSolutionTitle: "EduMy Video Çözüm #4812 • Hız Problemleri Orantı Yöntemi",
    videoSolutionSteps: [
      "1. Adım: Hızları 3v ve 2v olarak tanımlayalım. Karşılaşma süresi t olsun.",
      "2. Adım: Karşılaşma noktası B'ye 2v·t uzaklıktadır. Hızlı araç (3v) bu yolu 2 saatte alır: 3v · 2 = 2v · t ⇒ t = 3 saat.",
      "3. Adım: Toplam yol (3v + 2v) · 3 = 15v = 480 km ⇒ v = 32 km/sa bulunur.",
      "4. Adım: Yavaş aracın hızı 2.5v oranıyla 80 km/sa olarak elde edilir.",
    ],
  },
  {
    id: "q-2",
    examType: "TYT",
    subject: "Türkçe",
    topic: "Paragrafta Ana Düşünce",
    kazanimCode: "TÜR.11.1.4",
    difficulty: "Orta",
    questionText:
      "Yapay zekâ destekli hibrit öğrenme modelleri, öğrencinin yalnızca kaç soru çözdüğünü değil, hangi kazanımda neden hata yaptığını da ortaya koyar. Böylece çalışma süresi artmadan öğrenme verimi iki katına çıkar. Bu parçada vurgulanan temel düşünce aşağıdakilerden hangisidir?",
    options: [
      "Çok soru çözmek sınav başarısı için tek koşuldur.",
      "Hedefe yönelik kazanım analizi, çalışma verimini niteliksel olarak artırır.",
      "Online eğitim yüz yüze eğitimin yerini tamamen almıştır.",
      "Deneme sınavları ayda yalnızca bir kez uygulanmalıdır.",
      "Öğrenciler çalışma planlarını desteksiz hazırlamalıdır.",
    ],
    correctOptionIndex: 1,
    videoSolutionTitle: "EduMy Video Çözüm #1920 • Paragraf Anahtar Kavram Analizi",
    videoSolutionSteps: [
      "1. Adım: Parçanın son cümlesindeki 'böylece' bağlacı ana düşünceyi işaret eder.",
      "2. Adım: 'Kazanımda neden hata yaptığını ortaya koyma' = Hedefe yönelik kazanım analizi.",
      "3. Adım: Doğru yanıt B seçeneğidir.",
    ],
  },
  {
    id: "q-3",
    examType: "AYT",
    subject: "Matematik",
    topic: "Türev Uygulamaları",
    kazanimCode: "MAT.12.3.2",
    difficulty: "Zor",
    questionText:
      "Gerçel sayılar kümesinde tanımlı f(x) = x³ - 6x² + 9x + 4 fonksiyonunun yerel maksimum değeri ile yerel minimum değerinin toplamı kaçtır?",
    options: ["8", "10", "12", "14", "16"],
    correctOptionIndex: 2,
    videoSolutionTitle: "EduMy Video Çözüm #7304 • Türev Ekstremum Noktaları",
    videoSolutionSteps: [
      "1. Adım: Birinci türevi sıfıra eşitleyelim: f'(x) = 3x² - 12x + 9 = 3(x-1)(x-3) = 0.",
      "2. Adım: Kritik noktalar x = 1 (yerel maksimum) ve x = 3 (yerel minimum) noktalarıdır.",
      "3. Adım: f(1) = 1 - 6 + 9 + 4 = 8 ve f(3) = 27 - 54 + 27 + 4 = 4.",
      "4. Adım: Toplamları 8 + 4 = 12 bulunur.",
    ],
  },
  {
    id: "q-4",
    examType: "TYT",
    subject: "Fen Bilimleri",
    topic: "Optik - Kırılma",
    kazanimCode: "FİZ.10.1.4",
    difficulty: "Kolay",
    questionText:
      "Az yoğun ortamdan çok yoğun saydam bir ortama normalle α açısı yaparak gönderilen tek renkli ışık ışını için aşağıdakilerden hangisi kesinlikle doğrudur?",
    options: [
      "Tam yansıma yapar.",
      "Normale yaklaşarak kırılır ve hızı azalır.",
      "Normalden uzaklaşarak kırılır.",
      "Frekansı ve dalga boyu artar.",
      "Kırılmadan yoluna devam eder.",
    ],
    correctOptionIndex: 1,
    videoSolutionTitle: "EduMy Video Çözüm #3109 • Snell Yasası ve Ortam İndisi",
    videoSolutionSteps: [
      "1. Adım: Işık az yoğun ortamdan çok yoğun ortama geçerken hızı azalır.",
      "2. Adım: Snell bağıntısına göre (n1·sin i = n2·sin r) kırılma açısı küçülür, yani ışın normale yaklaşır.",
      "3. Adım: Doğru seçenek B'dir.",
    ],
  },
];

const SEED_DAILY_QUESTION_LOGS: DailyQuestionLog[] = [
  {
    id: "ql-1",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    date: "15 Eylül 2025",
    subject: "TYT Matematik",
    topic: "Problemler",
    sourceBook: "EduMy Orijinal TYT Matematik Soru Bankası",
    correct: 72,
    wrong: 6,
    blank: 2,
    durationMinutes: 95,
  },
  {
    id: "ql-2",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    date: "15 Eylül 2025",
    subject: "TYT Türkçe",
    topic: "Paragrafta Anlam",
    sourceBook: "Bilgi Sarmal TYT Türkçe",
    correct: 46,
    wrong: 4,
    blank: 0,
    durationMinutes: 48,
  },
  {
    id: "ql-3",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    date: "14 Eylül 2025",
    subject: "AYT Fizik",
    topic: "Manyetizma ve İndüksiyon",
    sourceBook: "3D Yayınları AYT Fizik",
    correct: 38,
    wrong: 5,
    blank: 2,
    durationMinutes: 60,
  },
  {
    id: "ql-4",
    studentId: "stu-2",
    studentName: "Emre Yıldız",
    date: "14 Eylül 2025",
    subject: "TYT Geometri",
    topic: "Dörtgenler",
    sourceBook: "EduMy Geometri Fasikülü",
    correct: 42,
    wrong: 8,
    blank: 5,
    durationMinutes: 70,
  },
];

const SEED_RESOURCE_BOOKS: ResourceBookTracker[] = [
  {
    id: "rb-1",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    bookTitle: "EduMy Orijinal TYT Matematik Soru Bankası",
    publisher: "EduMy Yayınları",
    subject: "TYT Matematik",
    totalTests: 84,
    completedTests: 68,
    totalQuestions: 1680,
    solvedQuestions: 1360,
    status: "Devam Ediyor",
  },
  {
    id: "rb-2",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    bookTitle: "3D Yayınları AYT Matematik Soru Bankası",
    publisher: "3D Yayınları",
    subject: "AYT Matematik",
    totalTests: 96,
    completedTests: 54,
    totalQuestions: 1920,
    solvedQuestions: 1080,
    status: "Devam Ediyor",
  },
  {
    id: "rb-3",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    bookTitle: "Bilgi Sarmal TYT Türkçe Paragraf Kampı",
    publisher: "Bilgi Sarmal",
    subject: "TYT Türkçe",
    totalTests: 50,
    completedTests: 50,
    totalQuestions: 1000,
    solvedQuestions: 1000,
    status: "Tamamlandı",
  },
  {
    id: "rb-4",
    studentId: "stu-2",
    studentName: "Emre Yıldız",
    bookTitle: "EduMy Kurumsal 20'li TYT Deneme Seti",
    publisher: "EduMy Yayınları",
    subject: "TYT Genel",
    totalTests: 20,
    completedTests: 9,
    totalQuestions: 2400,
    solvedQuestions: 1080,
    status: "Devam Ediyor",
  },
];

const SEED_ACCOUNTING_RECORDS: AccountingRecord[] = [
  {
    id: "acc-1",
    studentId: "stu-1",
    studentName: "Zeynep Arslan",
    parentName: "Kemal Arslan",
    parentPhone: "0532 412 88 19",
    coachingPackageName: "Gold Hibrit Koçluk & Deneme Paketi (240 Gün)",
    totalAmount: 27600,
    paidAmount: 20700,
    remainingDebt: 6900,
    overdueAmount: 0,
    paymentMethod: "Kredi Kartı",
    installmentCount: 4,
    status: "Düzenli",
    installments: [
      { installmentNo: 1, dueDate: "15.07.2025", amount: 6900, status: "Ödendi", paidDate: "14.07.2025", paymentMethod: "Kredi Kartı" },
      { installmentNo: 2, dueDate: "15.08.2025", amount: 6900, status: "Ödendi", paidDate: "15.08.2025", paymentMethod: "Kredi Kartı" },
      { installmentNo: 3, dueDate: "15.09.2025", amount: 6900, status: "Ödendi", paidDate: "15.09.2025", paymentMethod: "Kredi Kartı" },
      { installmentNo: 4, dueDate: "15.10.2025", amount: 6900, status: "Bekliyor" },
    ],
  },
  {
    id: "acc-2",
    studentId: "stu-2",
    studentName: "Emre Yıldız",
    parentName: "Fatma Yıldız",
    parentPhone: "0533 618 40 22",
    coachingPackageName: "Silver Koçluk & Online Deneme Paketi (240 Gün)",
    totalAmount: 22800,
    paidAmount: 11400,
    remainingDebt: 11400,
    overdueAmount: 5700,
    paymentMethod: "Havale / EFT",
    installmentCount: 4,
    status: "Gecikmiş Ödeme",
    lastReminderSent: "12 Eylül 2025",
    installments: [
      { installmentNo: 1, dueDate: "10.07.2025", amount: 5700, status: "Ödendi", paidDate: "10.07.2025", paymentMethod: "Havale / EFT" },
      { installmentNo: 2, dueDate: "10.08.2025", amount: 5700, status: "Ödendi", paidDate: "11.08.2025", paymentMethod: "Havale / EFT" },
      { installmentNo: 3, dueDate: "10.09.2025", amount: 5700, status: "Gecikti" },
      { installmentNo: 4, dueDate: "10.10.2025", amount: 5700, status: "Bekliyor" },
    ],
  },
  {
    id: "acc-3",
    studentId: "stu-3",
    studentName: "Elif Demir",
    parentName: "Hasan Demir",
    parentPhone: "0542 890 11 34",
    coachingPackageName: "Standart LGS Birebir Koçluk Paketi",
    totalAmount: 14640,
    paidAmount: 14640,
    remainingDebt: 0,
    overdueAmount: 0,
    paymentMethod: "Online POS",
    installmentCount: 2,
    status: "Tamamlandı",
    installments: [
      { installmentNo: 1, dueDate: "01.08.2025", amount: 7320, status: "Ödendi", paidDate: "01.08.2025", paymentMethod: "Online POS" },
      { installmentNo: 2, dueDate: "01.09.2025", amount: 7320, status: "Ödendi", paidDate: "01.09.2025", paymentMethod: "Online POS" },
    ],
  },
  {
    id: "acc-4",
    studentId: "stu-4",
    studentName: "Mert Özkan",
    parentName: "Cengiz Özkan",
    parentPhone: "0505 319 77 45",
    coachingPackageName: "Silver YKS Koçluk + Özel Ders Paketi",
    totalAmount: 24000,
    paidAmount: 8000,
    remainingDebt: 16000,
    overdueAmount: 8000,
    paymentMethod: "Nakit",
    installmentCount: 3,
    status: "Gecikmiş Ödeme",
    installments: [
      { installmentNo: 1, dueDate: "05.08.2025", amount: 8000, status: "Ödendi", paidDate: "05.08.2025", paymentMethod: "Nakit" },
      { installmentNo: 2, dueDate: "05.09.2025", amount: 8000, status: "Gecikti" },
      { installmentNo: 3, dueDate: "05.10.2025", amount: 8000, status: "Bekliyor" },
    ],
  },
];

const SEED_SMS_LOGS: SmsLogItem[] = [
  {
    id: "sms-1",
    recipientName: "Kemal Arslan (Zeynep Arslan Velisi)",
    recipientRole: "Veli",
    phone: "0532 412 88 19",
    category: "Deneme Sonucu",
    message:
      "Sayın Kemal Arslan, öğrencimiz Zeynep Arslan Türkiye Geneli TYT Deneme #4 sınavında 98.50 Net (%1.42 dilim) elde etmiştir. Eksik konular haftalık planına eklenmiştir.",
    sentAt: "15 Eylül 2025 • 09:45",
    status: "İletildi",
  },
  {
    id: "sms-2",
    recipientName: "Fatma Yıldız (Emre Yıldız Velisi)",
    recipientRole: "Veli",
    phone: "0533 618 40 22",
    category: "Gecikmiş Ödeme Hatırlatıcı",
    message:
      "Sayın Fatma Yıldız, Emre Yıldız'ın Silver Koçluk Paketi 10.09.2025 vadeli 5.700 TL tutarındaki 3. taksit ödemesi gecikmiştir. Ön muhasebe birimiyle iletişime geçebilirsiniz.",
    sentAt: "14 Eylül 2025 • 16:20",
    status: "İletildi",
  },
  {
    id: "sms-3",
    recipientName: "Zeynep Arslan",
    recipientRole: "Öğrenci",
    phone: "0554 300 16 18",
    category: "Zoom Randevu Hatırlatma",
    message:
      "Merhaba Zeynep, bugün saat 10:00'da eğitim koçun Ayşe Demir ile Online Koçluk (Zoom) görüşmen başlayacaktır. Bağlantı panelinde aktiftir.",
    sentAt: "15 Eylül 2025 • 09:30",
    status: "İletildi",
  },
  {
    id: "sms-4",
    recipientName: "Cengiz Özkan (Mert Özkan Velisi)",
    recipientRole: "Veli",
    phone: "0505 319 77 45",
    category: "Gelişim Raporu",
    message:
      "Sayın Cengiz Özkan, Mert Özkan'ın bu haftaki çalışma planı tamamlama oranı %54'te kalmıştır. Haftalık gelişim karnesi veli portalınıza yüklenmiştir.",
    sentAt: "13 Eylül 2025 • 18:10",
    status: "İletildi",
  },
];

const SEED_STORE_PRODUCTS: EduStoreProduct[] = [
  {
    id: "prd-1",
    title: "EduMy Türkiye Geneli 20'li Orijinal TYT-AYT Kurumsal Deneme Seti",
    category: "Deneme Seti",
    examTarget: "YKS (TYT + AYT)",
    price: 2450,
    oldPrice: 3200,
    questionCount: 2400,
    examCount: 20,
    videoSolution: true,
    aiAnalysisIncluded: true,
    badge: "En Çok Satan • %100 Orijinal",
    stockStatus: "Stokta",
    assignedCount: 142,
  },
  {
    id: "prd-2",
    title: "EduMy LGS 15'li Yeni Nesil Beceri Temelli Deneme Paketi",
    category: "Deneme Seti",
    examTarget: "LGS (8. Sınıf)",
    price: 1850,
    oldPrice: 2300,
    questionCount: 1350,
    examCount: 15,
    videoSolution: true,
    aiAnalysisIncluded: true,
    badge: "Video Çözümlü",
    stockStatus: "Stokta",
    assignedCount: 86,
  },
  {
    id: "prd-3",
    title: "10.000+ Soru Havuzu & Yapay Zekâ Kazanım Test Oluşturucu Lisansı",
    category: "Soru Bankası",
    examTarget: "6-12. Sınıf • YKS • LGS • KPSS • DGS",
    price: 1490,
    questionCount: 10000,
    videoSolution: true,
    aiAnalysisIncluded: true,
    badge: "Dijital Havuz",
    stockStatus: "Dijital Anında Teslim",
    assignedCount: 318,
  },
  {
    id: "prd-4",
    title: "Anlayarak Hızlı Okuma ve Odaklanma Dijital Atölye Paketi",
    category: "Dijital Eğitim",
    examTarget: "Tüm Sınıflar & Sınav Grupları",
    price: 1200,
    oldPrice: 1650,
    videoSolution: true,
    aiAnalysisIncluded: false,
    badge: "Başarı Atölyesi",
    stockStatus: "Dijital Anında Teslim",
    assignedCount: 94,
  },
];

// Real dealer points from edumy.com.tr/satis-noktalari
const SEED_DEALERS: DealerSalesPoint[] = [
  {
    id: "dlr-1",
    representativeName: "Merkez Genel Müdürlük (Next Level)",
    branchTitle: "EduMy & FiKoç Başarı Atölyesi Genel Merkez",
    city: "Ankara",
    district: "Çankaya",
    address: "Kızılırmak Mah. Dumlupınar Bulvarı, Next Level C-16 No:3",
    phone: "0850 308 16 18",
    email: "destek@edumy.com.tr",
    coachCount: 42,
    studentCount: 1480,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-2",
    representativeName: "Abdurrahman Güngör",
    branchTitle: "Polatlı Başarı Atölyesi Koçluk Merkezi",
    city: "Ankara",
    district: "Polatlı",
    address: "Zafer Mahallesi Menteşe Caddesi No: 23/4",
    phone: "0539 566 99 04",
    email: "polatli@edumy.com.tr",
    coachCount: 8,
    studentCount: 240,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-3",
    representativeName: "Bahar Erkan",
    branchTitle: "Batman Merkez Eğitim Koçluğu Temsilciliği",
    city: "Batman",
    district: "Merkez",
    address: "Gültepe Mahallesi, 5333. Sokak, Şura Apt. 3/A",
    phone: "0532 455 16 18",
    email: "batman@edumy.com.tr",
    coachCount: 6,
    studentCount: 185,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-4",
    representativeName: "Ömer Gül",
    branchTitle: "Kayseri Kocasinan Hibrit Koçluk Merkezi",
    city: "Kayseri",
    district: "Kocasinan",
    address: "Erciyesevler Mah. Şehit Yzb. Levent Çetinkaya Sk. B Blok No:20A",
    phone: "0534 314 04 44",
    email: "kayseri@edumy.com.tr",
    coachCount: 11,
    studentCount: 320,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-5",
    representativeName: "Şükran Özdemir",
    branchTitle: "Adana Çukurova Başarı Atölyesi",
    city: "Adana",
    district: "Çukurova",
    address: "Çukurova Eğitim Koçluğu Kampüsü",
    phone: "0540 380 38 01",
    email: "adana@edumy.com.tr",
    coachCount: 9,
    studentCount: 275,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-6",
    representativeName: "Nedim Erdoğan",
    branchTitle: "Van İpekyolu EduMy Koçluk Temsilciliği",
    city: "Van",
    district: "İpekyolu",
    address: "Hafıziye Mah. Bilgiyolu Cad. Pırlanta Park Evleri A Blok No:6",
    phone: "0546 665 17 76",
    email: "van@edumy.com.tr",
    coachCount: 7,
    studentCount: 210,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-7",
    representativeName: "Fatih Tiryaki",
    branchTitle: "Balıkesir Karesi Eğitim Koçluk Ofisi",
    city: "Balıkesir",
    district: "Karesi",
    address: "Kocaavşar Mah. 37050. Sok. No:4",
    phone: "0543 421 60 43",
    email: "balikesir@edumy.com.tr",
    coachCount: 5,
    studentCount: 145,
    status: "Aktif Bayi",
  },
  {
    id: "dlr-8",
    representativeName: "Oktay Bostancı",
    branchTitle: "Bolu Merkez Başarı Atölyesi",
    city: "Bolu",
    district: "Merkez",
    address: "Sağlık Mahallesi Asalet Sokak No:22 D:5",
    phone: "0530 949 14 06",
    email: "bolu@edumy.com.tr",
    coachCount: 6,
    studentCount: 160,
    status: "Aktif Bayi",
  },
];

// ============================================================================
// CONTEXT INTERFACE
// ============================================================================

export interface ToastNotification {
  id: string;
  title: string;
  description: string;
  type: "success" | "info" | "warning";
}

interface EduMyBackendContextValue {
  students: StudentRecord[];
  advisors: AdvisorRecord[];
  meetings: MeetingItem[];
  tasks: TaskItem[];
  weeklyPlanSlots: WeeklyPlanSlot[];
  examResults: ExamResultRecord[];
  missingTopics: MissingTopicAnalysisItem[];
  questionPool: QuestionPoolItem[];
  dailyQuestionLogs: DailyQuestionLog[];
  resourceBooks: ResourceBookTracker[];
  accountingRecords: AccountingRecord[];
  smsLogs: SmsLogItem[];
  storeProducts: EduStoreProduct[];
  dealers: DealerSalesPoint[];
  institutions: InstitutionRecord[];
  recentActivities: SystemActivityItem[];
  smsCredits: number;
  toasts: ToastNotification[];

  // Actions (Simulated Backend Mutations)
  addStudent: (payload: {
    name: string;
    examGroup: ExamGroupType;
    gradeLevel: string;
    targetGoal: string;
    parentName: string;
    parentPhone: string;
    hybridMode: HybridModelType;
    assignedAdvisorId?: string;
    packagePrice?: number;
    packageName?: string;
  }) => void;
  addAdvisor: (payload: {
    name: string;
    title: string;
    department: string;
    city?: string;
    quota?: number;
  }) => void;
  toggleTask: (taskId: string) => void;
  addTask: (payload: {
    studentName: string;
    title: string;
    subject: string;
    resourceName: string;
    targetQuestions: number;
    dueLabel: string;
    urgency: "urgent" | "soon" | "normal";
  }) => void;
  toggleWeeklySlot: (slotId: string) => void;
  addWeeklyPlanSlot: (payload: Omit<WeeklyPlanSlot, "id" | "completed">) => void;
  generateAiWeeklyPlanForStudent: (studentId: string) => void;
  addExamResult: (payload: {
    studentId: string;
    examTitle: string;
    examType: "TYT" | "AYT" | "LGS" | "KPSS" | "DGS";
    turkceCorrect: number;
    turkceWrong: number;
    matCorrect: number;
    matWrong: number;
    fenCorrect: number;
    fenWrong: number;
    sosCorrect: number;
    sosWrong: number;
  }) => void;
  addMissingTopicToWeeklyPlan: (missingTopicId: string) => void;
  logDailyQuestions: (payload: {
    studentId: string;
    subject: string;
    topic: string;
    sourceBook: string;
    correct: number;
    wrong: number;
    blank: number;
    durationMinutes: number;
  }) => void;
  incrementResourceBookProgress: (bookId: string, addedTests: number) => void;
  addResourceBook: (payload: {
    studentId: string;
    bookTitle: string;
    publisher: string;
    subject: string;
    totalTests: number;
  }) => void;
  scheduleZoomMeeting: (payload: {
    studentName: string;
    advisorName: string;
    date: string;
    time: string;
    topic: string;
    type: "Online" | "Yüz Yüze";
    solutionCategory: OnlineSolutionCategory;
  }) => void;
  updateMeetingStatus: (meetingId: string, status: "Planlandı" | "Tamamlandı" | "İptal") => void;
  recordInstallmentPayment: (
    accountingId: string,
    installmentNo: number,
    method: "Kredi Kartı" | "Havale / EFT" | "Nakit" | "Online POS"
  ) => void;
  createAccountingPackageForStudent: (payload: {
    studentId: string;
    coachingPackageName: string;
    totalAmount: number;
    installmentCount: number;
    paymentMethod: "Kredi Kartı" | "Havale / EFT" | "Nakit" | "Online POS";
  }) => void;
  sendOverduePaymentReminderSms: (accountingId: string) => void;
  sendSmsNotification: (payload: {
    recipientName: string;
    recipientRole: "Veli" | "Öğrenci" | "Koç";
    phone: string;
    category: SmsLogItem["category"];
    message: string;
  }) => void;
  assignStoreProductToStudent: (productId: string, studentName: string) => void;
  submitDealerApplication: (payload: {
    representativeName: string;
    branchTitle: string;
    city: string;
    district: string;
    phone: string;
    email: string;
    address: string;
  }) => void;
  resetDemoBackend: () => void;
  dismissToast: (id: string) => void;
  pushToast: (title: string, description: string, type?: ToastNotification["type"]) => void;
}

const EduMyBackendContext = createContext<EduMyBackendContextValue | null>(null);

export function EduMyBackendProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<StudentRecord[]>(SEED_STUDENTS);
  const [advisors, setAdvisors] = useState<AdvisorRecord[]>(INITIAL_ADVISORS);
  const [meetings, setMeetings] = useState<MeetingItem[]>(SEED_MEETINGS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [weeklyPlanSlots, setWeeklyPlanSlots] =
    useState<WeeklyPlanSlot[]>(SEED_WEEKLY_PLAN);
  const [examResults, setExamResults] =
    useState<ExamResultRecord[]>(SEED_EXAM_RESULTS);
  const [missingTopics, setMissingTopics] =
    useState<MissingTopicAnalysisItem[]>(SEED_MISSING_TOPICS);
  const [questionPool] = useState<QuestionPoolItem[]>(SEED_QUESTION_POOL);
  const [dailyQuestionLogs, setDailyQuestionLogs] = useState<DailyQuestionLog[]>(
    SEED_DAILY_QUESTION_LOGS
  );
  const [resourceBooks, setResourceBooks] =
    useState<ResourceBookTracker[]>(SEED_RESOURCE_BOOKS);
  const [accountingRecords, setAccountingRecords] = useState<AccountingRecord[]>(
    SEED_ACCOUNTING_RECORDS
  );
  const [smsLogs, setSmsLogs] = useState<SmsLogItem[]>(SEED_SMS_LOGS);
  const [storeProducts, setStoreProducts] =
    useState<EduStoreProduct[]>(SEED_STORE_PRODUCTS);
  const [dealers, setDealers] = useState<DealerSalesPoint[]>(SEED_DEALERS);
  const [institutions, setInstitutions] = useState<InstitutionRecord[]>(
    SYSOP_RECENT_INSTITUTIONS
  );
  const [recentActivities, setRecentActivities] = useState<SystemActivityItem[]>(
    SYSOP_RECENT_ACTIVITIES
  );
  const [smsCredits, setSmsCredits] = useState<number>(4850);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const pushToast = (
    title: string,
    description: string,
    type: ToastNotification["type"] = "success"
  ) => {
    const id = `tst-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [{ id, title, description, type }, ...prev.slice(0, 3)]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load persisted state from localStorage on client mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.students) setStudents(parsed.students);
          if (parsed.advisors) setAdvisors(parsed.advisors);
          if (parsed.meetings) setMeetings(parsed.meetings);
          if (parsed.tasks) setTasks(parsed.tasks);
          if (parsed.weeklyPlanSlots) setWeeklyPlanSlots(parsed.weeklyPlanSlots);
          if (parsed.examResults) setExamResults(parsed.examResults);
          if (parsed.missingTopics) setMissingTopics(parsed.missingTopics);
          if (parsed.dailyQuestionLogs)
            setDailyQuestionLogs(parsed.dailyQuestionLogs);
          if (parsed.resourceBooks) setResourceBooks(parsed.resourceBooks);
          if (parsed.accountingRecords)
            setAccountingRecords(parsed.accountingRecords);
          if (parsed.smsLogs) setSmsLogs(parsed.smsLogs);
          if (parsed.storeProducts) setStoreProducts(parsed.storeProducts);
          if (parsed.dealers) setDealers(parsed.dealers);
          if (parsed.institutions) setInstitutions(parsed.institutions);
          if (parsed.recentActivities)
            setRecentActivities(parsed.recentActivities);
          if (typeof parsed.smsCredits === "number")
            setSmsCredits(parsed.smsCredits);
        }
      } catch {
        // ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Save state to localStorage whenever anything changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          students,
          advisors,
          meetings,
          tasks,
          weeklyPlanSlots,
          examResults,
          missingTopics,
          dailyQuestionLogs,
          resourceBooks,
          accountingRecords,
          smsLogs,
          storeProducts,
          dealers,
          institutions,
          recentActivities,
          smsCredits,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [
    hydrated,
    students,
    advisors,
    meetings,
    tasks,
    weeklyPlanSlots,
    examResults,
    missingTopics,
    dailyQuestionLogs,
    resourceBooks,
    accountingRecords,
    smsLogs,
    storeProducts,
    dealers,
    institutions,
    recentActivities,
    smsCredits,
  ]);

  // 1. Add Student (+ optional Pre-Accounting Record + SMS welcome)
  const addStudent: EduMyBackendContextValue["addStudent"] = (payload) => {
    const targetAdv =
      advisors.find((a) => a.id === payload.assignedAdvisorId) || advisors[0];
    const newId = `stu-${Date.now()}`;
    const newStu: StudentRecord = {
      id: newId,
      name: payload.name.trim(),
      department: `${payload.examGroup} • ${payload.targetGoal || "Hedef Planlanıyor"}`,
      examGroup: payload.examGroup,
      gradeLevel: payload.gradeLevel || "12. Sınıf",
      targetGoal: payload.targetGoal || "İlk 5.000 Hedefi",
      gpa: 3.3,
      lastNet: 78.5,
      targetNet: 102.0,
      weeklyPlanCompletion: 85,
      parentName: payload.parentName || "Veli Kaydı",
      parentPhone: payload.parentPhone || "0532 000 00 00",
      hybridMode: payload.hybridMode,
      lastMeeting: "Bugün kaydedildi",
      status: "İyi",
      assignedAdvisorId: targetAdv?.id,
      assignedAdvisorName: targetAdv?.name || "Ayşe Demir",
      email: `${payload.name.toLowerCase().replace(/\s+/g, ".")}@student.edumy.com`,
      completedCourses: 12,
      totalCourses: 24,
    };

    setStudents((prev) => [newStu, ...prev]);

    if (targetAdv) {
      setAdvisors((prev) =>
        prev.map((a) =>
          a.id === targetAdv.id ? { ...a, studentCount: a.studentCount + 1 } : a
        )
      );
    }

    if (payload.packagePrice && payload.packagePrice > 0) {
      const amount = payload.packagePrice;
      const perInst = Math.round(amount / 3);
      const newAcc: AccountingRecord = {
        id: `acc-${Date.now()}`,
        studentId: newId,
        studentName: newStu.name,
        parentName: newStu.parentName || "Veli",
        parentPhone: newStu.parentPhone || "0532 000 00 00",
        coachingPackageName:
          payload.packageName || "Silver Hibrit Koçluk Paketi (240 Gün)",
        totalAmount: amount,
        paidAmount: perInst,
        remainingDebt: amount - perInst,
        overdueAmount: 0,
        paymentMethod: "Kredi Kartı",
        installmentCount: 3,
        status: "Düzenli",
        installments: [
          {
            installmentNo: 1,
            dueDate: "Bugün (Peşinat)",
            amount: perInst,
            status: "Ödendi",
            paidDate: "Bugün",
            paymentMethod: "Kredi Kartı",
          },
          {
            installmentNo: 2,
            dueDate: "15.10.2025",
            amount: perInst,
            status: "Bekliyor",
          },
          {
            installmentNo: 3,
            dueDate: "15.11.2025",
            amount: amount - perInst * 2,
            status: "Bekliyor",
          },
        ],
      };
      setAccountingRecords((prev) => [newAcc, ...prev]);
    }

    setRecentActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: `Yeni öğrenci kaydı (${payload.examGroup})`,
        OrganizationOrUser: `${newStu.name} • Koç: ${targetAdv?.name || "Ayşe Demir"}`,
        timeAgo: "Şimdi",
        type: "advisor",
      },
      ...prev,
    ]);

    pushToast(
      "Öğrenci Kaydı Oluşturuldu",
      `${newStu.name} (${payload.examGroup}) sisteme eklendi ve koç ataması tamamlandı.`
    );
  };

  // 2. Add Advisor / Coach
  const addAdvisor: EduMyBackendContextValue["addAdvisor"] = (payload) => {
    const newAdv: AdvisorRecord = {
      id: `adv-${Date.now()}`,
      name: payload.name.trim(),
      title: payload.title.trim() || "Uzman Eğitim Koçu",
      department: payload.department,
      mode: "institution",
      studentCount: 0,
      studentQuota: payload.quota || 50,
      monthlyMeetings: 0,
      rating: 5.0,
      status: "Aktif",
      packageTier: "Kurumsal Bayi Koç Lisansı",
      city: payload.city || "Ankara",
    };
    setAdvisors((prev) => [newAdv, ...prev]);
    pushToast(
      "Yeni Eğitim Koçu Tanımlandı",
      `${newAdv.name} kurumsal lisansınıza alt koç olarak eklendi.`
    );
  };

  // 3. Tasks & Homework
  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const addTask: EduMyBackendContextValue["addTask"] = (payload) => {
    const created: TaskItem = {
      id: `tsk-${Date.now()}`,
      studentName: payload.studentName,
      title: `${payload.subject}: ${payload.title} (${payload.resourceName} • ${payload.targetQuestions} Soru)`,
      subject: payload.subject,
      resourceName: payload.resourceName,
      targetQuestions: payload.targetQuestions,
      dueLabel: payload.dueLabel,
      urgency: payload.urgency,
      completed: false,
    };
    setTasks((prev) => [created, ...prev]);
    pushToast(
      "Yeni Ödev Atandı",
      `${payload.studentName} için ${payload.targetQuestions} soruluk ödev ataması yapıldı.`
    );
  };

  // 4. Weekly Study Plan & AI Generator
  const toggleWeeklySlot = (slotId: string) => {
    setWeeklyPlanSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, completed: !s.completed } : s))
    );
  };

  const addWeeklyPlanSlot: EduMyBackendContextValue["addWeeklyPlanSlot"] = (
    payload
  ) => {
    const newSlot: WeeklyPlanSlot = {
      ...payload,
      id: `wp-${Date.now()}`,
      completed: false,
    };
    setWeeklyPlanSlots((prev) => [newSlot, ...prev]);
    pushToast(
      "Haftalık Plana Eklendi",
      `${payload.day} günü için "${payload.subject} - ${payload.topic}" çalışma bloğu eklendi.`
    );
  };

  const generateAiWeeklyPlanForStudent = (studentId: string) => {
    const stu = students.find((s) => s.id === studentId) || students[0];
    const stuMissing = missingTopics.filter((m) => m.studentId === stu.id);
    const generatedSlots: WeeklyPlanSlot[] = [
      {
        id: `wp-ai-1-${Date.now()}`,
        studentId: stu.id,
        studentName: stu.name,
        day: "Salı",
        timeRange: "17:00 - 19:00",
        subject: stuMissing[0]?.subject || "TYT Matematik",
        topic: `${stuMissing[0]?.topicName || "Rutin Olmayan Problemler"} (AI Telafi Etüdü)`,
        activityType: "Konu Çalışması",
        resourceBook: "EduMy Yapay Zekâ Telafi Fasikülü",
        targetQuestions: 60,
        completed: false,
        aiGenerated: true,
      },
      {
        id: `wp-ai-2-${Date.now()}`,
        studentId: stu.id,
        studentName: stu.name,
        day: "Perşembe",
        timeRange: "18:00 - 19:30",
        subject: stuMissing[1]?.subject || "AYT Matematik",
        topic: `${stuMissing[1]?.topicName || "Türev Maksimum-Minimum"} (Video Çözüm + Test)`,
        activityType: "Video Çözüm",
        resourceBook: "EduMy Video Çözüm Kütüphanesi",
        targetQuestions: 45,
        completed: false,
        aiGenerated: true,
      },
      {
        id: `wp-ai-3-${Date.now()}`,
        studentId: stu.id,
        studentName: stu.name,
        day: "Cumartesi",
        timeRange: "14:00 - 16:30",
        subject: "Kazanım Tarama",
        topic: "Yapay Zekâ Eksik Konu Kapatma Denemesi",
        activityType: "Deneme Sınavı",
        resourceBook: "EduMy 10.000 Soru Havuzu",
        targetQuestions: 80,
        completed: false,
        aiGenerated: true,
      },
    ];
    setWeeklyPlanSlots((prev) => [...generatedSlots, ...prev]);
    pushToast(
      "Yapay Zekâ Haftalık Planı Oluşturdu",
      `${stu.name} öğrencisinin son deneme eksik kazanımlarına göre 3 yeni AI telafi bloğu takvime yerleştirildi.`
    );
  };

  // 5. Exam Evaluation & Automatic AI Missing Topic Detection
  const addExamResult: EduMyBackendContextValue["addExamResult"] = (payload) => {
    const stu = students.find((s) => s.id === payload.studentId) || students[0];
    const tNet = payload.turkceCorrect - payload.turkceWrong * 0.25;
    const mNet = payload.matCorrect - payload.matWrong * 0.25;
    const fNet = payload.fenCorrect - payload.fenWrong * 0.25;
    const sNet = payload.sosCorrect - payload.sosWrong * 0.25;
    const totalCorrect =
      payload.turkceCorrect +
      payload.matCorrect +
      payload.fenCorrect +
      payload.sosCorrect;
    const totalWrong =
      payload.turkceWrong +
      payload.matWrong +
      payload.fenWrong +
      payload.sosWrong;
    const totalNet = Number((tNet + mNet + fNet + sNet).toFixed(2));
    const score = Number((100 + totalNet * 3.45).toFixed(1));

    const aiTopics: string[] = [];
    if (mNet < 30) aiTopics.push("MAT.10.2.3 - Problemler ve Fonksiyon Grafikleri");
    if (fNet < 15) aiTopics.push("FİZ.10.1.4 - Optik ve Elektrik Devreleri");
    if (tNet < 32) aiTopics.push("TÜR.11.1.2 - Paragrafta Çoklu Yorum Soruları");
    if (aiTopics.length === 0) {
      aiTopics.push("MAT.12.3.4 - İleri Düzey Olimpiyat Tarzı Yorum Soruları");
    }

    const newExam: ExamResultRecord = {
      id: `ex-${Date.now()}`,
      examTitle: payload.examTitle,
      examType: payload.examType,
      studentId: stu.id,
      studentName: stu.name,
      date: "Bugün",
      totalCorrect,
      totalWrong,
      totalBlank: Math.max(0, 120 - (totalCorrect + totalWrong)),
      totalNet,
      score,
      percentileRank: totalNet >= 95 ? "%1.25" : totalNet >= 80 ? "%5.40" : "%12.80",
      isOriginalEdumyExam: true,
      subjects: [
        {
          subject: "Türkçe",
          questionCount: 40,
          correct: payload.turkceCorrect,
          wrong: payload.turkceWrong,
          blank: Math.max(0, 40 - payload.turkceCorrect - payload.turkceWrong),
          net: Number(tNet.toFixed(2)),
        },
        {
          subject: "Sosyal Bilimler",
          questionCount: 20,
          correct: payload.sosCorrect,
          wrong: payload.sosWrong,
          blank: Math.max(0, 20 - payload.sosCorrect - payload.sosWrong),
          net: Number(sNet.toFixed(2)),
        },
        {
          subject: "Temel Matematik",
          questionCount: 40,
          correct: payload.matCorrect,
          wrong: payload.matWrong,
          blank: Math.max(0, 40 - payload.matCorrect - payload.matWrong),
          net: Number(mNet.toFixed(2)),
        },
        {
          subject: "Fen Bilimleri",
          questionCount: 20,
          correct: payload.fenCorrect,
          wrong: payload.fenWrong,
          blank: Math.max(0, 20 - payload.fenCorrect - payload.fenWrong),
          net: Number(fNet.toFixed(2)),
        },
      ],
      aiDetectedMissingTopics: aiTopics,
    };

    setExamResults((prev) => [newExam, ...prev]);

    // Update student's latest net
    setStudents((prev) =>
      prev.map((s) => (s.id === stu.id ? { ...s, lastNet: totalNet } : s))
    );

    // Auto-create AI missing topic entry
    const newMissing: MissingTopicAnalysisItem = {
      id: `mt-${Date.now()}`,
      studentId: stu.id,
      studentName: stu.name,
      examType: payload.examType,
      subject: mNet < 30 ? "Temel Matematik" : "Fen Bilimleri",
      topicCode: mNet < 30 ? "MAT.10.2.9" : "FEN.11.2.1",
      topicName: aiTopics[0],
      accuracyRate: mNet < 30 ? 41 : 55,
      severity: mNet < 30 ? "Kritik Eksik" : "Geliştirilmeli",
      recommendedQuestionCount: 75,
      videoSolutionAvailable: true,
      videoTitle: `${payload.examTitle} - Yapay Zekâ Eksik Kazanım Video Çözümü`,
      videoDuration: "32 dk",
      addedToWeeklyPlan: false,
    };
    setMissingTopics((prev) => [newMissing, ...prev]);

    pushToast(
      "Deneme Değerlendirildi & AI Analizi Üretildi",
      `${stu.name}: ${totalNet} Net (${score} Puan). Yapay zekâ ${aiTopics.length} eksik kazanım tespit etti.`
    );
  };

  const addMissingTopicToWeeklyPlan = (missingTopicId: string) => {
    const item = missingTopics.find((m) => m.id === missingTopicId);
    if (!item) return;

    setMissingTopics((prev) =>
      prev.map((m) =>
        m.id === missingTopicId ? { ...m, addedToWeeklyPlan: true } : m
      )
    );

    const slot: WeeklyPlanSlot = {
      id: `wp-mt-${Date.now()}`,
      studentId: item.studentId,
      studentName: item.studentName,
      day: "Çarşamba",
      timeRange: "16:30 - 18:30",
      subject: item.subject,
      topic: `${item.topicName} (AI Eksik Konu Telafisi)`,
      activityType: "Soru Çözümü",
      resourceBook: "EduMy Kazanım Soru Havuzu",
      targetQuestions: item.recommendedQuestionCount,
      completed: false,
      aiGenerated: true,
    };
    setWeeklyPlanSlots((prev) => [slot, ...prev]);
    pushToast(
      "Eksik Konu Haftalık Plana Eklendi",
      `"${item.topicName}" için ${item.recommendedQuestionCount} soruluk etüt Çarşamba planına eklendi.`
    );
  };

  // 6. Question & Resource Book Tracking
  const logDailyQuestions: EduMyBackendContextValue["logDailyQuestions"] = (
    payload
  ) => {
    const stu = students.find((s) => s.id === payload.studentId) || students[0];
    const created: DailyQuestionLog = {
      id: `ql-${Date.now()}`,
      studentId: stu.id,
      studentName: stu.name,
      date: "Bugün",
      subject: payload.subject,
      topic: payload.topic,
      sourceBook: payload.sourceBook,
      correct: payload.correct,
      wrong: payload.wrong,
      blank: payload.blank,
      durationMinutes: payload.durationMinutes,
    };
    setDailyQuestionLogs((prev) => [created, ...prev]);
    const total = payload.correct + payload.wrong + payload.blank;
    pushToast(
      "Soru Çözümü Kaydedildi",
      `${stu.name} için ${payload.subject} dersinden ${total} soru (${payload.correct} Doğru) sisteme işlendi.`
    );
  };

  const incrementResourceBookProgress = (
    bookId: string,
    addedTests: number
  ) => {
    setResourceBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        const nextTests = Math.min(b.totalTests, b.completedTests + addedTests);
        const nextSolved = Math.min(
          b.totalQuestions,
          nextTests * Math.round(b.totalQuestions / b.totalTests)
        );
        return {
          ...b,
          completedTests: nextTests,
          solvedQuestions: nextSolved,
          status: nextTests >= b.totalTests ? "Tamamlandı" : "Devam Ediyor",
        };
      })
    );
    pushToast(
      "Kaynak Kitap İlerlemesi Güncellendi",
      `+${addedTests} test tamamlandı olarak işaretlendi.`
    );
  };

  const addResourceBook: EduMyBackendContextValue["addResourceBook"] = (
    payload
  ) => {
    const stu = students.find((s) => s.id === payload.studentId) || students[0];
    const newBook: ResourceBookTracker = {
      id: `rb-${Date.now()}`,
      studentId: stu.id,
      studentName: stu.name,
      bookTitle: payload.bookTitle,
      publisher: payload.publisher,
      subject: payload.subject,
      totalTests: payload.totalTests,
      completedTests: 0,
      totalQuestions: payload.totalTests * 20,
      solvedQuestions: 0,
      status: "Yeni Başladı",
    };
    setResourceBooks((prev) => [newBook, ...prev]);
    pushToast(
      "Yeni Kaynak Kitap Atandı",
      `${stu.name} öğrencisine "${payload.bookTitle}" (${payload.totalTests} Test) tanımlandı.`
    );
  };

  // 7. Smart Calendar & Zoom Integration
  const scheduleZoomMeeting: EduMyBackendContextValue["scheduleZoomMeeting"] = (
    payload
  ) => {
    const randomZoomId = Math.floor(100000000 + Math.random() * 900000000);
    const created: MeetingItem = {
      id: `mtg-${Date.now()}`,
      time: payload.time,
      date: payload.date,
      studentName: payload.studentName,
      advisorName: payload.advisorName,
      topic: payload.topic,
      type: payload.type,
      solutionCategory: payload.solutionCategory,
      zoomLink:
        payload.type === "Online"
          ? `https://zoom.us/j/${randomZoomId}?pwd=edumy2026`
          : undefined,
      zoomMeetingId:
        payload.type === "Online"
          ? String(randomZoomId).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")
          : undefined,
      zoomPasscode: payload.type === "Online" ? "EDUMY26" : undefined,
      status: "Planlandı",
    };
    setMeetings((prev) => [created, ...prev]);
    pushToast(
      payload.type === "Online"
        ? "Zoom Canlı Randevusu Oluşturuldu"
        : "Yüz Yüze Koçluk Randevusu Planlandı",
      `${payload.studentName} ile ${payload.date} ${payload.time} (${payload.solutionCategory}) takvime eklendi.`
    );
  };

  const updateMeetingStatus: EduMyBackendContextValue["updateMeetingStatus"] = (
    meetingId,
    status
  ) => {
    setMeetings((prev) =>
      prev.map((m) => (m.id === meetingId ? { ...m, status } : m))
    );
    pushToast("Randevu Durumu Güncellendi", `Görüşme durumu: ${status}`);
  };

  // 8. Pre-Accounting (Ön Muhasebe: Tahsilat, Taksit, Borçlandırma, Gecikmiş Hatırlatıcı)
  const recordInstallmentPayment: EduMyBackendContextValue["recordInstallmentPayment"] =
    (accountingId, installmentNo, method) => {
      setAccountingRecords((prev) =>
        prev.map((rec) => {
          if (rec.id !== accountingId) return rec;
          let newlyPaid = 0;
          const updatedInst = rec.installments.map((inst) => {
            if (inst.installmentNo === installmentNo && inst.status !== "Ödendi") {
              newlyPaid = inst.amount;
              return {
                ...inst,
                status: "Ödendi" as const,
                paidDate: "Bugün",
                paymentMethod: method,
              };
            }
            return inst;
          });
          const nextPaid = rec.paidAmount + newlyPaid;
          const nextRemaining = Math.max(0, rec.totalAmount - nextPaid);
          const nextOverdue = updatedInst
            .filter((i) => i.status === "Gecikti")
            .reduce((acc, i) => acc + i.amount, 0);
          return {
            ...rec,
            paidAmount: nextPaid,
            remainingDebt: nextRemaining,
            overdueAmount: nextOverdue,
            status:
              nextRemaining === 0
                ? "Tamamlandı"
                : nextOverdue > 0
                  ? "Gecikmiş Ödeme"
                  : "Düzenli",
            installments: updatedInst,
          };
        })
      );
      pushToast(
        "Tahsilat Kasaya İşlendi",
        `${installmentNo}. Taksit ödemesi (${method}) tahsil edildi ve toplam kasa güncellendi.`
      );
    };

  const createAccountingPackageForStudent: EduMyBackendContextValue["createAccountingPackageForStudent"] =
    (payload) => {
      const stu =
        students.find((s) => s.id === payload.studentId) || students[0];
      const count = Math.max(1, payload.installmentCount);
      const perAmount = Math.round(payload.totalAmount / count);
      const installments = Array.from({ length: count }).map((_, idx) => ({
        installmentNo: idx + 1,
        dueDate:
          idx === 0
            ? "Bugün (1. Taksit)"
            : `${15}.${String(((9 + idx - 1) % 12) + 1).padStart(2, "0")}.2025`,
        amount:
          idx === count - 1
            ? payload.totalAmount - perAmount * (count - 1)
            : perAmount,
        status: idx === 0 ? ("Ödendi" as const) : ("Bekliyor" as const),
        paidDate: idx === 0 ? "Bugün" : undefined,
        paymentMethod: idx === 0 ? payload.paymentMethod : undefined,
      }));

      const newRec: AccountingRecord = {
        id: `acc-${Date.now()}`,
        studentId: stu.id,
        studentName: stu.name,
        parentName: stu.parentName || "Veli",
        parentPhone: stu.parentPhone || "0532 400 00 00",
        coachingPackageName: payload.coachingPackageName,
        totalAmount: payload.totalAmount,
        paidAmount: perAmount,
        remainingDebt: payload.totalAmount - perAmount,
        overdueAmount: 0,
        paymentMethod: payload.paymentMethod,
        installmentCount: count,
        status: count === 1 ? "Tamamlandı" : "Düzenli",
        installments,
      };
      setAccountingRecords((prev) => [newRec, ...prev]);
      pushToast(
        "Koçluk Paketi & Taksit Planı Oluşturuldu",
        `${stu.name} için ₺${payload.totalAmount.toLocaleString("tr-TR")} (${count} Taksit) ön muhasebeye kaydedildi.`
      );
    };

  const sendOverduePaymentReminderSms = (accountingId: string) => {
    const rec = accountingRecords.find((a) => a.id === accountingId);
    if (!rec) return;

    setAccountingRecords((prev) =>
      prev.map((a) =>
        a.id === accountingId ? { ...a, lastReminderSent: "Bugün (Az önce)" } : a
      )
    );

    const sms: SmsLogItem = {
      id: `sms-${Date.now()}`,
      recipientName: `${rec.parentName} (${rec.studentName} Velisi)`,
      recipientRole: "Veli",
      phone: rec.parentPhone,
      category: "Gecikmiş Ödeme Hatırlatıcı",
      message: `Sayın ${rec.parentName}, öğrencimiz ${rec.studentName}'ın ${rec.coachingPackageName} kapsamında ₺${rec.overdueAmount || rec.remainingDebt} gecikmiş/bekleyen taksit ödemesi bulunmaktadır. İyi günler dileriz.`,
      sentAt: "Şimdi",
      status: "İletildi",
    };
    setSmsLogs((prev) => [sms, ...prev]);
    setSmsCredits((c) => Math.max(0, c - 1));
    pushToast(
      "Gecikmiş Ödeme Hatırlatıcı SMS Gönderildi",
      `${rec.parentName} (${rec.parentPhone}) numarasına ödeme hatırlatma SMS'i iletildi.`
    );
  };

  // 9. SMS System
  const sendSmsNotification: EduMyBackendContextValue["sendSmsNotification"] = (
    payload
  ) => {
    const sms: SmsLogItem = {
      id: `sms-${Date.now()}`,
      recipientName: payload.recipientName,
      recipientRole: payload.recipientRole,
      phone: payload.phone,
      category: payload.category,
      message: payload.message,
      sentAt: "Şimdi",
      status: "İletildi",
    };
    setSmsLogs((prev) => [sms, ...prev]);
    setSmsCredits((c) => Math.max(0, c - 1));
    pushToast(
      "SMS Başarıyla Gönderildi",
      `${payload.recipientName} (${payload.phone}) alıcısına "${payload.category}" mesajı iletildi.`
    );
  };

  // 10. Edu Mağaza Product Assignment
  const assignStoreProductToStudent = (
    productId: string,
    studentName: string
  ) => {
    const prod = storeProducts.find((p) => p.id === productId);
    if (!prod) return;
    setStoreProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, assignedCount: p.assignedCount + 1 } : p
      )
    );
    pushToast(
      "Edu Mağaza Materyali Tanımlandı",
      `"${prod.title}" paketi ${studentName} öğrencisinin hesabına ve kaynak listesine tanımlandı.`
    );
  };

  // 11. Dealer / Başarı Atölyesi Application
  const submitDealerApplication: EduMyBackendContextValue["submitDealerApplication"] =
    (payload) => {
      const created: DealerSalesPoint = {
        id: `dlr-${Date.now()}`,
        representativeName: payload.representativeName,
        branchTitle:
          payload.branchTitle || `${payload.city} EduMy Başarı Atölyesi`,
        city: payload.city,
        district: payload.district,
        address: payload.address || `${payload.district} / ${payload.city}`,
        phone: payload.phone,
        email: payload.email,
        coachCount: 1,
        studentCount: 0,
        status: "Yeni Başvuru",
      };
      setDealers((prev) => [created, ...prev]);
      setInstitutions((prev) => [
        {
          id: `inst-${Date.now()}`,
          name: created.branchTitle,
          type: "Başarı Atölyesi Bayi",
          advisorCount: 1,
          studentCount: 0,
          packageTier: "Bayi Temsilcilik Lisansı",
          joinedAgo: "Şimdi",
          mrr: "₺27.600",
        },
        ...prev,
      ]);
      pushToast(
        "Bayilik Başvurusu Alındı",
        `${payload.city} / ${payload.district} Başarı Atölyesi Temsilcilik başvurusu yönetim paneline kaydedildi.`
      );
    };

  const resetDemoBackend = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setStudents(SEED_STUDENTS);
    setAdvisors(INITIAL_ADVISORS);
    setMeetings(SEED_MEETINGS);
    setTasks(INITIAL_TASKS);
    setWeeklyPlanSlots(SEED_WEEKLY_PLAN);
    setExamResults(SEED_EXAM_RESULTS);
    setMissingTopics(SEED_MISSING_TOPICS);
    setDailyQuestionLogs(SEED_DAILY_QUESTION_LOGS);
    setResourceBooks(SEED_RESOURCE_BOOKS);
    setAccountingRecords(SEED_ACCOUNTING_RECORDS);
    setSmsLogs(SEED_SMS_LOGS);
    setStoreProducts(SEED_STORE_PRODUCTS);
    setDealers(SEED_DEALERS);
    setInstitutions(SYSOP_RECENT_INSTITUTIONS);
    setRecentActivities(SYSOP_RECENT_ACTIVITIES);
    setSmsCredits(4850);
    pushToast(
      "Demo Veritabanı Sıfırlandı",
      "Tüm modüller başlangıç EduMy verilerine geri döndürüldü.",
      "info"
    );
  };

  return (
    <EduMyBackendContext.Provider
      value={{
        students,
        advisors,
        meetings,
        tasks,
        weeklyPlanSlots,
        examResults,
        missingTopics,
        questionPool,
        dailyQuestionLogs,
        resourceBooks,
        accountingRecords,
        smsLogs,
        storeProducts,
        dealers,
        institutions,
        recentActivities,
        smsCredits,
        toasts,
        addStudent,
        addAdvisor,
        toggleTask,
        addTask,
        toggleWeeklySlot,
        addWeeklyPlanSlot,
        generateAiWeeklyPlanForStudent,
        addExamResult,
        addMissingTopicToWeeklyPlan,
        logDailyQuestions,
        incrementResourceBookProgress,
        addResourceBook,
        scheduleZoomMeeting,
        updateMeetingStatus,
        recordInstallmentPayment,
        createAccountingPackageForStudent,
        sendOverduePaymentReminderSms,
        sendSmsNotification,
        assignStoreProductToStudent,
        submitDealerApplication,
        resetDemoBackend,
        dismissToast,
        pushToast,
      }}
    >
      {children}

      {/* Global Simulated Backend Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto rounded-2xl bg-[#0b2e22] text-white p-4 shadow-2xl border border-emerald-400/30 flex items-start justify-between gap-3 animate-in fade-in slide-in-from-bottom-2"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-xs font-bold text-white">{t.title}</p>
                </div>
                <p className="text-[11px] text-emerald-100/85 leading-relaxed">
                  {t.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-[11px] text-emerald-200/70 hover:text-white shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </EduMyBackendContext.Provider>
  );
}

export function useEduMyBackend() {
  const ctx = useContext(EduMyBackendContext);
  if (!ctx) {
    throw new Error("useEduMyBackend must be used inside EduMyBackendProvider");
  }
  return ctx;
}
