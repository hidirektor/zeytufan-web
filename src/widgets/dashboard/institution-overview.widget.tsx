"use client";

import { useState } from "react";
import {
  Calendar,
  UserPlus,
  Users,
  Bell,
  BookOpen,
  Building2,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { BarChart, DonutChart } from "@/components/ui/charts";
import {
  ANNOUNCEMENTS_LIST,
  INITIAL_ADVISORS,
  INITIAL_STUDENTS,
  INSTITUTION_DEPARTMENT_DONUT,
  INSTITUTION_PERFORMANCE_BARS,
  INSTITUTION_STATS,
} from "@/constants";
import type { AdvisorRecord, StudentRecord } from "@/types";

export function InstitutionDashboardView() {
  const [advisors, setAdvisors] = useState<AdvisorRecord[]>(INITIAL_ADVISORS);
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [activeModal, setActiveModal] = useState<"none" | "teacher" | "student">(
    "none"
  );

  // New Teacher State
  const [teacherName, setTeacherName] = useState("");
  const [teacherTitle, setTeacherTitle] = useState("");
  const [teacherDept, setTeacherDept] = useState("Mühendislik");

  // New Student State
  const [studentName, setStudentName] = useState("");
  const [studentDept, setStudentDept] = useState("Mühendislik");
  const [selectedAdvisorId, setSelectedAdvisorId] = useState(
    INITIAL_ADVISORS[0].id
  );

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim()) return;
    const newAdv: AdvisorRecord = {
      id: `adv-${Date.now()}`,
      name: teacherName.trim(),
      title: teacherTitle.trim() || "Kurum Danışman Öğretmeni",
      department: teacherDept,
      mode: "institution",
      studentCount: 0,
      studentQuota: 60,
      monthlyMeetings: 0,
      rating: 5.0,
      status: "Aktif",
      packageTier: "Kurumsal Lisans",
    };
    setAdvisors((prev) => [newAdv, ...prev]);
    setTeacherName("");
    setTeacherTitle("");
    setActiveModal("none");
  };

  const handleAddStudentToInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    const targetAdvisor = advisors.find((a) => a.id === selectedAdvisorId);
    const createdStu: StudentRecord = {
      id: `stu-${Date.now()}`,
      name: studentName.trim(),
      department: studentDept,
      gpa: 3.2,
      lastMeeting: "Yeni atandı",
      status: "İyi",
      assignedAdvisorId: targetAdvisor?.id,
      assignedAdvisorName: targetAdvisor?.name || "Ayşe Demir",
      email: `${studentName.toLowerCase().replace(/\s+/g, ".")}@modernkolej.edu.tr`,
      completedCourses: 10,
      totalCourses: 24,
    };
    setStudents((prev) => [createdStu, ...prev]);
    if (targetAdvisor) {
      setAdvisors((prev) =>
        prev.map((a) =>
          a.id === targetAdvisor.id
            ? { ...a, studentCount: a.studentCount + 1 }
            : a
        )
      );
    }
    setStudentName("");
    setActiveModal("none");
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Kurum Özeti
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Kurumunuzdaki tüm öğretmen, öğrenci ve danışmanlık süreçlerine genel bakış
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setActiveModal((m) => (m === "teacher" ? "none" : "teacher"))
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Kuruma Öğretmen Ekle</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveModal((m) => (m === "student" ? "none" : "student"))
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#f2f9f6] text-[#0b2e22] border border-[#0b2e22]/25 text-xs font-semibold transition-colors cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#165640]" />
            <span>Kuruma Öğrenci Ekle & Ata</span>
          </button>

          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-xs font-semibold text-[#0b2e22]">
            <Calendar className="w-3.5 h-3.5 text-[#165640]" />
            <span>2025 - 2026 Güz Dönemi</span>
          </div>
        </div>
      </div>

      {/* Add Teacher Modal Form */}
      {activeModal === "teacher" && (
        <form
          onSubmit={handleAddTeacher}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Kurum Bünyesine Yeni Öğretmen / Danışman Ekle
              </h4>
              <p className="text-xs text-slate-500">
                Eklenen öğretmen kurumsal lisansınıza dahil edilir ve kendisine öğrenci atanabilir.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal("none")}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              placeholder="Öğretmen Adı Soyadı"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <input
              type="text"
              value={teacherTitle}
              onChange={(e) => setTeacherTitle(e.target.value)}
              placeholder="Unvan (Örn: Rehber Öğretmen)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <select
              value={teacherDept}
              onChange={(e) => setTeacherDept(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="Mühendislik">Mühendislik</option>
              <option value="İşletme">İşletme</option>
              <option value="Sağlık Bilimleri">Sağlık Bilimleri</option>
              <option value="Sosyal Bilimler">Sosyal Bilimler</option>
            </select>
            <button
              type="submit"
              className="py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] cursor-pointer"
            >
              Öğretmeni Ekle
            </button>
          </div>
        </form>
      )}

      {/* Add Student & Assign to Teacher Modal Form */}
      {activeModal === "student" && (
        <form
          onSubmit={handleAddStudentToInstitution}
          className="bg-white rounded-2xl border-2 border-[#165640] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Kuruma Yeni Öğrenci Ekle ve Danışman Öğretmene Ata
              </h4>
              <p className="text-xs text-slate-500">
                Öğrenciyi kurumunuza kaydedip doğrudan bir danışman öğretmenle eşleştirin.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal("none")}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Öğrenci Adı Soyadı"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <select
              value={studentDept}
              onChange={(e) => setStudentDept(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="Mühendislik">Mühendislik</option>
              <option value="İşletme">İşletme</option>
              <option value="Sağlık Bilimleri">Sağlık Bilimleri</option>
              <option value="Sosyal Bilimler">Sosyal Bilimler</option>
            </select>
            <select
              value={selectedAdvisorId}
              onChange={(e) => setSelectedAdvisorId(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              {advisors.map((adv) => (
                <option key={adv.id} value={adv.id}>
                  Danışman: {adv.name} ({adv.department})
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] cursor-pointer"
            >
              Öğrenciyi Kaydet & Ata
            </button>
          </div>
        </form>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {INSTITUTION_STATS.map((metric, idx) => {
          if (idx === 0) {
            return {
              ...metric,
              value: (1243 + students.length).toLocaleString("tr-TR"),
            };
          }
          if (idx === 1) {
            return {
              ...metric,
              value: String(24 + advisors.length),
            };
          }
          return metric;
        }).map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Öğrenci Dağılımı (Donut) & Danışman Performansı (Bar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Öğrenci Dağılımı"
          subtitle="Bölüm ve fakültelere göre aktif öğrenci oranı"
          className="lg:col-span-6"
        >
          <DonutChart
            segments={INSTITUTION_DEPARTMENT_DONUT}
            centerValue={(1243 + students.length).toLocaleString("tr-TR")}
            centerLabel="Öğrenci"
          />
        </WidgetCard>

        <WidgetCard
          title="Danışman Performansı"
          subtitle="Görüşme sayısı (son 6 ay)"
          className="lg:col-span-6"
        >
          <BarChart data={INSTITUTION_PERFORMANCE_BARS} />
        </WidgetCard>
      </div>

      {/* Kurum Öğretmenleri & Öğrenci Atama Yönetimi Widget */}
      <WidgetCard
        title="Kurum Öğretmenleri (Danışmanlar) ve Öğrenci Eşleştirmeleri"
        subtitle="Kurum paketinize bağlı öğretmen kadrosu ve atanmış öğrenci kotaları"
        action={
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#f2f9f6] text-[#165640] border border-emerald-900/10">
            <Sparkles className="w-3 h-3" />
            Kurumsal Enterprise Lisansı (Sınırsız Öğretmen & Öğrenci)
          </span>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {advisors.map((adv) => {
            const fillPct = Math.min(
              Math.round((adv.studentCount / adv.studentQuota) * 100),
              100
            );
            return (
              <div
                key={adv.id}
                className="p-4 rounded-xl bg-[#f6f8f7] border border-slate-200/70 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {adv.avatarUrl ? (
                      <img
                        src={adv.avatarUrl}
                        alt={adv.name}
                        className="w-9 h-9 rounded-full object-cover border border-emerald-900/15 shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#0b2e22] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {adv.name
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-[#0b2e22]">
                        {adv.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {adv.department} • {adv.title}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Atanan Öğrenci</span>
                    <span className="font-bold text-[#0b2e22]">
                      {adv.studentCount} / {adv.studentQuota}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#165640] rounded-full transition-all"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>Bu ay: {adv.monthlyMeetings} görüşme</span>
                    <span className="text-emerald-700 font-semibold">
                      ★ {adv.rating}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </WidgetCard>

      {/* Bottom Row: Son Duyurular & Yaklaşan Etkinlikler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Son Duyurular"
          subtitle="Kurum içi yayınlanan duyurular"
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
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#0b2e22] text-white flex items-center justify-center shrink-0 mt-0.5">
                    {ann.category === "academic" ? (
                      <BookOpen className="w-4 h-4" />
                    ) : ann.category === "meeting" ? (
                      <Users className="w-4 h-4" />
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

        <WidgetCard
          title="Yaklaşan Etkinlikler"
          subtitle="Kurumsal akademik takvim ve seminerler"
          className="lg:col-span-6"
          action={
            <span className="text-xs font-semibold text-[#165640] cursor-pointer hover:underline">
              Tümünü Gör
            </span>
          }
        >
          <div className="space-y-3">
            {[
              {
                title: "Danışmanlar Koordinasyon Toplantısı",
                date: "15 Eylül 2025 10:00",
                badge: "Bugün",
              },
              {
                title: "Kariyer Günleri Etkinliği",
                date: "18 Eylül 2025 09:00",
                badge: "3 gün sonra",
              },
              {
                title: "Akademik Danışmanlık Semineri",
                date: "22 Eylül 2025 14:00",
                badge: "1 hafta sonra",
              },
            ].map((ev) => (
              <div
                key={ev.title}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#e6f4ee] text-[#0b2e22] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#0b2e22]">
                      {ev.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {ev.date}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white border border-slate-200 text-slate-600 shrink-0">
                  {ev.badge}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}
