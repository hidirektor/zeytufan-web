"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Home,
  History,
  Globe,
  Activity,
  ChevronRight,
  ChevronsUpDown,
  Search,
  Sparkles,
  HelpCircle,
  User,
  PanelLeft,
  Shield,
  Building2,
  UserCheck,
  GraduationCap,
  Users,
  Video,
  CheckSquare,
  Layers,
  CreditCard,
  Server,
  Settings,
  BookOpen,
  Check,
  X,
  LogOut,
} from "lucide-react";
import { MULTI_ROLE_ACCOUNTS, ROLE_BADGE_META } from "@/constants";
import type {
  MultiRoleAccount,
  MultiRolePresetId,
  UserRole,
} from "@/types";

interface SidebarNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string;
  hasChevron?: boolean;
}

interface SidebarRoleGroup {
  role: UserRole;
  groupTitle: string;
  items: SidebarNavItem[];
}

const TOP_STATIC_ITEMS: SidebarNavItem[] = [
  {
    id: "account-home",
    label: "Account home",
    icon: <Home className="w-4 h-4" />,
    hasChevron: false,
  },
  {
    id: "recents",
    label: "Son İşlemler",
    icon: <History className="w-4 h-4" />,
    hasChevron: true,
  },
  {
    id: "domains",
    label: "Kurumlarım",
    icon: <Globe className="w-4 h-4" />,
    hasChevron: true,
  },
  {
    id: "observability",
    label: "Gözlem & Analitik",
    icon: <Activity className="w-4 h-4" />,
    badge: "New",
    hasChevron: true,
  },
];

