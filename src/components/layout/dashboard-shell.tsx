"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Home,
  History,
  Globe,
  Activity,
  ChevronRight,
  ChevronDown,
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
  LogOut,
} from "lucide-react";
import { ROLE_BADGE_META } from "@/constants";
import type { MultiRoleAccount, UserRole } from "@/types";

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
    groupTitle: "Danışman & Eğitim Koçluğu",
    items: [
      {
        id: "advisor-overview",
        label: "Koçluk Paneli (Genel Bakış)",
        icon: <UserCheck className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-students",
        label: "Öğrencilerim & Veli Kayıt",
        icon: <Users className="w-4 h-4" />,
        badge: "Kayıt",
        hasChevron: true,
      },
      {
        id: "advisor-planning",
        label: "Haftalık Plan & Ödev (AI)",
        icon: <CheckSquare className="w-4 h-4" />,
        badge: "AI",
        hasChevron: true,
      },
      {
        id: "advisor-exams",
        label: "Deneme & Eksik Konu Analizi",
        icon: <Activity className="w-4 h-4" />,
        badge: "10K Soru",
        hasChevron: true,
      },
      {
        id: "advisor-tracking",
        label: "Soru, Ders & Kaynak Takibi",
        icon: <BookOpen className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-meetings",
        label: "Görüşmeler & Zoom Takvimi",
        icon: <Video className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "advisor-reports-sms",
        label: "Gelişim Raporu & SMS",
        icon: <Sparkles className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
  {
    role: "institution",
    groupTitle: "Kurum Sahibi & Bayi Yönetimi",
    items: [
      {
        id: "institution-overview",
        label: "Kurum Özeti",
        icon: <Building2 className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-advisors",
        label: "Danışman / Alt Koç Kadrosu",
        icon: <UserCheck className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-students",
        label: "Öğrenci & Koç Atamaları",
        icon: <GraduationCap className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-departments",
        label: "Bölümler & Zümre Raporları",
        icon: <Layers className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "institution-accounting",
        label: "Ön Muhasebe, Taksit & Kasa",
        icon: <CreditCard className="w-4 h-4" />,
        badge: "Kasa",
        hasChevron: true,
      },
      {
        id: "institution-store",
        label: "Online Edu Mağaza",
        icon: <Layers className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "packages",
        label: "Paket & Faturalama",
        icon: <CreditCard className="w-4 h-4" />,
        badge: "240 Gün",
        hasChevron: true,
      },
    ],
  },
  {
    role: "sysop",
    groupTitle: "Sysop & Platform Yönetimi",
    items: [
      {
        id: "sysop-overview",
        label: "Sistem Özeti (Sysop)",
        icon: <Shield className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "sysop-institutions",
        label: "Abone Kurumlar & Lisanslar",
        icon: <Building2 className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "sysop-dealers",
        label: "Bayiler & 81 İl Satış Noktası",
        icon: <Globe className="w-4 h-4" />,
        badge: "Bayi",
        hasChevron: true,
      },
      {
        id: "sysop-health",
        label: "Altyapı, Zoom & SMS Servisi",
        icon: <Server className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
  {
    role: "student",
    groupTitle: "Öğrenci Koçluk Portalı",
    items: [
      {
        id: "student-overview",
        label: "Öğrenci Paneli (Genel Bakış)",
        icon: <GraduationCap className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "student-courses",
        label: "Haftalık Çalışma Planım",
        icon: <CheckSquare className="w-4 h-4" />,
        badge: "AI Plan",
        hasChevron: true,
      },
      {
        id: "student-exams",
        label: "Kendi Testini Çöz & Video Çözüm",
        icon: <Activity className="w-4 h-4" />,
        badge: "Online",
        hasChevron: true,
      },
      {
        id: "student-tracking",
        label: "Soru & Kaynak Kitap Takibim",
        icon: <BookOpen className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "student-meetings",
        label: "Koç Görüşmelerim & Zoom",
        icon: <Video className="w-4 h-4" />,
        hasChevron: true,
      },
      {
        id: "student-reports",
        label: "Gelişim Karnem (PDF)",
        icon: <Sparkles className="w-4 h-4" />,
        hasChevron: true,
      },
    ],
  },
];

const ROLE_SWITCH_OPTIONS: {
  role: UserRole;
  sectionId: string;
  label: string;
  sublabel: string;
  icon: ReactNode;
}[] = [
  {
    role: "sysop",
    sectionId: "sysop-overview",
    label: "Sysop (Sistem Yöneticisi)",
    sublabel: "Zeytufan Cloud HQ • Tüm Kurumlar",
    icon: <Shield className="w-4 h-4 text-orange-600" />,
  },
  {
    role: "institution",
    sectionId: "institution-overview",
    label: "Kurum Sahibi",
    sublabel: "Modern Kolej & Akademi",
    icon: <Building2 className="w-4 h-4 text-emerald-700" />,
  },
  {
    role: "advisor",
    sectionId: "advisor-overview",
    label: "Danışman",
    sublabel: "Öğrenci Portföyüm & Görüşmeler",
    icon: <UserCheck className="w-4 h-4 text-sky-600" />,
  },
  {
    role: "student",
    sectionId: "student-overview",
    label: "Öğrenci",
    sublabel: "Akademik Takip Portalı",
    icon: <GraduationCap className="w-4 h-4 text-violet-600" />,
  },
];

interface DashboardShellProps {
  account: MultiRoleAccount;
  activeRoles: UserRole[];
  activeRoleView: UserRole | "hub";
  onSelectRoleView: (role: UserRole | "hub") => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  children: ReactNode;
}

export function DashboardShell({
  account,
  activeRoles,
  activeRoleView,
  onSelectRoleView,
  activeSection,
  onSectionChange,
  children,
}: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [commandModalOpen, setCommandModalOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<
    Record<string, boolean>
  >({});

  const toggleCategory = (categoryKey: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [categoryKey]: !prev[categoryKey],
    }));
  };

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

  // Filter sidebar groups strictly by the currently selected role (unless in "hub" view)
  const visibleRoleGroups =
    activeRoleView === "hub"
      ? ROLE_SIDEBAR_GROUPS.filter((group) => activeRoles.includes(group.role))
      : ROLE_SIDEBAR_GROUPS.filter((group) => group.role === activeRoleView);

  const availableRoleSwitches = ROLE_SWITCH_OPTIONS.filter((opt) =>
    activeRoles.includes(opt.role)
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

  const generalCategoryItems = TOP_STATIC_ITEMS.filter(
    (item) => item.id !== "account-home"
  );
  const accountHomeItem = TOP_STATIC_ITEMS[0];

  return (
    <div className="h-screen max-h-screen overflow-hidden bg-white text-slate-900 flex flex-col">
      {/* Main Horizontal Split: Sidebar + Right Area */}
      <div className="flex-1 flex h-full min-h-0 overflow-hidden">
        {/* Cloudflare-Style Left Sidebar (Screen Height) */}
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-64"
          } h-screen max-h-screen bg-white border-r border-slate-200/80 shrink-0 flex flex-col justify-between transition-all duration-200 relative z-30 overflow-hidden`}
        >
          {/* Top & Middle part of Sidebar */}
          <div className="flex flex-col min-h-0 flex-1 overflow-hidden">
            {/* Top-Left Account & Role Switcher Header ("info@zeytufan.com's... ⌄") */}
            <div className="h-14 px-3 flex items-center justify-between relative shrink-0">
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
                        {account.email}&apos;s...
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {activeRoleView === "hub"
                          ? activeRoles
                              .map((r) => ROLE_BADGE_META[r].shortLabel)
                              .join(" + ")
                          : `Aktif: ${ROLE_BADGE_META[activeRoleView].shortLabel}`}
                      </p>
                    </div>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </button>

              {/* Role Switcher Dropdown for the Logged-in User */}
              {accountDropdownOpen && (
                <div className="absolute left-3 top-14 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-2.5 z-50 space-y-2">
                  <div className="px-2.5 py-1.5 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">
                      {account.fullName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {account.email}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="px-2.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Rollerim Arasında Geçiş Yap
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectRoleView("hub");
                        setAccountDropdownOpen(false);
                      }}
                      className={`w-full p-2 rounded-xl text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        activeRoleView === "hub"
                          ? "bg-slate-100 text-slate-900"
                          : "hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Home className="w-4 h-4 text-slate-600 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            Account home (Birleşik Merkez)
                          </p>
                          <p className="text-[10px] text-slate-500 truncate">
                            Sysop + Kurum Sahibi + Danışman
                          </p>
                        </div>
                      </div>
                      {activeRoleView === "hub" && (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </button>

                    {availableRoleSwitches.map((item) => {
                      const isCurrent = activeRoleView === item.role;
                      return (
                        <button
                          key={item.role}
                          type="button"
                          onClick={() => {
                            onSelectRoleView(item.role);
                            setAccountDropdownOpen(false);
                          }}
                          className={`w-full p-2 rounded-xl text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-slate-100 text-slate-900"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 truncate">
                                {item.label}
                              </p>
                              <p className="text-[10px] text-slate-500 truncate">
                                {item.sublabel}
                              </p>
                            </div>
                          </div>
                          {isCurrent && (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher Segmented Bar (Always visible so user can see & switch active role sidebar) */}
            {!sidebarCollapsed && (
              <div className="px-3 pb-2 shrink-0">
                <div className="p-1 rounded-xl bg-slate-100/90 border border-slate-200/80 grid grid-cols-4 gap-1">
                  {(
                    [
                      { role: "student", label: "Öğrenci" },
                      { role: "advisor", label: "Danışman" },
                      { role: "institution", label: "Kurum" },
                      { role: "sysop", label: "Sysop" },
                    ] as const
                  ).map((tab) => {
                    const isCurrent = activeRoleView === tab.role;
                    return (
                      <button
                        key={tab.role}
                        type="button"
                        onClick={() => onSelectRoleView(tab.role)}
                        className={`py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer truncate ${
                          isCurrent
                            ? "bg-[#0b2e22] text-white shadow-2xs"
                            : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sidebar Quick Search Input ("Quick search... ⌘K") */}
            {!sidebarCollapsed && (
              <div className="px-3 pt-0.5 pb-2 shrink-0">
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

            {/* Scrollable Navigation Buttons Area */}
            <nav
              aria-label="Kenar çubuğu navigasyonu"
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-2.5 py-2 space-y-3"
            >
              {/* Primary Account Home Button */}
              {accountHomeItem && (
                <div className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => onSectionChange(accountHomeItem.id)}
                    title={sidebarCollapsed ? accountHomeItem.label : undefined}
                    className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      activeSection === accountHomeItem.id
                        ? "bg-slate-100/90 text-slate-900 font-semibold"
                        : "text-slate-600 hover:bg-slate-100/60 hover:text-slate-900 font-medium"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="text-slate-500 shrink-0">
                        {accountHomeItem.icon}
                      </span>
                      {!sidebarCollapsed && (
                        <span className="truncate">{accountHomeItem.label}</span>
                      )}
                    </span>
                  </button>
                </div>
              )}

              {/* Collapsible General Category */}
              <div className="space-y-0.5">
                {!sidebarCollapsed && (
                  <button
                    type="button"
                    onClick={() => toggleCategory("general")}
                    aria-expanded={!collapsedCategories["general"]}
                    className="w-full px-2.5 py-1.5 rounded-md flex items-center justify-between text-[11px] font-semibold text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="truncate">Genel & Gözlem</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        collapsedCategories["general"] ? "-rotate-90" : "rotate-0"
                      }`}
                    />
                  </button>
                )}

                {(!collapsedCategories["general"] || sidebarCollapsed) && (
                  <div className="space-y-0.5">
                    {generalCategoryItems.map((item) => {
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
                )}
              </div>

              {/* Dynamic Multi-Role Collapsible Categories */}
              {visibleRoleGroups.map((group) => {
                const isCategoryCollapsed = !!collapsedCategories[group.role];
                const hasActiveItem = group.items.some(
                  (item) => item.id === activeSection
                );
                return (
                  <div key={group.role} className="space-y-0.5">
                    {!sidebarCollapsed && (
                      <button
                        type="button"
                        onClick={() => toggleCategory(group.role)}
                        aria-expanded={!isCategoryCollapsed}
                        className={`w-full px-2.5 py-1.5 rounded-md flex items-center justify-between text-[11px] font-semibold transition-colors cursor-pointer ${
                          hasActiveItem
                            ? "text-slate-700 hover:bg-slate-50"
                            : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="truncate">{group.groupTitle}</span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-medium text-slate-400">
                            {group.items.length}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                              isCategoryCollapsed ? "-rotate-90" : "rotate-0"
                            }`}
                          />
                        </span>
                      </button>
                    )}

                    {(!isCategoryCollapsed || sidebarCollapsed) && (
                      <div className="space-y-0.5">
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
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Bottom Manage Account & Collapse Footer */}
          <div className="border-t border-slate-200/70 shrink-0 bg-white">
            <div className="p-2">
              <button
                type="button"
                onClick={() => onSectionChange("account-settings")}
                className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeSection === "account-settings"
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
        <div className="flex-1 flex flex-col min-w-0 h-screen max-h-screen overflow-hidden bg-white">
          {/* Clean Top Bar (Only Ask AI / Support / Profile on right) */}
          <header className="h-14 shrink-0 border-b border-slate-200/70 bg-white px-4 sm:px-6 flex items-center justify-end gap-4">
            {/* Right: Ask AI, Support, User Icon */}
            <div className="flex items-center gap-4 shrink-0">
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
                onClick={() => onSectionChange("support")}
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
                {account.avatarUrl ? (
                  <img
                    src={account.avatarUrl}
                    alt={account.fullName}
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
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Sparkles className="w-4 h-4 text-[#f65b1a] shrink-0" />
                <span>
                  <strong>Zeytufan AI Asistan:</strong> Merhaba{" "}
                  {account.fullName}!{" "}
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

          {/* Main View Canvas (Scrolls independently from screen-height sidebar) */}
          <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-7 bg-white">
            {children}
          </main>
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
