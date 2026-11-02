"use client";

import { useState } from "react";
import {
  UserPlus,
  Users,
  Bell,
  BookOpen,
  Building2,
  GraduationCap,
  Sparkles,
  Wallet,
  ShoppingBag,
  FileCheck2,
  MessageSquare,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { BarChart, DonutChart } from "@/components/ui/charts";
import {
  ANNOUNCEMENTS_LIST,
  INSTITUTION_DEPARTMENT_DONUT,
  INSTITUTION_PERFORMANCE_BARS,
  INSTITUTION_STATS,
} from "@/constants";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { ExamGroupType } from "@/types";

export function InstitutionDashboardView({
  onNavigateSection,
}: {
  onNavigateSection?: (section: string) => void;
}) {
  const {
    advisors,
    students,
    accountingRecords,
    addAdvisor,
    addStudent,
  } = useEduMyBackend();

  const [activeModal, setActiveModal] = useState<
    "none" | "teacher" | "student"
  >("none");

  // New Coach State
  const [teacherName, setTeacherName] = useState("");
  const [teacherTitle, setTeacherTitle] = useState("");
  const [teacherDept, setTeacherDept] = useState("YKS & LGS Koçluk Zümresi");

  // New Student State
  const [studentName, setStudentName] = useState("");
  const [studentExamGroup, setStudentExamGroup] =
    useState<ExamGroupType>("YKS Sayısal");
  const [selectedAdvisorId, setSelectedAdvisorId] = useState(
    advisors[0]?.id || "adv-1"
  );
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [packagePrice, setPackagePrice] = useState("22800");

  const totalKasa = accountingRecords.reduce((acc, r) => acc + r.paidAmount, 0);

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim()) return;
    addAdvisor({
      name: teacherName.trim(),
      title: teacherTitle.trim() || "Kurum Eğitim Koçu",
      department: teacherDept,
      quota: 50,
    });
    setTeacherName("");
    setTeacherTitle("");
    setActiveModal("none");
  };

  const handleAddStudentToInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    addStudent({
      name: studentName.trim(),
      examGroup: studentExamGroup,
      gradeLevel: "12. Sınıf",
      targetGoal: "Kurumsal Derece Hedefi",
      parentName: parentName.trim() || "Veli Kaydı",
      parentPhone: parentPhone.trim() || "0532 455 16 18",
      hybridMode: "Hibrit (Yüz Yüze + Online)",
      assignedAdvisorId: selectedAdvisorId,
      packagePrice: Number(packagePrice) || 22800,
      packageName: "Kurumsal Hibrit Koçluk & Deneme Paketi",
    });
    setStudentName("");
    setParentName("");
    setParentPhone("");
    setActiveModal("none");
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Kurum & Başarı Atölyesi Bayi Yönetim Merkezi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Kurumunuzdaki alt koçlar, öğrenci atamaları, ön muhasebe kasası ve
            kurumsal deneme süreçlerine genel bakış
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
            <span>Kuruma Alt Koç Tanımla</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveModal((m) => (m === "student" ? "none" : "student"))
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#f2f9f6] text-[#0b2e22] border border-[#0b2e22]/25 text-xs font-semibold transition-colors cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#165640]" />
            <span>Öğrenci Kaydet & Koç Ata</span>
          </button>
        </div>
      </div>

      {/* Quick EduMy Institution Module Strip */}
      {onNavigateSection && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: "institution-accounting",
              label: "Ön Muhasebe & Kasa",
              sub: `Toplam Tahsilat: ₺${totalKasa.toLocaleString("tr-TR")}`,
              icon: <Wallet className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "institution-store",
              label: "Online Edu Mağaza",
              sub: "Deneme seti & kaynak ata",
              icon: <ShoppingBag className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-exams",
              label: "Kurumsal Deneme Analizi",
              sub: "%100 orijinal sınav karnesi",
              icon: <FileCheck2 className="w-4 h-4 text-[#165640]" />,
            },
            {
              id: "advisor-reports-sms",
              label: "Gelişim Raporu & SMS",
              sub: "Toplu veli bilgilendirme",
              icon: <MessageSquare className="w-4 h-4 text-[#165640]" />,
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              className="p-3.5 rounded-2xl bg-[#f6f8f7] hover:bg-[#e6f4ee] border border-slate-200/80 text-left flex items-center gap-3 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0b2e22] truncate">
                  {item.label}
                </p>
                <p className="text-[11px] text-slate-500 truncate">{item.sub}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Add Coach Modal Form */}
      {activeModal === "teacher" && (
        <form
          onSubmit={handleAddTeacher}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Kurum / Bayi Bünyesine Yeni Alt Koç (Eğitmen) Tanımla
              </h4>
              <p className="text-xs text-slate-500">
                Bayilik lisansınızla alt koçlar tanımlayabilir ve her bir öğrenciye
                koç ataması yapabilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal("none")}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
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
              placeholder="Koç / Eğitmen Adı Soyadı"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <input
              type="text"
              value={teacherTitle}
              onChange={(e) => setTeacherTitle(e.target.value)}
              placeholder="Unvan (Örn: YKS Eğitim Koçu)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />
            <select
              value={teacherDept}
              onChange={(e) => setTeacherDept(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="YKS Sayısal Zümresi">YKS Sayısal Zümresi</option>
              <option value="YKS Eşit Ağırlık">YKS Eşit Ağırlık</option>
              <option value="LGS Koçluk Birimi">LGS Koçluk Birimi</option>
              <option value="KPSS & DGS Birimi">KPSS & DGS Birimi</option>
            </select>
            <button
              type="submit"
              className="py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] cursor-pointer"
            >
              Alt Koçu Tanımla
            </button>
          </div>
        </form>
      )}

      {/* Add Student & Assign to Coach Modal Form */}
      {activeModal === "student" && (
        <form
          onSubmit={handleAddStudentToInstitution}
          className="bg-white rounded-2xl border-2 border-[#165640] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Kuruma Yeni Öğrenci Kaydet, Koça Ata ve Ön Muhasebe Paketi Tanımla
              </h4>
              <p className="text-xs text-slate-500">
                Öğrenci hem seçilen koçun ekranına hem de ön muhasebe taksit
                tablosuna otomatik eklenir.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal("none")}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Öğrenci Adı Soyadı *"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <select
              value={studentExamGroup}
              onChange={(e) =>
                setStudentExamGroup(e.target.value as ExamGroupType)
              }
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="YKS Sayısal">YKS Sayısal</option>
              <option value="YKS Eşit Ağırlık">YKS Eşit Ağırlık</option>
              <option value="LGS (8. Sınıf)">LGS (8. Sınıf)</option>
              <option value="KPSS">KPSS</option>
              <option value="DGS">DGS</option>
            </select>
            <select
              value={selectedAdvisorId}
              onChange={(e) => setSelectedAdvisorId(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              {advisors.map((adv) => (
                <option key={adv.id} value={adv.id}>
                  Koç: {adv.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Veli Adı Soyadı"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <input
              type="number"
              value={packagePrice}
              onChange={(e) => setPackagePrice(e.target.value)}
              placeholder="Paket Tutarı (₺)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <button
              type="submit"
              className="py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] cursor-pointer"
            >
              Kaydet & Ata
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
          if (idx === 2) {
            return {
              ...metric,
              label: "Ön Muhasebe Kasa",
              value: `₺${totalKasa.toLocaleString("tr-TR")}`,
              subtext: "Tahsil edilen toplam",
            };
          }
          return metric;
        }).map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Öğrenci Dağılımı (Donut) & Koç Performansı (Bar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Sınav Gruplarına Göre Öğrenci Dağılımı"
          subtitle="YKS, LGS, Ara Sınıflar, DGS ve KPSS öğrenci oranları"
          className="lg:col-span-6"
        >
          <DonutChart
            segments={INSTITUTION_DEPARTMENT_DONUT}
            centerValue={(1243 + students.length).toLocaleString("tr-TR")}
            centerLabel="Öğrenci"
          />
        </WidgetCard>

        <WidgetCard
          title="Koçluk Seansı & Deneme Analiz Performansı"
          subtitle="Aylık tamamlanan hibrit koçluk ve Zoom görüşmeleri"
          className="lg:col-span-6"
        >
          <BarChart data={INSTITUTION_PERFORMANCE_BARS} />
        </WidgetCard>
      </div>

      {/* Kurum Alt Koçları & Öğrenci Atama Yönetimi Widget */}
      <WidgetCard
        title="Kurum / Bayi Alt Koç Kadrosu ve Öğrenci Eşleştirmeleri"
        subtitle="Tek merkezden hem koçlarınızı hem de onlara bağlı öğrencileri yönetin"
        action={
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#f2f9f6] text-[#165640] border border-emerald-900/10">
            <Sparkles className="w-3 h-3" />
            EduMy Bayilik & Kurumsal Lisans (Çoklu Koç + Ön Muhasebe)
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
                    <span>Bu ay: {adv.monthlyMeetings} seans</span>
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

      {/* Bottom Row: Son Duyurular & Yaklaşan Kurumsal Denemeler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Son Kurum Duyuruları"
          subtitle="Koçlara, velilere ve öğrencilere yayınlanan bildirimler"
          className="lg:col-span-6"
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
          title="Kurumsal Deneme & Eğitim Takvimi"
          subtitle="Türkiye geneli EduMy deneme sınavları ve veli seminerleri"
          className="lg:col-span-6"
        >
          <div className="space-y-3">
            {[
              {
                title: "EduMy Türkiye Geneli Kurumsal TYT-AYT Deneme #5",
                date: "20 Eylül 2025 • 09:30 (Online & Yüz Yüze)",
                badge: "Kurumsal Deneme",
              },
              {
                title: "Eğitim Koçları Haftalık Kazanım Analiz Toplantısı",
                date: "22 Eylül 2025 • 14:00 (Zoom Entegrasyonu)",
                badge: "Koçluk Ekibi",
              },
              {
                title: "Veli Bilgilendirme & Hibrit Eğitim Online Semineri",
                date: "25 Eylül 2025 • 20:00 (Canlı Seminer)",
                badge: "Online Seminer",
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
