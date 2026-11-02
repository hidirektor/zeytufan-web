"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Clock,
  Filter,
  Globe,
  History,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  Video,
  Wallet,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import { ROLE_BADGE_META } from "@/constants";
import type {
  ExamGroupType,
  HybridModelType,
  MultiRoleAccount,
  UserRole,
} from "@/types";

// ============================================================================
// 1. RECENTS & AUDIT LOG VIEW (?section=recents)
// ============================================================================

export function RecentsAuditView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const {
    recentActivities,
    smsLogs,
    examResults,
    dailyQuestionLogs,
    pushToast,
  } = useEduMyBackend();

  const [filterType, setFilterType] = useState<string>("all");
  const [search, setSearch] = useState("");

  const combinedLogs = [
    ...recentActivities.map((act) => ({
      id: act.id,
      title: act.title,
      detail: act.OrganizationOrUser,
      time: act.timeAgo,
      category: act.type,
      targetSection:
        act.type === "institution"
          ? "institution-overview"
          : act.type === "payment"
            ? "institution-accounting"
            : "advisor-overview",
    })),
    ...examResults.map((ex) => ({
      id: `log-ex-${ex.id}`,
      title: `Deneme Sonucu Değerlendirildi: ${ex.examTitle}`,
      detail: `${ex.studentName} • ${ex.totalNet.toFixed(2)} Net (${ex.percentileRank})`,
      time: ex.date,
      category: "exam",
      targetSection: "advisor-exams",
    })),
    ...smsLogs.map((sms) => ({
      id: `log-sms-${sms.id}`,
      title: `Başlıklı SMS Gönderildi (${sms.category})`,
      detail: `${sms.recipientName} (${sms.phone}) • Durum: ${sms.status}`,
      time: sms.sentAt,
      category: "sms",
      targetSection: "advisor-reports-sms",
    })),
    ...dailyQuestionLogs.slice(0, 4).map((q) => ({
      id: `log-q-${q.id}`,
      title: `Günlük Soru Çözümü İşlendi (${q.subject})`,
      detail: `${q.studentName} • ${q.sourceBook} (${q.correct}D / ${q.wrong}Y • ${(q.correct - q.wrong * 0.25).toFixed(2)} Net)`,
      time: q.date,
      category: "tracking",
      targetSection: "advisor-tracking",
    })),
  ].filter((item) => {
    const matchesCategory =
      filterType === "all" ? true : item.category === filterType;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.detail.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
            GENEL & GÖZLEM • SON İŞLEMLER VE DENETİM KAYITLARI
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Son İşlemler & Canlı Aktivite Geçmişi
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Koçluk planlamaları, deneme okumaları, ön muhasebe tahsilatları ve
            gönderilen SMS kayıtlarının gerçek zamanlı dökümü
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            pushToast(
              "Aktivite Raporu İndirildi",
              `${combinedLogs.length} işlem kaydı CSV/PDF formatında dışa aktarıldı.`,
              "info"
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
        >
          <History className="w-3.5 h-3.5" />
          <span>İşlem Dökümünü İndir (CSV)</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400 mr-1" />
          {[
            { id: "all", label: "Tüm İşlemler" },
            { id: "advisor", label: "Koçluk & Öğrenci" },
            { id: "exam", label: "Deneme & Analiz" },
            { id: "tracking", label: "Soru & Kaynak" },
            { id: "sms", label: "SMS Bildirimleri" },
            { id: "payment", label: "Ön Muhasebe" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filterType === tab.id
                  ? "bg-[#0b2e22] text-white"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Öğrenci, sınav veya işlem ara..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-slate-400"
          />
        </div>
      </div>

      <WidgetCard
        title={`Gerçek Zamanlı İşlem Kayıtları (${combinedLogs.length})`}
        subtitle="İlgili modüle gitmek için herhangi bir işlemin sağındaki bağlantıya tıklayın"
      >
        <div className="divide-y divide-slate-100">
          {combinedLogs.map((log) => (
            <div
              key={log.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#e6f4ee] text-[#165640] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{log.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{log.detail}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                <span className="text-[11px] font-medium text-slate-400">
                  {log.time}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection(log.targetSection)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0b2e22] hover:text-white text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Modüle Git</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}

// ============================================================================
// 2. DOMAINS & WORKSPACES VIEW (?section=domains)
// ============================================================================

interface CustomDomainRecord {
  id: string;
  domain: string;
  organizationName: string;
  role: UserRole;
  targetSection: string;
  sslStatus: "Aktif (TLS 1.3)" | "Doğrulanıyor";
  studentCount: number;
  coachCount: number;
}

export function DomainsWorkspacesView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const { pushToast } = useEduMyBackend();

  const [domains, setDomains] = useState<CustomDomainRecord[]>([
    {
      id: "dom-1",
      domain: "portal.moderncollege.edu",
      organizationName: "Modern Kolej & Başarı Atölyesi Merkez Kampüs",
      role: "institution",
      targetSection: "institution-overview",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 1248,
      coachCount: 28,
    },
    {
      id: "dom-2",
      domain: "advisor.moderncollege.edu",
      organizationName: "Ayşe Demir Bireysel & Kurumsal Koçluk Alanı",
      role: "advisor",
      targetSection: "advisor-overview",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 48,
      coachCount: 1,
    },
    {
      id: "dom-3",
      domain: "app.scienceacademy.com",
      organizationName: "Bilim Akademi YKS & LGS Hazırlık Şubesi",
      role: "institution",
      targetSection: "institution-accounting",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 640,
      coachCount: 16,
    },
    {
      id: "dom-4",
      domain: "student.bau.edu.tr",
      organizationName: "Öğrenci Online Deneme & Haftalık Plan Portalı",
      role: "student",
      targetSection: "student-overview",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 1,
      coachCount: 1,
    },
    {
      id: "dom-5",
      domain: "hq.zeytufan.com",
      organizationName: "Zeytufan Cloud Root & 81 İl Bayi Yönetim Merkezi",
      role: "sysop",
      targetSection: "sysop-overview",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 46800,
      coachCount: 658,
    },
  ]);

  const [newDomain, setNewDomain] = useState("");
  const [newOrgName, setNewOrgName] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("institution");

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim() || !newOrgName.trim()) return;
    const cleanSlug = newDomain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\s+/g, "-");
    const created: CustomDomainRecord = {
      id: `dom-${Date.now()}`,
      domain: cleanSlug,
      organizationName: newOrgName.trim(),
      role: newRole,
      targetSection:
        newRole === "institution"
          ? "institution-overview"
          : newRole === "advisor"
            ? "advisor-overview"
            : newRole === "sysop"
              ? "sysop-overview"
              : "student-overview",
      sslStatus: "Aktif (TLS 1.3)",
      studentCount: 0,
      coachCount: 1,
    };
    setDomains((prev) => [created, ...prev]);
    setNewDomain("");
    setNewOrgName("");
    pushToast(
      "Yeni Kurum Alan Adı Tanımlandı",
      `${cleanSlug} çalışma alanı SSL sertifikası ile birlikte aktifleştirildi.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
            KURUMLARIM & ÖZEL ALAN ADLARI (WORKSPACES)
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Kurumlarım, Şubeler & Alan Adı Yönetimi
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Sahip olduğunuz koçluk ofislerini, okul kampüslerini ve kurumsal alt
            alan adlarını (CNAME / White-Label) tek ekrandan yönetin
          </p>
        </div>
      </div>

      {/* Add New Workspace / Domain Form */}
      <WidgetCard
        title="Yeni Kurum Şubesi veya Özel Alan Adı (White-Label Domain) Ekle"
        subtitle="Kurumsal veya Bayi lisansınızla kendi alan adınız üzerinden öğrenci/veli girişi sağlayın"
      >
        <form
          onSubmit={handleAddDomain}
          className="grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <input
            type="text"
            required
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="Alan adı (Örn: portal.rotakoleji.com)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0b2e22]"
          />
          <input
            type="text"
            required
            value={newOrgName}
            onChange={(e) => setNewOrgName(e.target.value)}
            placeholder="Kurum / Şube Adı (Örn: Rota Koleji Ankara)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0b2e22]"
          />
          <select
            value={newRole}
            onChange={(e) => setNewRole(e.target.value as UserRole)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#0b2e22]"
          >
            <option value="institution">Kurum / Bayi Çalışma Alanı</option>
            <option value="advisor">Bireysel Koçluk Çalışma Alanı</option>
            <option value="student">Öğrenci Sınava Hazırlık Portalı</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Çalışma Alanını Ekle</span>
          </button>
        </form>
      </WidgetCard>

      {/* Workspaces Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {domains.map((item) => {
          const meta = ROLE_BADGE_META[item.role];
          return (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0b2e22] transition-all flex flex-col justify-between gap-4 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#f2f9f6] text-[#0b2e22] flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {item.domain}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.organizationName}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                  >
                    {meta.shortLabel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] text-slate-400">SSL & DNS</p>
                    <p className="text-xs font-bold text-emerald-700 mt-0.5">
                      {item.sslStatus}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] text-slate-400">Kayıtlı Öğrenci</p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {item.studentCount.toLocaleString("tr-TR")}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] text-slate-400">Aktif Koç</p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {item.coachCount} Koç
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-400">
                  CNAME: edge.zeytufan.com
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection(item.targetSection)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2e22] hover:text-[#165640] cursor-pointer"
                >
                  <span>Yönetim Paneline Geç</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 3. OBSERVABILITY & ANALYTICS VIEW (?section=observability)
// ============================================================================

export function ObservabilityAnalyticsView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const {
    students,
    weeklyPlanSlots,
    examResults,
    dailyQuestionLogs,
    accountingRecords,
    smsLogs,
    smsCredits,
  } = useEduMyBackend();

  const totalQuestionsSolved = dailyQuestionLogs.reduce(
    (acc, q) => acc + q.correct + q.wrong + q.blank,
    0
  );
  const completedPlanCount = weeklyPlanSlots.filter((s) => s.completed).length;
  const planRate =
    weeklyPlanSlots.length > 0
      ? Math.round((completedPlanCount / weeklyPlanSlots.length) * 100)
      : 0;
  const avgExamNet =
    examResults.length > 0
      ? (
          examResults.reduce((acc, e) => acc + e.totalNet, 0) /
          examResults.length
        ).toFixed(1)
      : "0.0";
  const totalCollectedCash = accountingRecords.reduce(
    (acc, r) => acc + r.paidAmount,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
            360° GÖZLEM & AKADEMİK ANALİTİK MERKEZİ
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Gözlem & Gerçek Zamanlı Platform Analitiği
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Tüm rollerinizdeki öğrenci soru/deneme performansı, AI haftalık plan
            uyumu ve finansal tahsilat metrikleri
          </p>
        </div>
      </div>

      {/* Real-time Computed KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Haftalık AI Plan Uyumu</span>
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">%{planRate}</p>
          <p className="text-[11px] text-emerald-700 font-semibold">
            {completedPlanCount} / {weeklyPlanSlots.length} etüt tamamlandı
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Ortalama Kurumsal Deneme Neti</span>
            <TrendingUp className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {avgExamNet} Net
          </p>
          <p className="text-[11px] text-sky-700 font-semibold">
            {examResults.length} sınav sonucu analiz edildi
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Kaydedilen Günlük Soru</span>
            <Activity className="w-4 h-4 text-violet-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {totalQuestionsSolved.toLocaleString("tr-TR")}
          </p>
          <p className="text-[11px] text-violet-700 font-semibold">
            {students.length} aktif öğrenci portföyü
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Toplam Kasa Tahsilatı</span>
            <Wallet className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            ₺{totalCollectedCash.toLocaleString("tr-TR")}
          </p>
          <p className="text-[11px] text-amber-700 font-semibold">
            Kalan SMS Kredisi: {smsCredits.toLocaleString("tr-TR")} Adet
          </p>
        </div>
      </div>

      {/* Student Net vs Plan Compliance Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WidgetCard
          title="Öğrenci Bazlı Net & Hedef Yakınsama Analizi"
          subtitle="Son deneme netleri ile hedef net karşılaştırması"
          action={
            <button
              type="button"
              onClick={() => onNavigateSection("advisor-exams")}
              className="text-xs font-bold text-[#0b2e22] hover:underline cursor-pointer"
            >
              Sınav Merkezini Aç →
            </button>
          }
        >
          <div className="space-y-3">
            {students.map((stu) => {
              const currentNet = stu.lastNet || 75;
              const targetNet = stu.targetNet || 100;
              const pct = Math.min(
                100,
                Math.round((currentNet / targetNet) * 100)
              );
              return (
                <div key={stu.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">
                      {stu.name}{" "}
                      <span className="font-normal text-slate-400">
                        ({stu.examGroup})
                      </span>
                    </span>
                    <span className="font-semibold text-[#0b2e22]">
                      {currentNet} / {targetNet} Net (%{pct})
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-[#165640] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </WidgetCard>

        <WidgetCard
          title="İletişim & Veli Bilgilendirme Telemetrisi"
          subtitle="Gönderilen başlıklı SMS ve Zoom canlı ders istatistikleri"
          action={
            <button
              type="button"
              onClick={() => onNavigateSection("advisor-reports-sms")}
              className="text-xs font-bold text-[#0b2e22] hover:underline cursor-pointer"
            >
              SMS Merkezini Aç →
            </button>
          }
        >
          <div className="space-y-3">
            {smsLogs.slice(0, 4).map((sms) => (
              <div
                key={sms.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    {sms.recipientName} •{" "}
                    <span className="text-emerald-700">{sms.category}</span>
                  </p>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {sms.message}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                  {sms.status}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}

// ============================================================================
// 4. SYSOP INFRASTRUCTURE, ZOOM & SMS GATEWAY VIEW (?role=sysop&section=sysop-health)
// ============================================================================

export function SysopInfrastructureHealthView() {
  const { smsCredits, sendSmsNotification, resetDemoBackend, pushToast } =
    useEduMyBackend();

  const [zoomWebhookStatus, setZoomWebhookStatus] = useState("Bağlı • 18ms");
  const [smsHeaderTitle, setSmsHeaderTitle] = useState("EDUMY KOCLK");
  const [zoomAccountId, setZoomAccountId] = useState("zm_live_984120384_edumy");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-orange-600">
            SYSOP ROOT • ALTYAPI, ZOOM SDK VE BAŞLIKLI SMS GATEWAY
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Altyapı, Zoom & SMS Servis Yönetimi
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Sunucu kümeleri, Zoom Video SDK anahtarları, Başlıklı SMS operatör
            entegrasyonu ve veritabanı sıfırlama araçları
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoBackend}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Simüle Veritabanını Fabrika Ayarlarına Sıfırla</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zoom Integration Config */}
        <WidgetCard
          title="Zoom Video SDK & Canlı Ders Entegrasyonu"
          subtitle="Platformdan kopmadan online koçluk, özel ders ve seminer odaları"
        >
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Video className="w-4 h-4 text-emerald-700" />
                <div>
                  <p className="text-xs font-bold text-emerald-950">
                    Zoom Kurumsal OAuth 2.0 & Webhook
                  </p>
                  <p className="text-[11px] text-emerald-700">
                    Durum: {zoomWebhookStatus}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                Aktif
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Zoom Account / SDK Key
              </label>
              <input
                type="text"
                value={zoomAccountId}
                onChange={(e) => setZoomAccountId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setZoomWebhookStatus("Doğrulandı • 14ms (Son Test: Şimdi)");
                pushToast(
                  "Zoom API Bağlantısı Test Edildi",
                  "Zoom Video SDK ve otomatik toplantı oluşturma servisi %100 sağlıklı yanıt verdi."
                );
              }}
              className="w-full py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              Zoom Bağlantısını Test Et & Anahtarı Kaydet
            </button>
          </div>
        </WidgetCard>

        {/* SMS Gateway Config */}
        <WidgetCard
          title="Başlıklı SMS Operatör & Kredi Yönetimi"
          subtitle="Veli/öğrenci deneme sonucu, gecikmiş ödeme ve randevu SMS servisi"
        >
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-sky-50/80 border border-sky-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-sky-700" />
                <div>
                  <p className="text-xs font-bold text-sky-950">
                    Aktif SMS Başlığı: {smsHeaderTitle}
                  </p>
                  <p className="text-[11px] text-sky-700">
                    Kalan Havuz Kredisi: {smsCredits.toLocaleString("tr-TR")}{" "}
                    SMS
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">
                BTK Onaylı
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kurumsal SMS Gönderici Başlığı (Alfanümerik)
              </label>
              <input
                type="text"
                maxLength={11}
                value={smsHeaderTitle}
                onChange={(e) => setSmsHeaderTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                sendSmsNotification({
                  recipientName: "Sistem Yöneticisi (Test)",
                  recipientRole: "Koç",
                  phone: "0850 308 16 18",
                  category: "Ödev & Plan Bildirimi",
                  message: `[${smsHeaderTitle}] Sysop SMS Gateway bağlantı testi başarıyla tamamlandı.`,
                })
              }
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
            >
              Test SMS&apos;i Gönder & Gateway Doğrula
            </button>
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}

// ============================================================================
// 5. ACCOUNT SETTINGS & SUPPORT VIEW (?section=account-settings | ?section=support)
// ============================================================================

export function AccountSettingsSupportView({
  account,
  initialTab = "settings",
  onNavigateSection,
}: {
  account: MultiRoleAccount;
  initialTab?: "settings" | "support";
  onNavigateSection: (section: string) => void;
}) {
  const { pushToast } = useEduMyBackend();
  const [tab, setTab] = useState<"settings" | "support">(initialTab);
  const [fullName, setFullName] = useState(account.fullName);
  const [email, setEmail] = useState(account.email);
  const [orgName, setOrgName] = useState(account.primaryOrganization);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast(
      "Hesap Ayarları Güncellendi",
      `${fullName} (${orgName}) profil ve bildirim tercihleri kaydedildi.`
    );
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;
    pushToast(
      "Destek Talebiniz Oluşturuldu",
      `"${ticketSubject}" konulu talebiniz EduMy Teknik Destek ekibine iletildi (Çağrı Merkezi: 0850 308 16 18).`
    );
    setTicketSubject("");
    setTicketMessage("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
            HESAP YÖNETİMİ, GÜVENLİK & 7/24 DESTEK MERKEZİ
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            {tab === "settings"
              ? "Hesap & Profil Ayarları (Manage Account)"
              : "EduMy Destek & Yardım Merkezi (Support)"}
          </h1>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "settings"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600"
            }`}
          >
            Profil & Güvenlik
          </button>
          <button
            type="button"
            onClick={() => setTab("support")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "support"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600"
            }`}
          >
            7/24 Destek & Çağrı Merkezi
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection("packages")}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
          >
            Paket & Lisanslar →
          </button>
        </div>
      </div>

      {tab === "settings" ? (
        <WidgetCard
          title="Kullanıcı Profili & Kurum Bilgileri"
          subtitle="Çoklu rol hesabınızın temel iletişim ve güvenlik ayarları"
        >
          <form
            onSubmit={handleSaveProfile}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ad Soyad
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                E-posta Adresi
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Birincil Kurum / Başarı Atölyesi
              </label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div className="md:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
              >
                Değişiklikleri Kaydet
              </button>
            </div>
          </form>
        </WidgetCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <WidgetCard
              title="Teknik Destek & Eğitim Koçu Yardım Talebi Oluştur"
              subtitle="Uzman ekibimiz talebinize ortalama 15 dakika içinde yanıt verir"
            >
              <form onSubmit={handleCreateTicket} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="Destek konusu (Örn: Kurumsal deneme optik şablon tanımlama)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <textarea
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Detaylı mesajınızı yazın..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
                >
                  Destek Talebi Gönder
                </button>
              </form>
            </WidgetCard>
          </div>

          <WidgetCard
            title="Doğrudan İletişim & Çağrı Merkezi"
            subtitle="Haftanın her günü 08:30 - 22:00"
          >
            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="font-bold text-slate-900">Çağrı Merkezi</p>
                <p className="text-sm font-extrabold text-[#0b2e22] mt-0.5">
                  +90 (850) 308 16 18
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="font-bold text-slate-900">E-posta</p>
                <p className="mt-0.5">destek@edumy.com.tr</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="font-bold text-slate-900">Genel Müdürlük</p>
                <p className="mt-0.5">
                  Kızılırmak Mah. Dumlupınar Bulvarı, Next Level C-16 No:3
                  Çankaya / ANKARA
                </p>
              </div>
            </div>
          </WidgetCard>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 6. ADVISOR STUDENTS & PARENT PORTFOLIO VIEW (?role=advisor&section=advisor-students)
// ============================================================================

export function AdvisorStudentsPortfolioView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const { students, addStudent, sendSmsNotification } = useEduMyBackend();
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [name, setName] = useState("");
  const [examGroup, setExamGroup] = useState<ExamGroupType>("YKS Sayısal");
  const [gradeLevel, setGradeLevel] = useState("12. Sınıf");
  const [targetGoal, setTargetGoal] = useState("ODTÜ Bilgisayar Müh.");
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [hybridMode, setHybridMode] = useState<HybridModelType>(
    "Hibrit (Yüz Yüze + Online)"
  );

  const filtered = students.filter((s) =>
    groupFilter === "all" ? true : s.examGroup === groupFilter
  );

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addStudent({
      name: name.trim(),
      examGroup,
      gradeLevel,
      targetGoal,
      parentName: parentName.trim() || "Veli Kaydı",
      parentPhone: parentPhone.trim() || "0532 455 16 18",
      hybridMode,
      packagePrice: 22800,
      packageName: "Silver Hibrit Koçluk Paketi (240 Gün)",
    });
    setName("");
    setParentName("");
    setParentPhone("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-sky-700">
            DANIŞMAN & EĞİTİM KOÇU • ÖĞRENCİ VE VELİ PORTFÖYÜ
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Öğrencilerim & Yeni Öğrenci / Veli Kayıt Merkezi
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            6-12. Sınıflar, YKS, LGS, DGS ve KPSS öğrencilerinizin hedef net,
            haftalık plan uyumu ve veli iletişim bilgileri
          </p>
        </div>
      </div>

      <WidgetCard
        title="Yeni Öğrenci & Veli Tanımla (Sınav Grubu + Hibrit Koçluk)"
        subtitle="Kaydedilen öğrenci anında haftalık planlama, deneme analizi ve ön muhasebeye bağlanır"
      >
        <form
          onSubmit={handleRegister}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Öğrenci Adı Soyadı *"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={examGroup}
            onChange={(e) => setExamGroup(e.target.value as ExamGroupType)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
          >
            <option value="YKS Sayısal">YKS Sayısal</option>
            <option value="YKS Eşit Ağırlık">YKS Eşit Ağırlık</option>
            <option value="YKS Sözel">YKS Sözel</option>
            <option value="LGS (8. Sınıf)">LGS (8. Sınıf)</option>
            <option value="KPSS">KPSS</option>
            <option value="DGS">DGS</option>
          </select>
          <input
            type="text"
            value={targetGoal}
            onChange={(e) => setTargetGoal(e.target.value)}
            placeholder="Hedef Okul / Bölüm"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={hybridMode}
            onChange={(e) => setHybridMode(e.target.value as HybridModelType)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
          >
            <option value="Hibrit (Yüz Yüze + Online)">
              Hibrit (Yüz Yüze + Online)
            </option>
            <option value="Online Koçluk">Online Koçluk (Zoom)</option>
            <option value="Yüz Yüze Ofis">Yüz Yüze Ofis</option>
          </select>
          <input
            type="text"
            value={gradeLevel}
            onChange={(e) => setGradeLevel(e.target.value)}
            placeholder="Sınıf (Örn: 12. Sınıf / Mezun)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <input
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="Veli Adı Soyadı"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <input
            type="text"
            value={parentPhone}
            onChange={(e) => setParentPhone(e.target.value)}
            placeholder="Veli Cep Telefonu (SMS İçin)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
          >
            + Öğrenciyi Portföye Kaydet
          </button>
        </form>
      </WidgetCard>

      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: `Tüm Öğrenciler (${students.length})` },
          { id: "YKS Sayısal", label: "YKS Sayısal" },
          { id: "YKS Eşit Ağırlık", label: "YKS Eşit Ağırlık" },
          { id: "LGS (8. Sınıf)", label: "LGS (8. Sınıf)" },
          { id: "KPSS", label: "KPSS" },
          { id: "DGS", label: "DGS" },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroupFilter(g.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              groupFilter === g.id
                ? "bg-[#0b2e22] text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((stu) => (
          <div
            key={stu.id}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4 shadow-2xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold">
                  {stu.examGroup} • {stu.gradeLevel || "12. Sınıf"}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {stu.name}
                </h3>
                <p className="text-xs text-slate-500">{stu.targetGoal}</p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">
                {stu.hybridMode}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <div>
                <p className="text-[10px] text-slate-400">Son / Hedef Net</p>
                <p className="font-extrabold text-[#0b2e22]">
                  {stu.lastNet} / {stu.targetNet}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Haftalık Plan</p>
                <p className="font-extrabold text-emerald-700">
                  %{stu.weeklyPlanCompletion} Uyum
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Veli İletişim</p>
                <p className="font-bold text-slate-800 truncate">
                  {stu.parentName}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateSection("advisor-planning")}
                  className="px-3 py-1.5 rounded-lg bg-[#0b2e22] text-white text-[11px] font-bold cursor-pointer"
                >
                  Haftalık Planı Aç
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection("advisor-exams")}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold cursor-pointer"
                >
                  Deneme Analizi
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  sendSmsNotification({
                    recipientName: `${stu.parentName} (${stu.name} Velisi)`,
                    recipientRole: "Veli",
                    phone: stu.parentPhone || "0532 000 00 00",
                    category: "Gelişim Raporu",
                    message: `Sayın ${stu.parentName}, öğrencimiz ${stu.name} bu hafta %${stu.weeklyPlanCompletion} çalışma planı uyumu ve ${stu.lastNet} net ortalamasına ulaşmıştır.`,
                  })
                }
                className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Veliye Bilgilendirme SMS&apos;i Gönder →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. INSTITUTION ADVISORS ROSTER VIEW (?role=institution&section=institution-advisors)
// ============================================================================

export function InstitutionAdvisorsRosterView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const { advisors, addAdvisor } = useEduMyBackend();
  const [name, setName] = useState("");
  const [title, setTitle] = useState("Kıdemli YKS & LGS Eğitim Koçu");
  const [dept, setDept] = useState("Sayısal Koçluk Zümresi");
  const quota = "50";

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addAdvisor({
      name: name.trim(),
      title,
      department: dept,
      quota: Number(quota) || 50,
    });
    setName("");
  };

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200/80">
        <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
          KURUM & BAYİ YÖNETİMİ • ALT KOÇ VE DANIŞMAN KADROSU
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Danışman / Alt Koç Kadrosu ve Kota Yönetimi
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Kurumsal lisansınız altındaki tüm eğitim koçlarını, öğrenci kotalarını
          ve aylık seans performanslarını yönetin
        </p>
      </div>

      <WidgetCard
        title="Kuruma Yeni Alt Koç / Danışman Öğretmen Ekle"
        subtitle="Eklenen koçlara anında öğrenci ataması yapabilirsiniz"
      >
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Koç Adı Soyadı *"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Unvan"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
          >
            <option value="Sayısal Koçluk Zümresi">Sayısal Koçluk Zümresi</option>
            <option value="Eşit Ağırlık Zümresi">Eşit Ağırlık Zümresi</option>
            <option value="LGS Hazırlık Zümresi">LGS Hazırlık Zümresi</option>
            <option value="KPSS & DGS Zümresi">KPSS & DGS Zümresi</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
          >
            + Alt Koçu Kadroya Ekle
          </button>
        </form>
      </WidgetCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {advisors.map((adv) => {
          const pct = Math.min(
            100,
            Math.round((adv.studentCount / adv.studentQuota) * 100)
          );
          return (
            <div
              key={adv.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold">
                    {adv.department}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {adv.name}
                  </h3>
                  <p className="text-xs text-slate-500">{adv.title}</p>
                </div>
                <span className="text-sm font-extrabold text-amber-600">
                  ★ {adv.rating}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Öğrenci Kotası Doluluk</span>
                  <span className="font-bold text-slate-900">
                    {adv.studentCount} / {adv.studentQuota} Öğrenci (%{pct})
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#165640] rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-500">
                  Bu ay tamamlanan seans: <strong>{adv.monthlyMeetings}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection("institution-students")}
                  className="font-bold text-[#0b2e22] hover:underline cursor-pointer"
                >
                  Bu Koça Öğrenci Ata →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 8. INSTITUTION STUDENTS ASSIGNMENT VIEW (?role=institution&section=institution-students)
// ============================================================================

export function InstitutionStudentsAssignmentView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const { students, advisors, addStudent, pushToast } = useEduMyBackend();
  const [studentName, setStudentName] = useState("");
  const [examGroup, setExamGroup] = useState<ExamGroupType>("YKS Sayısal");
  const [advisorId, setAdvisorId] = useState(advisors[0]?.id || "adv-1");
  const packagePrice = "22800";

  const handleAssignNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    addStudent({
      name: studentName.trim(),
      examGroup,
      gradeLevel: "12. Sınıf",
      targetGoal: "Kurumsal Derece Grubu",
      parentName: "Kurum Veli Kaydı",
      parentPhone: "0532 455 16 18",
      hybridMode: "Hibrit (Yüz Yüze + Online)",
      assignedAdvisorId: advisorId,
      packagePrice: Number(packagePrice) || 22800,
      packageName: "Kurumsal Hibrit Koçluk Paketi",
    });
    setStudentName("");
  };

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200/80">
        <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
          KURUM & BAYİ YÖNETİMİ • ÖĞRENCİ KAYIT VE KOÇ EŞLEŞTİRME MATRİSİ
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Öğrenci & Eğitim Koçu Atamaları
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Kurumunuzdaki öğrencileri ilgili eğitim koçlarına atayın ve ön muhasebe
          paketlerini yönetin
        </p>
      </div>

      <WidgetCard
        title="Hızlı Öğrenci Kaydı & Koç Eşleştirmesi"
        subtitle="Öğrenci kaydedildiği anda seçilen koçun portföyüne ve ön muhasebe taksit tablosuna düşer"
      >
        <form
          onSubmit={handleAssignNew}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Öğrenci Adı Soyadı *"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={examGroup}
            onChange={(e) => setExamGroup(e.target.value as ExamGroupType)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
          >
            <option value="YKS Sayısal">YKS Sayısal</option>
            <option value="YKS Eşit Ağırlık">YKS Eşit Ağırlık</option>
            <option value="LGS (8. Sınıf)">LGS (8. Sınıf)</option>
            <option value="KPSS">KPSS</option>
            <option value="DGS">DGS</option>
          </select>
          <select
            value={advisorId}
            onChange={(e) => setAdvisorId(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
          >
            {advisors.map((a) => (
              <option key={a.id} value={a.id}>
                Atanacak Koç: {a.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
          >
            Kaydet & Koça Ata
          </button>
        </form>
      </WidgetCard>

      <WidgetCard
        title={`Kurum Öğrenci-Koç Eşleştirme Listesi (${students.length} Öğrenci)`}
        subtitle="Öğrencilerin atanmış koçlarını ve haftalık plan uyumlarını inceleyin"
      >
        <div className="divide-y divide-slate-100">
          {students.map((stu) => (
            <div
              key={stu.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {stu.name}{" "}
                  <span className="text-emerald-700">({stu.examGroup})</span>
                </p>
                <p className="text-[11px] text-slate-500">
                  Atanmış Koç: <strong>{stu.assignedAdvisorName}</strong> • Son
                  Net: {stu.lastNet} • Plan Uyumu: %{stu.weeklyPlanCompletion}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    pushToast(
                      "Koç Ataması Güncellendi",
                      `${stu.name} için koç eşleştirme bildirimi gönderildi.`
                    );
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer"
                >
                  Koç Değiştir
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection("institution-accounting")}
                  className="px-3 py-1.5 rounded-lg bg-[#e6f4ee] text-[#0b2e22] text-[11px] font-bold cursor-pointer"
                >
                  Taksit & Muhasebe →
                </button>
              </div>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}

// ============================================================================
// 9. INSTITUTION DEPARTMENTS & BRANCH REPORTS VIEW (?role=institution&section=institution-departments)
// ============================================================================

export function InstitutionDepartmentsReportView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const branches = [
    {
      name: "YKS Sayısal Hazırlık Zümresi",
      coaches: 12,
      students: 540,
      avgNet: "94.2 TYT / 66.8 AYT",
      planCompliance: "%91",
      topNeed: "AYT Türev & Fizik Manyetizma Etüdü",
    },
    {
      name: "YKS Eşit Ağırlık & Sözel Zümresi",
      coaches: 8,
      students: 380,
      avgNet: "86.4 TYT / 58.5 AYT",
      planCompliance: "%88",
      topNeed: "TYT Problemler & Paragraf Hız Kampı",
    },
    {
      name: "LGS (8. Sınıf) Beceri Temelli Hazırlık",
      coaches: 5,
      students: 210,
      avgNet: "79.5 / 90 Net",
      planCompliance: "%94",
      topNeed: "Yeni Nesil Fen & Matematik Soru Çözümü",
    },
    {
      name: "KPSS, DGS & Ara Sınıflar (6-7-9-10-11)",
      coaches: 3,
      students: 118,
      avgNet: "82.0 Kurumsal Ort.",
      planCompliance: "%85",
      topNeed: "Sayısal Mantık & Konu Tarama Testleri",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200/80">
        <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
          KURUM & BAYİ YÖNETİMİ • ZÜMRE VE SINAV GRUBU RAPORLARI
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Bölümler, Sınav Grupları & Zümre Raporları
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Kurumunuzdaki sınav gruplarının (YKS, LGS, KPSS, DGS, Ara Sınıflar)
          ortalama deneme netleri ve eksik kazanım raporları
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map((b) => (
          <div
            key={b.name}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">{b.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {b.coaches} Aktif Koç • {b.students} Kayıtlı Öğrenci
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold">
                {b.planCompliance} Plan Uyumu
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Zümre Deneme Ortalaması:</span>
                <span className="font-bold text-[#0b2e22]">{b.avgNet}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">AI Öncelikli Telafi Konusu:</span>
                <span className="font-semibold text-amber-800">{b.topNeed}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onNavigateSection("advisor-exams")}
                className="text-xs font-bold text-[#0b2e22] hover:underline cursor-pointer"
              >
                Zümre Deneme Karnelerini Aç →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 10. SYSOP INSTITUTIONS & TENANT LICENSES VIEW (?role=sysop&section=sysop-institutions)
// ============================================================================

export function SysopInstitutionsLicenseView({
  onNavigateSection,
}: {
  onNavigateSection: (section: string) => void;
}) {
  const { institutions, pushToast } = useEduMyBackend();

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200/80">
        <span className="text-[11px] font-bold uppercase tracking-widest text-orange-600">
          SYSOP ROOT • ABONE KURUMLAR VE KURUMSAL LİSANSLAR
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Abone Kurumlar, Okullar & Lisans Yönetimi
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Platformdaki tüm abone kurumların (Özel Okul, Kurs Merkezi, Başarı
          Atölyesi Bayi) MRR gelirleri ve aktif koç/öğrenci kotaları
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {institutions.map((inst) => (
          <div
            key={inst.id}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-700 text-[10px] font-bold">
                  {inst.packageTier}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {inst.name}
                </h3>
                <p className="text-xs text-slate-500">{inst.type}</p>
              </div>
              <span className="text-sm font-extrabold text-emerald-700">
                {inst.mrr}/ay
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <div>
                <p className="text-[10px] text-slate-400">Aktif Koç</p>
                <p className="font-bold text-slate-900">
                  {inst.advisorCount} Koç
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Kayıtlı Öğrenci</p>
                <p className="font-bold text-slate-900">
                  {inst.studentCount.toLocaleString("tr-TR")} Öğrenci
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-400">{inst.joinedAgo}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    pushToast(
                      "Kurum Lisansı Yenilendi",
                      `${inst.name} için 240 günlük sezonluk lisans ve deneme kotası güncellendi.`
                    )
                  }
                  className="font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  Kota Artır
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection("institution-overview")}
                  className="font-bold text-slate-900 hover:underline cursor-pointer"
                >
                  Kurumu Yönet →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

