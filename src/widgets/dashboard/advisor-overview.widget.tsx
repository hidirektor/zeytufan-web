"use client";

import { useState } from "react";
import {
  Calendar,
  Plus,
  UserPlus,
  Copy,
  Check,
  Sparkles,
  Video,
  FileCheck2,
  BookOpen,
  MessageSquare,
  CalendarRange,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { ADVISOR_STATS } from "@/constants";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { ExamGroupType, HybridModelType } from "@/types";

export function AdvisorDashboardView({
  onNavigateSection,
}: {
  onNavigateSection?: (section: string) => void;
}) {
  const {
    students,
    tasks,
    meetings,
    missingTopics,
    toggleTask,
    addStudent,
  } = useEduMyBackend();

  const [workspaceMode, setWorkspaceMode] = useState<
    "individual" | "institution"
  >("individual");
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);

  // Full EduMy Student Registration Form State
  const [newStudentName, setNewStudentName] = useState("");
  const [examGroup, setExamGroup] = useState<ExamGroupType>("YKS Sayısal");
  const [gradeLevel, setGradeLevel] = useState("12. Sınıf");
  const [targetGoal, setTargetGoal] = useState("ODTÜ Bilgisayar Müh. (İlk 2.000)");
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [hybridMode, setHybridMode] = useState<HybridModelType>(
    "Hibrit (Yüz Yüze + Online)"
  );
  const [packagePrice, setPackagePrice] = useState("22800");

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    addStudent({
      name: newStudentName.trim(),
      examGroup,
      gradeLevel,
      targetGoal,
      parentName: parentName.trim() || "Veli Kaydı",
      parentPhone: parentPhone.trim() || "0532 455 16 18",
      hybridMode,
      packagePrice: Number(packagePrice) || 22800,
      packageName: "Silver Hibrit Koçluk & Deneme Paketi (240 Gün)",
    });
    setNewStudentName("");
    setParentName("");
    setParentPhone("");
    setShowAddStudent(false);
  };

  const copyInviteCode = () => {
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2000);
  };

  const dynamicStats = ADVISOR_STATS.map((metric, idx) => {
    if (idx === 0) return { ...metric, value: String(43 + students.length) };
    if (idx === 1) return { ...metric, value: String(meetings.length) };
    if (idx === 2)
      return {
        ...metric,
        value: String(tasks.filter((t) => !t.completed).length),
      };
    return {
      ...metric,
      value: String(12 + tasks.filter((t) => t.completed).length),
    };
  });

  return (
    <div className="space-y-6">
      {/* Top Greeting Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Hoş geldiniz, Ayşe Demir (Eğitim Koçu)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Bugün {meetings.length} görüşmeniz,{" "}
            {tasks.filter((t) => !t.completed).length} bekleyen öğrenci ödeviniz ve{" "}
            {missingTopics.length} yapay zekâ eksik kazanım uyarınız var.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center bg-white p-1 rounded-xl border border-slate-200/90 text-xs">
            <button
              type="button"
              onClick={() => setWorkspaceMode("individual")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                workspaceMode === "individual"
                  ? "bg-[#0b2e22] text-white"
                  : "text-slate-600 hover:text-[#0b2e22]"
              }`}
            >
              Bireysel Koç Lisansı (Silver/Gold)
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("institution")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                workspaceMode === "institution"
                  ? "bg-[#0b2e22] text-white"
                  : "text-slate-600 hover:text-[#0b2e22]"
              }`}
            >
              Kurum / Bayi Koçu Modu
            </button>
          </div>

          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-xs font-semibold text-[#0b2e22]">
            <Calendar className="w-3.5 h-3.5 text-[#165640]" />
            <span>Hibrit Eğitim Sezonu • 240 Gün Lisans</span>
          </div>
        </div>
      </div>

      {/* EduMy Quick Module Strip */}
      {onNavigateSection && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {[
            {
              id: "advisor-planning",
              label: "Haftalık Plan & AI Ödev",
              sub: "Kişiye özel 7 gün plan",
              icon: <CalendarRange className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-exams",
              label: "Deneme & Eksik Konu (AI)",
              sub: "Kazanım & video çözüm",
              icon: <FileCheck2 className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-tracking",
              label: "Soru & Kaynak Takibi",
              sub: "Kitap & konu ilerleme",
              icon: <BookOpen className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-meetings",
              label: "Akıllı Takvim & Zoom",
              sub: "Canlı hibrit seanslar",
              icon: <Video className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-reports-sms",
              label: "Gelişim Karnesi & SMS",
              sub: "Veli bilgilendirme",
              icon: <MessageSquare className="w-4 h-4 text-[#165640]" />,
            },
          ].map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigateSection(mod.id)}
              className="p-3 rounded-2xl bg-[#f6f8f7] hover:bg-[#e6f4ee] border border-slate-200/80 text-left flex items-center gap-3 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                {mod.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0b2e22] truncate">
                  {mod.label}
                </p>
                <p className="text-[10px] text-slate-500 truncate">{mod.sub}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Individual Coach Packaging & Student Registration Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] to-[#165640] text-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            {workspaceMode === "individual"
              ? "Aktif Lisans: Gold Eğitim Koçluğu & Deneme Paketi (50 Öğrenciye Kadar • 240 Gün)"
              : "Aktif Lisans: Başarı Atölyesi Kurumsal Bayi Koç Hesabı"}
          </div>
          <h3 className="text-sm sm:text-base font-bold">
            6, 7, 8, 9, 10, 11. Sınıflar, YKS (TYT-AYT-YDT), LGS, DGS ve KPSS öğrencilerinizi kaydedin ve yapay zekâ koçluğunu başlatın.
          </h3>
          <p className="text-xs text-emerald-100/80">
            Öğrenci Kotası:{" "}
            <strong className="text-white">{students.length} / 50 Öğrenci</strong> •
            Davet Kodu:{" "}
            <code className="px-1.5 py-0.5 rounded bg-white/10 text-emerald-200 font-mono">
              EDUMY-AYSE-2026
            </code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={copyInviteCode}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            {copiedInvite ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                <span>Davet Linki Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Öğrenci Davet Linki</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowAddStudent((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Yeni Öğrenci Kaydı Oluştur</span>
          </button>
        </div>
      </div>

      {/* Add Student Full EduMy Registration Form */}
      {showAddStudent && (
        <form
          onSubmit={handleAddStudent}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Yeni Öğrenci Kayıt Oluşturma (Sınav Grubu, Veli SMS & Ön Muhasebe Entegreli)
              </h4>
              <p className="text-xs text-slate-500">
                Öğrenci kaydedildiğinde veli iletişim bilgileri ve seçilen koçluk paketi
                ön muhasebe modülüne otomatik işlenir.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddStudent(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="Öğrenci Adı Soyadı *"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <select
              value={examGroup}
              onChange={(e) => setExamGroup(e.target.value as ExamGroupType)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="YKS Sayısal">Sınav Grubu: YKS Sayısal</option>
              <option value="YKS Eşit Ağırlık">Sınav Grubu: YKS Eşit Ağırlık</option>
              <option value="YKS Sözel">Sınav Grubu: YKS Sözel</option>
              <option value="YDT (Dil)">Sınav Grubu: YDT (Dil)</option>
              <option value="LGS (8. Sınıf)">Sınav Grubu: LGS (8. Sınıf)</option>
              <option value="Ara Sınıf (6-7. Sınıf)">Sınav Grubu: 6-7. Sınıf</option>
              <option value="Lise Ara Sınıf (9-10-11)">Sınav Grubu: 9-10-11. Sınıf</option>
              <option value="DGS">Sınav Grubu: DGS</option>
              <option value="KPSS">Sınav Grubu: KPSS</option>
            </select>

            <input
              type="text"
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              placeholder="Sınıf (Örn: 12. Sınıf / Mezun)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <input
              type="text"
              value={targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
              placeholder="Hedef Okul / Bölüm / Sıralama"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Veli Adı Soyadı (SMS İçin)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <input
              type="text"
              value={parentPhone}
              onChange={(e) => setParentPhone(e.target.value)}
              placeholder="Veli Telefonu (0532 ...)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <select
              value={hybridMode}
              onChange={(e) => setHybridMode(e.target.value as HybridModelType)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="Hibrit (Yüz Yüze + Online)">
                Model: Hibrit (Yüz Yüze + Online)
              </option>
              <option value="Online Koçluk">Model: Tamamen Online Koçluk</option>
              <option value="Yüz Yüze Ofis">Model: Yüz Yüze Koçluk Ofisi</option>
            </select>

            <div className="flex items-center gap-2">
              <input
                type="number"
                value={packagePrice}
                onChange={(e) => setPackagePrice(e.target.value)}
                placeholder="Paket Ücreti (₺)"
                className="w-28 text-xs px-3 py-2.5 rounded-xl border border-slate-200"
              />
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-bold hover:bg-[#165640] cursor-pointer"
              >
                Kaydet
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {dynamicStats.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Bugünkü Hibrit/Zoom Görüşmeler & Bekleyen Ödevler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Bugünkü Hibrit & Zoom Görüşmelerim"
          subtitle="Online Koçluk, Soru Çözümü ve Yüz Yüze seanslarınız"
          className="lg:col-span-6"
          action={
            onNavigateSection ? (
              <button
                type="button"
                onClick={() => onNavigateSection("advisor-meetings")}
                className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline"
              >
                Zoom & Takvim Modülü →
              </button>
            ) : undefined
          }
        >
          <div className="space-y-3">
            {meetings.slice(0, 4).map((mtg) => (
              <div
                key={mtg.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-xs font-bold text-[#0b2e22] bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/80">
                    {mtg.time}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0b2e22]">
                      {mtg.studentName}
                    </p>
                    <p className="text-[11px] text-slate-500">{mtg.topic}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                    mtg.type === "Online"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-sky-50 text-sky-700 border border-sky-200"
                  }`}
                >
                  {mtg.solutionCategory || mtg.type}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Bekleyen Öğrenci Ödevleri & Görevler"
          subtitle="Haftalık plan kapsamında teslim ve kontrol bekleyen ödevler"
          className="lg:col-span-6"
          action={
            onNavigateSection ? (
              <button
                type="button"
                onClick={() => onNavigateSection("advisor-planning")}
                className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline"
              >
                Haftalık Planlayıcı →
              </button>
            ) : undefined
          }
        >
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] hover:bg-emerald-50/40 border border-slate-200/60 cursor-pointer transition-colors"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => {}}
                    className="mt-0.5 w-4 h-4 accent-[#0b2e22] rounded cursor-pointer"
                  />
                  <div>
                    <p
                      className={`text-xs font-bold ${
                        task.completed
                          ? "line-through text-slate-400"
                          : "text-[#0b2e22]"
                      }`}
                    >
                      {task.studentName}
                    </p>
                    <p className="text-[11px] text-slate-500">{task.title}</p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                    task.urgency === "urgent"
                      ? "bg-rose-50 text-rose-600"
                      : task.urgency === "soon"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-200/70 text-slate-600"
                  }`}
                >
                  {task.dueLabel}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>

      {/* Bottom Row: Öğrencilerim Detaylı Koçluk Tablosu */}
      <WidgetCard
        title="Koçluk Öğrencilerim (Sınav Grubu, Son Deneme Neti, Haftalık Plan Uyumu & Hibrit Mod)"
        subtitle="6-12. Sınıf, LGS, YKS, DGS ve KPSS öğrencilerinizin canlı koçluk göstergeleri"
        action={
          <button
            type="button"
            onClick={() => setShowAddStudent(true)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#165640] hover:text-[#0b2e22] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Yeni Öğrenci Kaydet
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase">
                <th className="pb-2.5">Öğrenci & Sınav Grubu</th>
                <th className="pb-2.5">Son Deneme / Hedef Net</th>
                <th className="pb-2.5">Haftalık Plan %</th>
                <th className="pb-2.5">Hibrit Model & Veli</th>
                <th className="pb-2.5 text-right">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {students.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50/80">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      {stu.avatarUrl ? (
                        <img
                          src={stu.avatarUrl}
                          alt={stu.name}
                          className="w-8 h-8 rounded-full object-cover border border-emerald-900/15 shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#e6f4ee] text-[#0b2e22] font-bold text-[11px] flex items-center justify-center shrink-0">
                          {stu.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-[#0b2e22]">
                          {stu.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {stu.examGroup || stu.department} •{" "}
                          {stu.targetGoal || `GPA: ${stu.gpa}`}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="font-bold text-[#0b2e22]">
                      {stu.lastNet || 88.5} Net
                    </span>
                    <span className="text-[11px] text-slate-400 block">
                      Hedef: {stu.targetNet || 105} Net
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#165640] rounded-full"
                          style={{
                            width: `${stu.weeklyPlanCompletion || 85}%`,
                          }}
                        />
                      </div>
                      <span className="font-bold text-[#165640]">
                        %{stu.weeklyPlanCompletion || 85}
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="font-medium text-slate-700 block">
                      {stu.hybridMode || "Hibrit (Yüz Yüze + Online)"}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Veli: {stu.parentName || "Kayıtlı"} ({stu.parentPhone})
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        stu.status === "İyi"
                          ? "bg-emerald-50 text-emerald-700"
                          : stu.status === "Takipte"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          stu.status === "İyi"
                            ? "bg-emerald-600"
                            : stu.status === "Takipte"
                              ? "bg-amber-500"
                              : "bg-rose-600"
                        }`}
                      />
                      {stu.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WidgetCard>
    </div>
  );
}
