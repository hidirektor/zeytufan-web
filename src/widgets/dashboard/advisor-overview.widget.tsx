"use client";

import { useState } from "react";
import {
  Calendar,
  Plus,
  UserPlus,
  Copy,
  Check,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import {
  ADVISOR_STATS,
  INITIAL_MEETINGS,
  INITIAL_STUDENTS,
  INITIAL_TASKS,
} from "@/constants";
import type { StudentRecord, TaskItem } from "@/types";

export function AdvisorDashboardView() {
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [workspaceMode, setWorkspaceMode] = useState<"individual" | "institution">(
    "individual"
  );
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentDept, setNewStudentDept] = useState("");
  const [newStudentGpa, setNewStudentGpa] = useState("3.10");

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const created: StudentRecord = {
      id: `stu-${Date.now()}`,
      name: newStudentName.trim(),
      department: newStudentDept.trim() || "Bireysel Koçluk Öğrencisi",
      gpa: Number.parseFloat(newStudentGpa) || 3.0,
      lastMeeting: "Yeni eklendi",
      status: "İyi",
      assignedAdvisorName: "Ayşe Demir",
      email: `${newStudentName.toLowerCase().replace(/\s+/g, ".")}@ogrenci.com`,
      completedCourses: 12,
      totalCourses: 24,
    };
    setStudents((prev) => [created, ...prev]);
    setNewStudentName("");
    setNewStudentDept("");
    setShowAddStudent(false);
  };

  const copyInviteCode = () => {
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Greeting Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Hoş geldiniz, Ayşe Demir
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Bugün 3 görüşmeniz,{" "}
            {tasks.filter((t) => !t.completed).length} bekleyen göreviniz var.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Individual Teacher vs Institution Advisor Mode Switcher */}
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
              Bireysel Danışman Paketi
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
              Kurum Öğretmeni Modu
            </button>
          </div>

          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-xs font-semibold text-[#0b2e22]">
            <Calendar className="w-3.5 h-3.5 text-[#165640]" />
            <span>15 Eylül 2025, Pazartesi</span>
          </div>
        </div>
      </div>

      {/* Individual Teacher Packaging & Student Management Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] to-[#165640] text-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            {workspaceMode === "individual"
              ? "Aktif Paket: Profesyonel Bireysel Danışman (₺999/ay)"
              : "Aktif Lisans: Modern Kolej Kurumsal Öğretmen Hesabı"}
          </div>
          <h3 className="text-sm sm:text-base font-bold">
            {workspaceMode === "individual"
              ? "Bağımsız öğretmen olarak kendi öğrencilerinizi doğrudan ekleyebilir ve yönetebilirsiniz."
              : "Kurumunuz tarafından size atanan öğrencileri ve bireysel portföyünüzü tek ekrandan yönetin."}
          </h3>
          <p className="text-xs text-emerald-100/80">
            Öğrenci Kotası Kullanımı:{" "}
            <strong className="text-white">{students.length} / 250 Öğrenci</strong> • Davet Kodu:{" "}
            <code className="px-1.5 py-0.5 rounded bg-white/10 text-emerald-200 font-mono">
              ZEY-AYSE-2026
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
            <span>Kendi Öğrencini Ekle</span>
          </button>
        </div>
      </div>

      {/* Add Student Inline Modal Form */}
      {showAddStudent && (
        <form
          onSubmit={handleAddStudent}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#0b2e22]">
              Bireysel Danışman Portföyüne Yeni Öğrenci Ekle
            </h4>
            <button
              type="button"
              onClick={() => setShowAddStudent(false)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="Öğrenci Adı Soyadı (Örn: Caner Aydın)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <input
              type="text"
              value={newStudentDept}
              onChange={(e) => setNewStudentDept(e.target.value)}
              placeholder="Bölüm / Sınıf (Örn: YKS Sayısal / Mimarlık)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.01"
                min="0"
                max="4"
                value={newStudentGpa}
                onChange={(e) => setNewStudentGpa(e.target.value)}
                placeholder="GPA (3.10)"
                className="w-24 text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
              />
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] cursor-pointer"
              >
                Öğrenciyi Kaydet
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {ADVISOR_STATS.map((metric, idx) =>
          idx === 0
            ? { ...metric, value: String(43 + students.length) }
            : metric
        ).map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Bugünkü Görüşmeler & Bekleyen Görevler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Bugünkü Görüşmeler"
          subtitle="15 Eylül 2025 tarihli danışmanlık randevularınız"
          className="lg:col-span-6"
          action={
            <span className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline">
              Tümünü Gör
            </span>
          }
        >
          <div className="space-y-3">
            {INITIAL_MEETINGS.slice(0, 3).map((mtg) => (
              <div
                key={mtg.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-xs font-bold text-[#0b2e22] bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/80">
                    {mtg.time}
                  </span>
                  {mtg.studentAvatarUrl ? (
                    <img
                      src={mtg.studentAvatarUrl}
                      alt={mtg.studentName}
                      className="w-9 h-9 rounded-full object-cover border border-emerald-900/15 shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#0b2e22] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {mtg.studentName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  )}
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
                  {mtg.type}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Bekleyen Görevler"
          subtitle="Öğrencilerinizin teslim ve onay bekleyen adımları"
          className="lg:col-span-6"
          action={
            <span className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline">
              Tümünü Gör
            </span>
          }
        >
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => handleToggleTask(task.id)}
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

      {/* Bottom Row: Öğrencilerim Table & Yaklaşan Randevular */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Öğrencilerim"
          subtitle="Bireysel ve kurumsal danışmanlık verdiğiniz öğrenci listesi"
          className="lg:col-span-8"
          action={
            <button
              type="button"
              onClick={() => setShowAddStudent(true)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#165640] hover:text-[#0b2e22] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Öğrenci Ekle
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase">
                  <th className="pb-2.5">İsim & Bölüm</th>
                  <th className="pb-2.5">Ortalama</th>
                  <th className="pb-2.5">Son Görüşme</th>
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
                            {stu.department}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 font-bold text-[#0b2e22]">
                      {stu.gpa.toFixed(2)}
                    </td>
                    <td className="py-3 text-slate-500">{stu.lastMeeting}</td>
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

        <WidgetCard
          title="Yaklaşan Randevular"
          subtitle="Haftalık takvim özeti"
          className="lg:col-span-4"
          action={
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
              <ChevronLeft className="w-3.5 h-3.5 cursor-pointer" />
              <span>Eylül 2025</span>
              <ChevronRight className="w-3.5 h-3.5 cursor-pointer" />
            </div>
          }
        >
          <div className="space-y-4">
            {[
              {
                day: "15",
                weekday: "Pzt",
                slots: [
                  { time: "10:00", name: "Zeynep Arslan" },
                  { time: "11:30", name: "Emre Yıldız" },
                  { time: "14:00", name: "Elif Demir" },
                ],
              },
              {
                day: "16",
                weekday: "Sal",
                slots: [{ time: "13:00", name: "Kerem Yılmaz" }],
              },
              {
                day: "17",
                weekday: "Çar",
                slots: [{ time: "15:00", name: "Duru Çetin" }],
              },
            ].map((group) => (
              <div
                key={group.day}
                className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-none last:pb-0"
              >
                <div className="w-11 rounded-xl bg-[#f2f9f6] border border-emerald-900/10 py-1.5 text-center shrink-0">
                  <div className="text-sm font-bold text-[#0b2e22]">
                    {group.day}
                  </div>
                  <div className="text-[10px] font-medium text-slate-500">
                    {group.weekday}
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {group.slots.map((s) => (
                    <div
                      key={`${group.day}-${s.time}`}
                      className="flex items-center justify-between text-xs bg-[#f6f8f7] px-3 py-1.5 rounded-lg"
                    >
                      <span className="font-mono text-[11px] text-slate-500">
                        {s.time}
                      </span>
                      <span className="font-semibold text-[#0b2e22]">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}
