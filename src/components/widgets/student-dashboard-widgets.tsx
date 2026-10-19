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
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { SmoothLineChart } from "@/components/ui/charts";
import {
  ANNOUNCEMENTS_LIST,
  STUDENT_GPA_SERIES,
  STUDENT_REMAINING_COURSES,
  STUDENT_STATS,
} from "@/data/mock-data";

export function StudentDashboardView() {
  const [meetingStatus, setMeetingStatus] = useState<"active" | "cancelled" | "requested">(
    "active"
  );
  const [selectedMetric, setSelectedMetric] = useState<"GPA" | "AKTS">("GPA");
  const [requestTopic, setRequestTopic] = useState("");
  const [showRequestForm, setShowRequestForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Merhaba, Zeynep 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 italic">
            &ldquo;Bugün, daha iyi bir yarın için atılan bir adım.&rdquo;
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-xs font-semibold text-[#0b2e22] self-start sm:self-auto">
          <Calendar className="w-3.5 h-3.5 text-[#165640]" />
          <span>2025 - 2026 Güz Dönemi</span>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STUDENT_STATS.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Dönem Performansı & Kalan Dersler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Dönem Performansı"
          subtitle="Aylık genel not ortalaması (GPA) gelişimi"
          className="lg:col-span-7"
          action={
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value as "GPA" | "AKTS")}
              className="text-xs font-semibold bg-[#f6f8f7] border border-slate-200 rounded-lg px-2.5 py-1.5 text-[#0b2e22] focus:outline-none"
            >
              <option value="GPA">GPA</option>
              <option value="AKTS">AKTS Kredisi</option>
            </select>
          }
        >
          <SmoothLineChart data={STUDENT_GPA_SERIES} minY={2.4} maxY={3.6} />
        </WidgetCard>

        <WidgetCard
          title="Kalan Dersler"
          subtitle="Bu dönem ve mezuniyet için odaklanılan dersler"
          className="lg:col-span-5"
          action={
            <span className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline">
              Tümünü Gör
            </span>
          }
        >
          <div className="space-y-3">
            {STUDENT_REMAINING_COURSES.map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-8 rounded-full ${course.color}`} />
                  <div>
                    <p className="text-xs font-semibold text-[#0b2e22]">
                      {course.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {course.code} • {course.credits} Kredi
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white border border-slate-200 text-slate-700">
                  {course.status}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>

      {/* Bottom Row: Yaklaşan Görüşmem & Son Duyurular */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Yaklaşan Görüşmem"
          subtitle="Danışman öğretmeninizle planlanan birebir seans"
          className="lg:col-span-6"
          action={
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Online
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
                    16 Eylül 2025, 14:00
                  </p>
                  <p className="text-sm font-semibold text-[#165640]">
                    Ayşe Demir (Danışman Öğretmen)
                  </p>
                  <p className="text-xs text-slate-600">
                    Konu: Akademik Planlama ve Dönem Hedef Kontrolü
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowRequestForm(true)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#f6f8f7] hover:bg-slate-200/70 text-xs font-semibold text-[#0b2e22] transition-colors cursor-pointer"
                >
                  Detaylar & Not Ekle
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingStatus("cancelled")}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 border border-rose-200/70 transition-colors cursor-pointer"
                >
                  Görüşmeyi İptal Et
                </button>
              </div>
            </div>
          )}

          {meetingStatus === "cancelled" && (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <p className="text-xs text-slate-600">
                16 Eylül tarihli görüşmeniz iptal edildi. Danışmanınızdan yeni bir randevu talep
                edebilirsiniz.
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
                Yeni Görüşme Talebiniz İletildi!
              </p>
              <p className="text-xs text-slate-600">
                Danışmanınız Ayşe Demir onayladığında takviminize eklenecektir.
              </p>
            </div>
          )}
        </WidgetCard>

        <WidgetCard
          title="Son Duyurular"
          subtitle="Kurum ve danışman duyuruları"
          className="lg:col-span-6"
          action={
            <span className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline">
              Tümünü Gör
            </span>
          }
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

      {/* Bottom Motivational Banner (Matches Student Dashboard Mockup) */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b2e22] via-[#134735] to-[#1f7a5a] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            Birebir Rehberlik & Takip
          </div>
          <h3 className="text-lg sm:text-xl font-bold">
            Hedeflerine bir adım daha yaklaş.
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/85">
            Danışmanınla düzenli görüş, görevlerini tamamla ve akademik potansiyelini keşfet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRequestForm((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0b2e22] text-xs font-bold hover:bg-emerald-50 transition-colors shrink-0 cursor-pointer"
        >
          <span>Yeni Görüşme Talep Et</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {showRequestForm && (
        <div className="bg-white rounded-2xl border border-emerald-900/15 p-5 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={requestTopic}
            onChange={(e) => setRequestTopic(e.target.value)}
            placeholder="Görüşmek istediğiniz konuyu yazın (Örn: Staj planlaması, ders seçimi)..."
            className="flex-1 w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
          />
          <button
            type="button"
            onClick={() => {
              setMeetingStatus("requested");
              setShowRequestForm(false);
              setRequestTopic("");
            }}
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Talebi Gönder
          </button>
        </div>
      )}
    </div>
  );
}
