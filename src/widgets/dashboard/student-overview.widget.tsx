"use client";

import { useState } from "react";
import {
  Calendar,
  Video,
  Bell,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  FileCheck2,
  Target,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { SmoothLineChart } from "@/components/ui/charts";
import {
  ANNOUNCEMENTS_LIST,
  STUDENT_GPA_SERIES,
  STUDENT_STATS,
} from "@/constants";
import { useEduMyBackend } from "@/context/edumy-backend.context";

export function StudentDashboardView({
  onNavigateSection,
}: {
  onNavigateSection?: (section: string) => void;
}) {
  const {
    weeklyPlanSlots,
    missingTopics,
    examResults,
    toggleWeeklySlot,
    scheduleZoomMeeting,
  } = useEduMyBackend();

  const [meetingStatus, setMeetingStatus] = useState<
    "active" | "cancelled" | "requested"
  >("active");
  const [selectedMetric, setSelectedMetric] = useState<"NET" | "GPA">("NET");
  const [requestTopic, setRequestTopic] = useState("");
  const [showRequestForm, setShowRequestForm] = useState(false);

  const mySlots = weeklyPlanSlots.filter((s) => s.studentId === "stu-1");
  const myMissing = missingTopics.filter((m) => m.studentId === "stu-1");
  const myLatestExam = examResults.find((e) => e.studentId === "stu-1");

  const completedSlots = mySlots.filter((s) => s.completed).length;
  const planPct =
    mySlots.length > 0 ? Math.round((completedSlots / mySlots.length) * 100) : 88;

  const studentDynamicStats = STUDENT_STATS.map((st, idx) => {
    if (idx === 0) {
      return {
        ...st,
        label: "Son Deneme Netim",
        value: `${myLatestExam?.totalNet || 98.5} Net`,
        trend: `${myLatestExam?.percentileRank || "%1.42 Dilim"}`,
      };
    }
    if (idx === 1) {
      return {
        ...st,
        label: "Haftalık Plan Tamamlama",
        value: `%${planPct}`,
        subtext: `${completedSlots} / ${mySlots.length} etüt tamamlandı`,
      };
    }
    return st;
  });

  return (
    <div className="space-y-6">
      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Merhaba, Zeynep 👋 (YKS Sayısal • Hedef: İlk 2.000)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 italic">
            &ldquo;Eğitim koçun Ayşe Demir ve Yapay Zekâ asistanınla hedefine
            adım adım ilerliyorsun.&rdquo;
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-xs font-semibold text-[#0b2e22] self-start sm:self-auto">
          <Calendar className="w-3.5 h-3.5 text-[#165640]" />
          <span>Hibrit Eğitim Modeli • Aktif</span>
        </div>
      </div>

      {/* Quick EduMy Student Action Cards */}
      {onNavigateSection && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => onNavigateSection("student-courses")}
            className="p-3.5 rounded-2xl bg-[#f6f8f7] hover:bg-[#e6f4ee] border border-slate-200/80 text-left flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#165640]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0b2e22]">
                  Haftalık Çalışma Planım
                </p>
                <p className="text-[11px] text-slate-500">
                  Yapay zekâ destekli 7 günlük plan (%{planPct})
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#165640]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection("student-exams")}
            className="p-3.5 rounded-2xl bg-[#f6f8f7] hover:bg-[#e6f4ee] border border-slate-200/80 text-left flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                <FileCheck2 className="w-4 h-4 text-[#165640]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0b2e22]">
                  Kendi Testini Oluştur & Deneme Analizi
                </p>
                <p className="text-[11px] text-slate-500">
                  Kolay/Orta/Zor test çöz & Video çözüm izle
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#165640]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection("student-tracking")}
            className="p-3.5 rounded-2xl bg-[#f6f8f7] hover:bg-[#e6f4ee] border border-slate-200/80 text-left flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                <Target className="w-4 h-4 text-[#165640]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0b2e22]">
                  Soru, Ders & Kaynak Kitap Takibim
                </p>
                <p className="text-[11px] text-slate-500">
                  Günlük çözdüğün soruları ve kitapları işle
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#165640]" />
          </button>
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {studentDynamicStats.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Deneme Net & GPA Gelişimi + Haftalık Çalışma Planım */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Deneme Sınavı Net & Dönem Performansı"
          subtitle="Kurumsal EduMy deneme sınavlarındaki aylık gelişim grafiğiniz"
          className="lg:col-span-7"
          action={
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value as "NET" | "GPA")}
              className="text-xs font-semibold bg-[#f6f8f7] border border-slate-200 rounded-lg px-2.5 py-1.5 text-[#0b2e22] focus:outline-none"
            >
              <option value="NET">TYT Deneme Net Gelişimi</option>
              <option value="GPA">Genel Ortalama (GPA)</option>
            </select>
          }
        >
          <SmoothLineChart data={STUDENT_GPA_SERIES} minY={2.4} maxY={3.6} />
        </WidgetCard>

        <WidgetCard
          title="Bu Haftaki Koçluk Çalışma Planım"
          subtitle="Tamamladığın etütleri işaretleyerek ilerlemeni güncelle"
          className="lg:col-span-5"
          action={
            onNavigateSection ? (
              <button
                type="button"
                onClick={() => onNavigateSection("student-courses")}
                className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline"
              >
                Tüm Planı Gör
              </button>
            ) : undefined
          }
        >
          <div className="space-y-2.5">
            {mySlots.slice(0, 4).map((slot) => (
              <div
                key={slot.id}
                onClick={() => toggleWeeklySlot(slot.id)}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] hover:bg-emerald-50/40 border border-slate-200/60 cursor-pointer"
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={slot.completed}
                    onChange={() => {}}
                    className="mt-0.5 w-4 h-4 accent-[#0b2e22] rounded cursor-pointer"
                  />
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        slot.completed
                          ? "line-through text-slate-400"
                          : "text-[#0b2e22]"
                      }`}
                    >
                      {slot.day} • {slot.subject}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {slot.topic} ({slot.targetQuestions} Soru)
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white border border-slate-200 text-slate-700 shrink-0">
                  {slot.activityType}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>

      {/* AI Missing Topics Callout */}
      <WidgetCard
        title="Yapay Zekâ Tarafından Tespit Edilen Eksik Kazanımlarım"
        subtitle="Son deneme sınavında hata yaptığın konular ve video çözüm önerileri"
        action={
          onNavigateSection ? (
            <button
              type="button"
              onClick={() => onNavigateSection("student-exams")}
              className="text-xs font-bold text-[#0b2e22] hover:underline cursor-pointer"
            >
              Video Çözümleri İzle & Test Oluştur →
            </button>
          ) : undefined
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {myMissing.slice(0, 3).map((m) => (
            <div
              key={m.id}
              className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/80 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-[#0b2e22] text-white text-[10px] font-bold">
                  {m.examType} • {m.subject}
                </span>
                <span className="text-[10px] font-bold text-rose-600">
                  Başarı: %{m.accuracyRate}
                </span>
              </div>
              <p className="text-xs font-bold text-[#0b2e22]">{m.topicName}</p>
              <p className="text-[11px] text-slate-500">
                Öneri: {m.recommendedQuestionCount} Soru + Video Çözüm ({m.videoDuration})
              </p>
            </div>
          ))}
        </div>
      </WidgetCard>

      {/* Bottom Row: Yaklaşan Zoom Görüşmem & Son Duyurular */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Yaklaşan Eğitim Koçluğu Görüşmem (Zoom Entegrasyonu)"
          subtitle="Eğitim koçunuzla planlanan canlı seans"
          className="lg:col-span-6"
          action={
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Zoom Online
            </span>
          }
        >
          {meetingStatus === "active" && (
            <div className="flex flex-col justify-between h-full gap-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#f2f9f6] border border-emerald-900/10">
                <div className="w-11 h-11 rounded-xl bg-[#0b2e22] text-white flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#0b2e22]">
                    16 Eylül 2025, 14:00 • Zoom ID: 984 120 3840
                  </p>
                  <p className="text-sm font-semibold text-[#165640]">
                    Ayşe Demir (Eğitim Koçu)
                  </p>
                  <p className="text-xs text-slate-600">
                    Konu: Haftalık Deneme Analizi ve Eksik Kazanım Planlaması
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowRequestForm(true)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#f6f8f7] hover:bg-slate-200/70 text-xs font-semibold text-[#0b2e22] transition-colors cursor-pointer"
                >
                  Ek Soru Çözüm Randevusu İste
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingStatus("cancelled")}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 border border-rose-200/70 transition-colors cursor-pointer"
                >
                  Görüşmeyi Ertele
                </button>
              </div>
            </div>
          )}

          {meetingStatus === "cancelled" && (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <p className="text-xs text-slate-600">
                16 Eylül tarihli görüşmeniz ertelendi. Koçunuzdan yeni bir Zoom
                randevusu talep edebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => setMeetingStatus("active")}
                className="px-4 py-2 rounded-lg bg-[#0b2e22] text-white text-xs font-semibold cursor-pointer"
              >
                Randevuyu Geri Yükle
              </button>
            </div>
          )}

          {meetingStatus === "requested" && (
            <div className="p-5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-center space-y-2">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 mx-auto" />
              <p className="text-sm font-bold text-[#0b2e22]">
                Yeni Online Koçluk / Soru Çözüm Talebiniz İletildi!
              </p>
              <p className="text-xs text-slate-600">
                Eğitim koçunuz Ayşe Demir akıllı takvimine eklediğinde SMS ile
                bilgilendirileceksiniz.
              </p>
            </div>
          )}
        </WidgetCard>

        <WidgetCard
          title="Son Duyurular"
          subtitle="Kurum ve eğitim koçu duyuruları"
          className="lg:col-span-6"
        >
          <div className="space-y-3">
            {ANNOUNCEMENTS_LIST.map((ann) => (
              <div
                key={ann.id}
                className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#0b2e22] text-white flex items-center justify-center shrink-0 mt-0.5">
                    {ann.category === "academic" ? (
                      <BookOpen className="w-4 h-4" />
                    ) : (
                      <Bell className="w-4 h-4" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#0b2e22]">
                      {ann.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {ann.subtitle}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {ann.timeAgo}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>

      {/* Bottom Motivational Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b2e22] via-[#134735] to-[#1f7a5a] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            Hibrit Eğitim & Birebir Koçluk
          </div>
          <h3 className="text-lg sm:text-xl font-bold">
            Arada bir değil, 2&apos;de 1 başarı şansını yakala!
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/85">
            Talimatlarını eğitim koçundan al, yapay zekâ analizleriyle eksik
            konularını kapat ve hedefine en kısa sürede ulaş.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRequestForm((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0b2e22] text-xs font-bold hover:bg-emerald-50 transition-colors shrink-0 cursor-pointer"
        >
          <span>Online Soru Çözüm / Görüşme Talep Et</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {showRequestForm && (
        <div className="bg-white rounded-2xl border border-emerald-900/15 p-5 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={requestTopic}
            onChange={(e) => setRequestTopic(e.target.value)}
            placeholder="Görüşmek istediğiniz konuyu yazın (Örn: AYT Türev soru çözümü, haftalık plan revizyonu)..."
            className="flex-1 w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
          />
          <button
            type="button"
            onClick={() => {
              scheduleZoomMeeting({
                studentName: "Zeynep Arslan",
                advisorName: "Ayşe Demir",
                date: "Yarın",
                time: "16:30",
                topic:
                  requestTopic.trim() ||
                  "Öğrenci Talebi: Online Soru Çözümü & Planlama",
                type: "Online",
                solutionCategory: "Online Soru Çözümü",
              });
              setMeetingStatus("requested");
              setShowRequestForm(false);
              setRequestTopic("");
            }}
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Talebi Koça Gönder
          </button>
        </div>
      )}
    </div>
  );
}