const ROLE_SIDEBAR_GROUPS: SidebarRoleGroup[] = [
  {
    role: "advisor",
    groupTitle: "Danışmanlık & Koçluk",
    items: [
      {
        id: "advisor-overview",
        label: "Danışman Paneli",
        icon: <UserCheck className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-students",
        label: "Öğrencilerim",
        icon: <Users className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-meetings",
        label: "Görüşmeler & Takvim",
        icon: <Video className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-tasks",
        label: "Görevler & Notlar",
        icon: <CheckSquare className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
  {
    role: "institution",
    groupTitle: "Kurum Sahibi & Yönetim",
    items: [
      {
        id: "institution-overview",
        label: "Kurum Özeti",
        icon: <Building2 className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-advisors",
        label: "Danışman Kadrosu",
        icon: <UserCheck className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-students",
        label: "Öğrenci & Atamalar",
        icon: <GraduationCap className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-departments",
        label: "Bölümler & Raporlar",
        icon: <Layers className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "packages",
        label: "Paket & Faturalama",
        icon: <CreditCard className="w-4 h-4" />,
        badge: "New",
        hasChevron: true,
      },
    ],
  },
  {
    role: "sysop",
    groupTitle: "Sysop & Platform",
    items: [
      {
        id: "sysop-overview",
        label: "Sistem Özeti (Sysop)",
        icon: <Shield className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "sysop-institutions",
        label: "Abone Kurumlar",
        icon: <Building2 className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "sysop-health",
        label: "Altyapı & Sağlık",
        icon: <Server className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
  {
    role: "student",
    groupTitle: "Öğrenci Portalı",
    items: [
      {
        id: "student-overview",
        label: "Akademik Durumum",
        icon: <GraduationCap className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "student-courses",
        label: "Derslerim & Görüşme",
        icon: <BookOpen className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
];

interface DashboardShellProps {
  activePresetId: MultiRolePresetId;
  onSelectPreset: (presetId: MultiRolePresetId) => void;
  activeRoles: UserRole[];
  onToggleRole: (role: UserRole) => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  children: ReactNode;
}

export function DashboardShell({
  activePresetId,
  onSelectPreset,
  activeRoles,
  onToggleRole,
  activeSection,
  onSectionChange,
  children,
}: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [commandModalOpen, setCommandModalOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [aiModalOpen, setAiModalOpen] = useState(false);

  const currentAccount: MultiRoleAccount = MULTI_ROLE_ACCOUNTS[activePresetId];

  // Keyboard shortcut Cmd+K / Ctrl+K for Quick Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandModalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandModalOpen(false);
        setAccountDropdownOpen(false);
        setAiModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const visibleRoleGroups = ROLE_SIDEBAR_GROUPS.filter((group) =>
    activeRoles.includes(group.role)
  );

  const allCommandItems = [
    ...TOP_STATIC_ITEMS.map((i) => ({ ...i, group: "Genel" })),
    ...visibleRoleGroups.flatMap((g) =>
      g.items.map((i) => ({ ...i, group: g.groupTitle }))
    ),
    {
      id: "packages",
      label: "Paket & Lisans Yönetimi",
      icon: <CreditCard className="w-4 h-4" />,
      group: "Hesap",
    },
  ].filter(
    (item) =>
      item.label.toLowerCase().includes(commandQuery.toLowerCase()) ||
      item.group.toLowerCase().includes(commandQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 flex flex-col">
      {/* Main Horizontal Split: Sidebar + Right Area */}
      <div className="flex-1 flex min-h-screen">
        {/* Cloudflare-Style Left Sidebar */}
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-64"
          } bg-white border-r border-slate-200/80 shrink-0 flex flex-col justify-between transition-all duration-200 relative z-30`}
        >
          {/* Top part of Sidebar */}
          <div className="flex flex-col min-h-0 flex-1">
            {/* Top-Left Account Switcher Header ("info@napcaz.com's... ⌄") */}
            <div className="h-14 px-3 border-b border-slate-100 flex items-center justify-between relative">
              <button
                type="button"
                onClick={() => setAccountDropdownOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100/80 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#f65b1a] to-[#ff8533] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                    Z
                  </div>
                  {!sidebarCollapsed && (
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {currentAccount.email}&apos;s...
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {activeRoles
                          .map((r) => ROLE_BADGE_META[r].shortLabel)
                          .join(" + ")}
                      </p>
                    </div>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </button>

              {/* Account & Multi-Role Combination Popover */}
              {accountDropdownOpen && (
                <div className="absolute left-3 top-14 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl p-3 z-50 space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Çoklu Rol Hesap Senaryoları
                    </span>
                    <button
                      type="button"
                      onClick={() => setAccountDropdownOpen(false)}
                      className="text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    {(
                      Object.values(MULTI_ROLE_ACCOUNTS) as MultiRoleAccount[]
                    ).map((preset) => {
                      const isCurrent = preset.id === activePresetId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            onSelectPreset(preset.id);
                            setAccountDropdownOpen(false);
                          }}
                          className={`w-full p-2.5 rounded-xl text-left flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-slate-100 text-slate-900"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">
                              {preset.label}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {preset.fullName} ({preset.email})
                            </p>
                          </div>
                          {isCurrent && (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[11px] font-semibold text-slate-500 px-1 mb-2">
                      Aktif Hesaptaki Rolleri Özelleştir:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        ["sysop", "institution", "advisor", "student"] as UserRole[]
                      ).map((r) => {
                        const checked = activeRoles.includes(r);
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() => onToggleRole(r)}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer ${
                              checked
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-white text-slate-600 border-slate-200"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                checked ? "bg-emerald-400" : "bg-slate-300"
                              }`}
                            />
                            <span className="truncate">
                              {ROLE_BADGE_META[r].shortLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Quick Search Input ("Quick search... ⌘K") */}
            {!sidebarCollapsed && (
              <div className="px-3 pt-3 pb-2">
                <button
                  type="button"
                  onClick={() => setCommandModalOpen(true)}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg border border-slate-200/90 bg-white hover:border-slate-300 text-xs text-slate-400 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <span>Quick search...</span>
                  </span>
                  <kbd className="text-[10px] font-semibold text-slate-400">
                    ⌘K
                  </kbd>
                </button>
              </div>
            )}

            {/* Scrollable Navigation Groups */}
            <nav className="flex-1 overflow-y-auto px-2.5 py-2 space-y-5">
              {/* Top Ungrouped Items */}
              <div className="space-y-0.5">
                {TOP_STATIC_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSectionChange(item.id)}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        isActive
                          ? "bg-slate-100/90 text-slate-900 font-semibold"
                          : "text-slate-600 hover:bg-slate-100/60 hover:text-slate-900 font-medium"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-slate-500 shrink-0">
                          {item.icon}
                        </span>
                        {!sidebarCollapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                        {!sidebarCollapsed && item.badge && (
                          <span className="px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-700 text-[10px] font-semibold">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      {!sidebarCollapsed && item.hasChevron && (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Multi-Role Categorized Sections ("Build", "Protect & connect" equivalent) */}
              {visibleRoleGroups.map((group) => (
                <div key={group.role} className="space-y-0.5">
                  {!sidebarCollapsed && (
                    <div className="px-2.5 pb-1 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-400">
                        {group.groupTitle}
                      </span>
                    </div>
                  )}
                  {group.items.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSectionChange(item.id)}
                        title={sidebarCollapsed ? item.label : undefined}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                          isActive
                            ? "bg-slate-100/90 text-slate-900 font-semibold"
                            : "text-slate-600 hover:bg-slate-100/60 hover:text-slate-900 font-medium"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="text-slate-500 shrink-0">
                            {item.icon}
                          </span>
                          {!sidebarCollapsed && (
                            <span className="truncate">{item.label}</span>
                          )}
                          {!sidebarCollapsed && item.badge && (
                            <span className="px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-700 text-[10px] font-semibold">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        {!sidebarCollapsed && item.hasChevron && (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

          {/* Bottom Manage Account & Collapse Footer */}
          <div className="border-t border-slate-200/70">
            <div className="p-2">
              <button
                type="button"
                onClick={() => onSectionChange("packages")}
                className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeSection === "packages"
                    ? "bg-slate-100 text-slate-900 font-semibold"
                    : "text-slate-600 hover:bg-slate-100/60 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-slate-500 shrink-0" />
                  {!sidebarCollapsed && <span>Manage account</span>}
                </span>
                {!sidebarCollapsed && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            </div>

            <div className="px-3 py-2.5 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSidebarCollapsed((c) => !c)}
                className="w-7 h-7 rounded-md border border-slate-200/90 hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                aria-label="Kenar çubuğunu daralt"
              >
                <PanelLeft className="w-3.5 h-3.5" />
              </button>

              {!sidebarCollapsed && (
                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                  <Link href="/" className="hover:text-slate-700">
                    Ana Sayfa
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                  >
                    <LogOut className="w-3 h-3" />
                    Çıkış
                  </Link>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right Content Column */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          {/* Top Header Bar (Matches screenshot top bar + Multi-Role Preset Switcher) */}
          <header className="min-h-13 border-b border-slate-200/70 bg-white px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
            {/* Left: Quick Multi-Role Scenario Switcher */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 hidden xl:inline">
                Rol Kombinasyonu:
              </span>
              {(
                [
                  {
                    id: "sysop-institution-advisor",
                    label: "Sysop + Kurum Sahibi + Danışman",
                  },
                  {
                    id: "institution-advisor",
                    label: "Kurum Sahibi + Danışman",
                  },
                  {
                    id: "advisor-only",
                    label: "Sadece Danışman",
                  },
                  {
                    id: "student-only",
                    label: "Öğrenci",
                  },
                ] as { id: MultiRolePresetId; label: string }[]
              ).map((preset) => {
                const isSelected = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPreset(preset.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-2xs"
                        : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Right: Ask AI, Support, User Icon (Exact match to screenshot top-right) */}
            <div className="flex items-center gap-4 ml-auto">
              <button
                type="button"
                onClick={() => setAiModalOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-700" />
                <span>Ask AI</span>
              </button>

              <button
                type="button"
                onClick={() => onSectionChange("packages")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                <span>Support</span>
              </button>

              <button
                type="button"
                onClick={() => setAccountDropdownOpen((prev) => !prev)}
                className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-200 cursor-pointer overflow-hidden"
                aria-label="Kullanıcı Profili"
              >
                {currentAccount.avatarUrl ? (
                  <img
                    src={currentAccount.avatarUrl}
                    alt={currentAccount.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </header>

          {/* Ask AI Assistant Quick Drawer */}
          {aiModalOpen && (
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Sparkles className="w-4 h-4 text-[#f65b1a] shrink-0" />
                <span>
                  <strong>Zeytufan AI Asistan:</strong> Merhaba{" "}
                  {currentAccount.fullName}! Aktif{" "}
                  <strong>
                    {activeRoles
                      .map((r) => ROLE_BADGE_META[r].shortLabel)
                      .join(" + ")}
                  </strong>{" "}
                  yetkilerinizle bugün riskli öğrencileri listelememi veya kurum
                  danışman kotalarını dengelememi ister misiniz?
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAiModalOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                Kapat
              </button>
            </div>
          )}

          {/* Main View Canvas */}
          <main className="flex-1 p-4 sm:p-7 bg-white">{children}</main>
        </div>
      </div>

      {/* Cmd+K Quick Search Modal */}
      {commandModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Modül, kurum, danışman veya öğrenci ara..."
                className="flex-1 text-xs sm:text-sm text-slate-800 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandModalOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 divide-y divide-slate-100">
              {allCommandItems.map((item) => (
                <button
                  key={`${item.group}-${item.id}`}
                  type="button"
                  onClick={() => {
                    onSectionChange(item.id);
                    setCommandModalOpen(false);
                    setCommandQuery("");
                  }}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-slate-800 font-medium">
                    <span className="text-slate-400">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {item.group} →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
