"use client";

import { useState } from "react";
import {
  Sparkles,
  Plus,
  CheckCircle2,
  Calendar,
  BookOpen,
  Video,
  FileText,
  TrendingUp,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { WeeklyPlanSlot } from "@/types";

const DAYS: WeeklyPlanSlot["day"][] = [
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
  "Pazar",
];

export function WeeklyPlannerAiWidget({
  defaultStudentId = "stu-1",
  isStudentView = false,
}: {
  defaultStudentId?: string;
  isStudentView?: boolean;
}) {
  const {
    students,
    weeklyPlanSlots,
    toggleWeeklySlot,
    addWeeklyPlanSlot,
    generateAiWeeklyPlanForStudent,
    addTask,
  } = useEduMyBackend();

  const [selectedStudentId, setSelectedStudentId] = useState(defaultStudentId);
  const [selectedDay, setSelectedDay] = useState<WeeklyPlanSlot["day"] | "Tümü">(
    "Tümü"
  );
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [day, setDay] = useState<WeeklyPlanSlot["day"]>("Pazartesi");
  const [timeRange, setTimeRange] = useState("16:00 - 18:00");
  const [subject, setSubject] = useState("TYT Matematik");
  const [topic, setTopic] = useState("");
  const [activityType, setActivityType] =
    useState<WeeklyPlanSlot["activityType"]>("Soru Çözümü");
  const [resourceBook, setResourceBook] = useState(
    "EduMy Orijinal Soru Bankası"
  );
  const [targetQuestions, setTargetQuestions] = useState("50");

  const activeStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  const studentSlots = weeklyPlanSlots.filter(
    (s) => s.studentId === activeStudent.id
  );
  const filteredSlots =
    selectedDay === "Tümü"
      ? studentSlots
      : studentSlots.filter((s) => s.day === selectedDay);

  const completedCount = studentSlots.filter((s) => s.completed).length;
  const completionPct =
    studentSlots.length > 0
      ? Math.round((completedCount / studentSlots.length) * 100)
      : 0;
  const totalTargetQuestions = studentSlots.reduce(
    (acc, s) => acc + s.targetQuestions,
    0
  );

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const qCount = Number.parseInt(targetQuestions, 10) || 40;
    addWeeklyPlanSlot({
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      day,
      timeRange,
      subject,
      topic: topic.trim(),
      activityType,
      resourceBook,
      targetQuestions: qCount,
      aiGenerated: false,
    });
    if (!isStudentView) {
      addTask({
        studentName: activeStudent.name,
        title: topic.trim(),
        subject,
        resourceName: resourceBook,
        targetQuestions: qCount,
        dueLabel: day,
        urgency: "normal",
      });
    }
    setTopic("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: AI Powered Personalized Weekly Study Plan */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] via-[#134735] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            EduMy Yapay Zekâ Destekli Kişiye Özel Çalışma Planı & Ödev Modülü
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            {isStudentView
              ? "Haftalık Kişisel Ders Çalışma Planım ve Ödevlerim"
              : `${activeStudent.name} • Haftalık Koçluk Planlaması ve Ödev Takibi`}
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            Öğrencinin deneme sınavlarındaki kazanım eksikleri yapay zekâ tarafından
            analiz edilir ve haftalık çalışma takvimine otomatik etüt/soru çözümü olarak
            yerleştirilir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isStudentView && (
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-semibold focus:outline-none"
            >
              {students.map((stu) => (
                <option
                  key={stu.id}
                  value={stu.id}
                  className="text-slate-900 bg-white"
                >
                  Öğrenci: {stu.name} ({stu.examGroup || stu.department})
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => generateAiWeeklyPlanForStudent(activeStudent.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#0b2e22] text-xs font-extrabold transition-colors cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Yapay Zekâ ile Eksik Konu Planı Üret</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Manuel Ödev / Etüt Ekle</span>
          </button>
        </div>
      </div>

      {/* Add Weekly Slot / Homework Form */}
      {showAddModal && (
        <form
          onSubmit={handleAddSlot}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Haftalık Plana Yeni Ders Çalışma Bloğu & Ödev Ata ({activeStudent.name})
              </h4>
              <p className="text-xs text-slate-500">
                Atanan çalışma bloğu hem öğrencinin haftalık takvimine hem de ödev
                listesine otomatik düşer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <select
              value={day}
              onChange={(e) => setDay(e.target.value as WeeklyPlanSlot["day"])}
              className="text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              placeholder="Saat (Örn: 16:00 - 18:00)"
              className="text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="TYT Matematik">TYT Matematik</option>
              <option value="TYT Türkçe">TYT Türkçe</option>
              <option value="AYT Matematik">AYT Matematik</option>
              <option value="AYT Fizik">AYT Fizik</option>
              <option value="AYT Kimya">AYT Kimya</option>
              <option value="AYT Biyoloji">AYT Biyoloji</option>
              <option value="LGS Matematik">LGS Matematik</option>
              <option value="KPSS Genel Yetenek">KPSS Genel Yetenek</option>
            </select>

            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Konu / Kazanım (Örn: Fonksiyonlar)"
              className="text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <input
              type="text"
              value={resourceBook}
              onChange={(e) => setResourceBook(e.target.value)}
              placeholder="Kaynak Kitap / Deneme"
              className="text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="500"
                value={targetQuestions}
                onChange={(e) => setTargetQuestions(e.target.value)}
                placeholder="Soru"
                className="w-20 text-xs px-2.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
              />
              <button
                type="submit"
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
              >
                Ata
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold text-slate-500">
              Çalışma Türü:
            </span>
            {(
              [
                "Konu Çalışması",
                "Soru Çözümü",
                "Deneme Sınavı",
                "Video Çözüm",
                "Online Koçluk",
              ] as const
            ).map((act) => (
              <button
                key={act}
                type="button"
                onClick={() => setActivityType(act)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  activityType === act
                    ? "bg-[#0b2e22] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {act}
              </button>
            ))}
          </div>
        </form>
      )}

      {/* KPI Summary & Week-over-Week Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Haftalık Plan Tamamlama</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-[#0b2e22]">
            %{completionPct}
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#165640] rounded-full transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">
            {completedCount} / {studentSlots.length} çalışma bloğu tamamlandı
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Haftalık Soru Hedefi</span>
            <BookOpen className="w-4 h-4 text-[#165640]" />
          </div>
          <div className="text-2xl font-extrabold text-[#0b2e22]">
            {totalTargetQuestions} Soru
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold">
            Yapay zekâ + koç ödevleri dahil
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>AI Eksik Kazanım Etüdü</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-[#0b2e22]">
            {studentSlots.filter((s) => s.aiGenerated).length} Etüt
          </div>
          <p className="text-[11px] text-slate-500">
            Son deneme sınavı analizinden üretildi
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Haftalar Arası Kıyaslama</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-end gap-2 h-11 pt-1">
            {[
              { w: "1.Hf", v: 68 },
              { w: "2.Hf", v: 74 },
              { w: "3.Hf", v: 82 },
              { w: "Bu Hf", v: Math.max(completionPct, 88) },
            ].map((bar) => (
              <div key={bar.w} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-slate-100 rounded-t h-8 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-[#165640] rounded-t"
                    style={{ height: `${bar.v}%` }}
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-500">
                  {bar.w} (%{bar.v})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Day Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80">
        {(["Tümü", ...DAYS] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setSelectedDay(d)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedDay === d
                ? "bg-[#0b2e22] text-white shadow-2xs"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Weekly Schedule Cards */}
      <WidgetCard
        title="Haftalık Ders Çalışma ve Ödev Programı"
        subtitle="Tamamlanan etüt ve ödevlerin üzerine tıklayarak durumunu güncelleyebilirsiniz"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredSlots.map((slot) => (
            <div
              key={slot.id}
              onClick={() => toggleWeeklySlot(slot.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                slot.completed
                  ? "bg-emerald-50/40 border-emerald-200/80"
                  : "bg-[#f6f8f7] hover:bg-white border-slate-200/80"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={slot.completed}
                  onChange={() => {}}
                  className="mt-1 w-4 h-4 accent-[#0b2e22] rounded cursor-pointer"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#0b2e22] text-white text-[10px] font-bold">
                      {slot.day}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {slot.timeRange}
                    </span>
                    {slot.aiGenerated && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                        <Sparkles className="w-2.5 h-2.5" />
                        Yapay Zekâ Eksik Konu Önerisi
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-xs sm:text-sm font-bold ${
                      slot.completed
                        ? "line-through text-slate-400"
                        : "text-[#0b2e22]"
                    }`}
                  >
                    {slot.subject} — {slot.topic}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      {slot.activityType === "Video Çözüm" ? (
                        <Video className="w-3 h-3 text-emerald-700" />
                      ) : slot.activityType === "Deneme Sınavı" ? (
                        <FileText className="w-3 h-3 text-sky-700" />
                      ) : (
                        <Calendar className="w-3 h-3 text-slate-500" />
                      )}
                      {slot.activityType}
                    </span>
                    {slot.resourceBook && <span>• Kaynak: {slot.resourceBook}</span>}
                    {slot.targetQuestions > 0 && (
                      <span className="font-semibold text-[#165640]">
                        • Hedef: {slot.targetQuestions} Soru
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                  slot.completed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {slot.completed ? "Tamamlandı" : "Bekliyor"}
              </span>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}
