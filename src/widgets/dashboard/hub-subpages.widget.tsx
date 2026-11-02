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
import type { MultiRoleAccount, UserRole } from "@/types";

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
