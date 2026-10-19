"use client";

import { useState } from "react";
import {
  Globe,
  ChevronRight,
  Search,
  Rocket,
  History,
  MoreHorizontal,
  Calendar,
  Plus,
  RotateCw,
  Shield,
  Building2,
  UserCheck,
  GraduationCap,
  Sparkles,
  Terminal,
  Box,
  Smartphone,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { ROLE_BADGE_META, ROLE_PROFILES } from "@/constants";
import type { MultiRoleAccount, UserRole } from "@/types";

interface AccountHomeViewProps {
  account: MultiRoleAccount;
  activeRoles: UserRole[];
  onToggleRole: (role: UserRole) => void;
  onNavigateSection: (section: string) => void;
}

interface WorkspaceDomainItem {
  id: string;
  domain: string;
  subtitle: string;
  role: UserRole;
  targetSection: string;
}

interface RecentActionItem {
  id: string;
  category: string;
  title: string;
  role: UserRole;
  targetSection: string;
}

const ALL_WORKSPACES: WorkspaceDomainItem[] = [
  {
    id: "ws-inst-1",
    domain: "modernkolej.edu.tr",
    subtitle: "Kurum Sahibi • 28 Danışman, 1.248 Öğrenci",
    role: "institution",
    targetSection: "institution-overview",
  },
  {
    id: "ws-adv-1",
    domain: "danismanlik.modernkolej.edu.tr",
    subtitle: "Danışman Portföyüm • 48 Aktif Öğrenci",
    role: "advisor",
    targetSection: "advisor-overview",
  },
  {
    id: "ws-sys-1",
    domain: "hq.zeytufan.com",
    subtitle: "Sysop Root • 312 Abone Kurum",
    role: "sysop",
    targetSection: "sysop-overview",
  },
  {
    id: "ws-inst-2",
    domain: "bilimakademi.com",
    subtitle: "Kurum Sahibi & Danışman • 640 Öğrenci",
    role: "institution",
    targetSection: "institution-advisors",
  },
  {
    id: "ws-stu-1",
    domain: "ogrenci.bahcesehir.edu.tr",
    subtitle: "Öğrenci Akademik Takip Alanı",
    role: "student",
    targetSection: "student-overview",
  },
];

const ALL_RECENTS: RecentActionItem[] = [
  {
    id: "rec-1",
    category: "Danışmanlık",
    title: "Öğrencilerim & Görüşme Takvimi",
    role: "advisor",
    targetSection: "advisor-overview",
  },
  {
    id: "rec-2",
    category: "Kurum Yönetimi",
    title: "Öğretmen & Öğrenci Eşleştirme",
    role: "institution",
    targetSection: "institution-overview",
  },
  {
    id: "rec-3",
    category: "Sysop",
    title: "Kurum Abonelikleri & Sistem Sağlığı",
    role: "sysop",
    targetSection: "sysop-overview",
  },
  {
    id: "rec-4",
    category: "Kurumlar",
    title: "modernkolej.edu.tr",
    role: "institution",
    targetSection: "institution-overview",
  },
  {
    id: "rec-5",
    category: "Danışmanlık",
    title: "Bekleyen Öğrenci Görevleri (5)",
    role: "advisor",
    targetSection: "advisor-tasks",
  },
  {
    id: "rec-6",
    category: "Lisans & Kota",
    title: "Paket ve Abonelik Yönetimi",
    role: "advisor",
    targetSection: "packages",
  },
  {
    id: "rec-7",
    category: "Akademik",
    title: "Dönem Derslerim & GPA Analizi",
    role: "student",
    targetSection: "student-overview",
  },
];

export function AccountHomeView({
  account,
  activeRoles,
  onToggleRole,
  onNavigateSection,
}: AccountHomeViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showQuickCreate, setShowQuickCreate] = useState(false);
  const [quickCreateType, setQuickCreateType] = useState<
    "student" | "teacher" | "institution"
  >("student");
  const [quickInputName, setQuickInputName] = useState("");
  const [quickSuccessMessage, setQuickSuccessMessage] = useState<string | null>(
    null
  );
  const [timeRange, setTimeRange] = useState("Son 24 saat");

  const visibleWorkspaces = ALL_WORKSPACES.filter(
    (ws) =>
      activeRoles.includes(ws.role) &&
      (ws.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ws.subtitle.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const visibleRecents = ALL_RECENTS.filter(
    (r) =>
      (activeRoles.includes(r.role) || r.targetSection === "packages") &&
      (r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.category.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 5);

  const handleQuickCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInputName.trim()) return;
    const labelMap = {
      student: `"${quickInputName}" danışmanlık portföyünüze öğrenci olarak eklendi.`,
      teacher: `"${quickInputName}" kurumunuzun danışman kadrosuna eklendi.`,
      institution: `"${quickInputName}" Sysop paneline yeni kurum olarak tanımlandı.`,
    };
    setQuickSuccessMessage(labelMap[quickCreateType]);
    setQuickInputName("");
    setTimeout(() => {
      setQuickSuccessMessage(null);
      setShowQuickCreate(false);
    }, 2500);
  };

  return (
    <div className="max-w-[960px] mx-auto pt-4 sm:pt-8 pb-16 px-2 sm:px-6">
      {/* Top Centered Pill Badge (Cloudflare "Onboard your agent..." equivalent) */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-xs">
          <span className="font-medium text-slate-700">
            Aktif Rol Kombinasyonunuz:
          </span>
          <div className="flex items-center gap-1.5">
            {activeRoles.map((r) => {
              const meta = ROLE_BADGE_META[r];
              return (
                <span
                  key={r}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold text-[11px] border ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
                  {meta.shortLabel}
                </span>
              );
            })}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 pl-1 border-l border-slate-200 text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-[#f65b1a]" />
            <Terminal className="w-3.5 h-3.5 text-slate-700" />
            <Box className="w-3.5 h-3.5 text-slate-700" />
            <Smartphone className="w-3.5 h-3.5 text-slate-700" />
          </div>
        </div>
      </div>

      {/* Main Centered Greeting ("Shipping today?" equivalent) */}
      <h1 className="text-center text-2xl sm:text-[32px] font-bold tracking-tight text-slate-900 mt-5 mb-6">
        Bugün ne yönetiyoruz?
      </h1>

      {/* Centered Double-Border Search Box (Exact Cloudflare Search Bar) */}
      <div className="p-1.5 rounded-2xl bg-slate-100/80 border border-slate-200/75 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="bg-white rounded-xl border border-slate-200/90 px-4 py-2.5 flex items-center justify-between gap-3 focus-within:border-slate-400 transition-colors">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kurum, öğrenci, danışman veya işlem ara..."
              className="w-full text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
            />
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-500 rounded border border-slate-200/90">
              ⌘
            </kbd>
            <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-500 rounded border border-slate-200/90">
              K
            </kbd>
          </div>
        </div>
      </div>

      {/* Interactive Role Hat Toggles (Allows combining Sysop + Institution + Advisor on the fly) */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-[11px] text-slate-400 font-medium mr-1">
          Bu hesaba tanımlı yetkiler (tıklayarak birleştirin):
        </span>
        {(["sysop", "institution", "advisor", "student"] as UserRole[]).map(
          (roleKey) => {
            const isSelected = activeRoles.includes(roleKey);
            const meta = ROLE_BADGE_META[roleKey];
            return (
              <button
                key={roleKey}
                type="button"
                onClick={() => onToggleRole(roleKey)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSelected ? "bg-emerald-400" : "bg-slate-300"
                  }`}
                />
                <span>{meta.shortLabel}</span>
              </button>
            );
          }
        )}
      </div>

      {/* 3-Column Hub Grid: Domains (Kurumlar & Alanlar) | Workers (Hızlı İşlemler) | Recents (Son İşlemler) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-8">
        {/* Column 1: Kurumlar & Alanlar (Domains >) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() =>
                onNavigateSection(
                  activeRoles.includes("institution")
                    ? "institution-overview"
                    : activeRoles.includes("sysop")
                      ? "sysop-overview"
                      : "advisor-overview"
                )
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <span>Kurumlar & Alanlar</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              type="button"
              className="text-slate-400 hover:text-slate-600 p-1 rounded cursor-pointer"
              aria-label="Diğer seçenekler"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
            {visibleWorkspaces.map((ws) => {
              const roleMeta = ROLE_BADGE_META[ws.role];
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => onNavigateSection(ws.targetSection)}
                  className="w-full py-3.5 px-1 flex items-center justify-between gap-3 hover:bg-slate-50/90 transition-colors text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Globe className="w-4 h-4 text-slate-400 group-hover:text-slate-700 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {ws.domain}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {ws.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${roleMeta.badgeBg} ${roleMeta.badgeText} ${roleMeta.badgeBorder}`}
                    >
                      {roleMeta.shortLabel}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: Hızlı İşlemler / Rol Merkezi (Workers > Ship something new) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => setShowQuickCreate((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <span>Hızlı İşlemler & Paneller</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              type="button"
              className="text-slate-400 hover:text-slate-600 p-1 rounded cursor-pointer"
              aria-label="Diğer seçenekler"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Exact "Ship something new" gray action card */}
          <button
            type="button"
            onClick={() => setShowQuickCreate((prev) => !prev)}
            className="w-full py-4 px-4 rounded-xl bg-[#f3f4f6] hover:bg-slate-200/75 border border-slate-200/60 text-xs font-medium text-slate-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Rocket className="w-3.5 h-3.5 text-slate-600" />
            <span>Yeni Kayıt veya Görüşme Başlat</span>
          </button>

          {/* Direct Role Panel Launchers for Multi-Role User */}
          <div className="mt-2.5 divide-y divide-slate-200/80 border-b border-slate-200/80">
            {activeRoles.includes("advisor") && (
              <button
                type="button"
                onClick={() => onNavigateSection("advisor-overview")}
                className="w-full py-2.5 px-1 flex items-center justify-between text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <UserCheck className="w-3.5 h-3.5 text-sky-600" />
                  Danışman Paneline Geç (48 Öğrenci)
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
            {activeRoles.includes("institution") && (
              <button
                type="button"
                onClick={() => onNavigateSection("institution-overview")}
                className="w-full py-2.5 px-1 flex items-center justify-between text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                  Kurum Sahibi Paneline Geç
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
            {activeRoles.includes("sysop") && (
              <button
                type="button"
                onClick={() => onNavigateSection("sysop-overview")}
                className="w-full py-2.5 px-1 flex items-center justify-between text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <Shield className="w-3.5 h-3.5 text-orange-600" />
                  Sysop Sistem Yönetimine Geç
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
            {activeRoles.includes("student") && (
              <button
                type="button"
                onClick={() => onNavigateSection("student-overview")}
                className="w-full py-2.5 px-1 flex items-center justify-between text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <GraduationCap className="w-3.5 h-3.5 text-violet-600" />
                  Öğrenci Paneline Geç
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
          </div>
        </div>

        {/* Column 3: Son İşlemler (Recents) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-600">
              Son İşlemler
            </span>
            <button
              type="button"
              className="text-slate-400 hover:text-slate-600 p-1 rounded cursor-pointer"
              aria-label="Diğer seçenekler"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
            {visibleRecents.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.targetSection)}
                className="w-full py-3 px-1 flex items-center justify-between gap-2 hover:bg-slate-50/90 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <History className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <p className="text-xs truncate">
                    <span className="text-slate-500">{item.category}</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="font-semibold text-slate-800">
                      {item.title}
                    </span>
                  </p>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline Quick Create Drawer (when clicking "Yeni Kayıt veya Görüşme Başlat") */}
      {showQuickCreate && (
        <form
          onSubmit={handleQuickCreateSubmit}
          className="mt-6 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">
                Hızlı Kayıt Oluştur (Aktif Rollerinize Göre):
              </span>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px]">
                {activeRoles.includes("advisor") && (
                  <button
                    type="button"
                    onClick={() => setQuickCreateType("student")}
                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                      quickCreateType === "student"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    Danışman: Öğrenci Ekle
                  </button>
                )}
                {activeRoles.includes("institution") && (
                  <button
                    type="button"
                    onClick={() => setQuickCreateType("teacher")}
                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                      quickCreateType === "teacher"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    Kurum Sahibi: Öğretmen Ata
                  </button>
                )}
                {activeRoles.includes("sysop") && (
                  <button
                    type="button"
                    onClick={() => setQuickCreateType("institution")}
                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                      quickCreateType === "institution"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    Sysop: Yeni Kurum Tanımla
                  </button>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowQuickCreate(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          {quickSuccessMessage ? (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{quickSuccessMessage}</span>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                required
                value={quickInputName}
                onChange={(e) => setQuickInputName(e.target.value)}
                placeholder={
                  quickCreateType === "student"
                    ? "Öğrenci Adı Soyadı (Örn: Caner Aydın)..."
                    : quickCreateType === "teacher"
                      ? "Danışman Öğretmen Adı (Örn: Doç. Dr. Hakan Kaya)..."
                      : "Kurum Adı ve Alan Adı (Örn: Rota Akademi)..."
                }
                className="flex-1 text-xs px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-slate-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
              >
                Hemen Ekle
              </button>
            </div>
          )}
        </form>
      )}

      {/* Callout Banner Card (Exact Cloudflare "Meet the Agentic Internet Builders IRL" Banner Style) */}
      <div className="mt-10 p-2 rounded-2xl bg-[#f7f7f8] border border-slate-200/80">
        <div className="bg-white rounded-xl border border-slate-200/60 p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Left Orange Visual Tile */}
            <div className="w-full sm:w-28 h-20 rounded-xl bg-gradient-to-br from-[#ff7a18] via-[#ff5500] to-[#e03e00] relative overflow-hidden shrink-0 flex items-center justify-center shadow-xs">
              <div className="w-20 h-20 rounded-full border border-white/25 absolute -bottom-6 -left-4" />
              <div className="w-16 h-16 rounded-full border border-white/20 absolute -top-4 -right-4" />
              <span className="text-white/95 font-bold text-xs tracking-wider uppercase">
                Çoklu Rol
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  {account.label} — Tek Hesapla Kesintisiz Yönetim
                </h3>
                <div className="flex items-center -space-x-1.5">
                  {Object.values(ROLE_PROFILES).map((p) => (
                    <img
                      key={p.role}
                      src={p.avatarUrl}
                      alt={p.fullName}
                      className="w-5 h-5 rounded-full border border-white object-cover"
                    />
                  ))}
                  <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] text-slate-500">
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                {account.description} Çıkış yapmadan sol menüden veya hızlı
                kartlardan tüm yetki alanlarınıza erişebilirsiniz.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateSection("packages")}
            className="px-4 py-2 rounded-lg bg-[#f65b1a] hover:bg-[#df4d10] text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
          >
            Paket & Yetkileri İncele
          </button>
        </div>
      </div>

      {/* Bottom Analytics Section (Matches "Analytics" + "Last 24 hours" + "+" + "↻" in screenshot) */}
      <div className="mt-10 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Analytics
            </h2>
            <p className="text-[11px] text-slate-500">
              Sahip olduğunuz tüm rollerin ({activeRoles.length} aktif rol)
              birleştirilmiş canlı metrikleri
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setTimeRange((t) =>
                  t === "Son 24 saat" ? "Son 30 gün" : "Son 24 saat"
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200/90 hover:border-slate-300 text-xs font-medium text-slate-700 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{timeRange}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowQuickCreate(true)}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200/90 hover:border-slate-300 flex items-center justify-center text-slate-600 cursor-pointer"
              aria-label="Bileşen ekle"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-lg bg-white border border-slate-200/90 hover:border-slate-300 flex items-center justify-center text-slate-600 cursor-pointer"
              aria-label="Yenile"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Multi-Role Analytics Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          {activeRoles.includes("sysop") && (
            <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700">
                  <Shield className="w-3.5 h-3.5" />
                  Sysop Platform Özeti
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection("sysop-overview")}
                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <span>Detay</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <p className="text-[11px] text-slate-400">Abone Kurum</p>
                  <p className="text-lg font-bold text-slate-900">312</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Aylık MRR</p>
                  <p className="text-lg font-bold text-slate-900">₺1.24M</p>
                </div>
              </div>
              <div className="text-[11px] text-emerald-700 bg-emerald-50/70 px-2.5 py-1 rounded-md">
                Tüm servisler %99.98 uptime ile aktif
              </div>
            </div>
          )}

          {activeRoles.includes("institution") && (
            <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <Building2 className="w-3.5 h-3.5" />
                  Kurum Sahibi Özeti
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection("institution-overview")}
                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <span>Detay</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <p className="text-[11px] text-slate-400">Kurum Öğrencisi</p>
                  <p className="text-lg font-bold text-slate-900">1.248</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Danışman Kadrosu</p>
                  <p className="text-lg font-bold text-slate-900">28 Öğretmen</p>
                </div>
              </div>
              <div className="text-[11px] text-slate-600 bg-slate-100/80 px-2.5 py-1 rounded-md">
                Modern Kolej • Kurumsal Enterprise Lisansı
              </div>
            </div>
          )}

          {activeRoles.includes("advisor") && (
            <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                  <UserCheck className="w-3.5 h-3.5" />
                  Birebir Danışmanlık Özeti
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection("advisor-overview")}
                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <span>Detay</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <p className="text-[11px] text-slate-400">Kendi Öğrencilerim</p>
                  <p className="text-lg font-bold text-slate-900">48 / 250</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Bugünkü Görüşme</p>
                  <p className="text-lg font-bold text-slate-900">3 Randevu</p>
                </div>
              </div>
              <div className="text-[11px] text-sky-800 bg-sky-50/80 px-2.5 py-1 rounded-md">
                5 bekleyen öğrenci görevi onayınızı bekliyor
              </div>
            </div>
          )}

          {activeRoles.includes("student") && (
            <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Öğrenci Akademik Özeti
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateSection("student-overview")}
                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <span>Detay</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <p className="text-[11px] text-slate-400">Genel Ortalama</p>
                  <p className="text-lg font-bold text-slate-900">3.24 GPA</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Tamamlanan Ders</p>
                  <p className="text-lg font-bold text-slate-900">18 / 24</p>
                </div>
              </div>
              <div className="text-[11px] text-violet-800 bg-violet-50/80 px-2.5 py-1 rounded-md">
                Danışman: Ayşe Demir • Yarın 14:00 görüşme
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
