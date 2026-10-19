"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Home,
  Users,
  Video,
  CheckSquare,
  Calendar,
  FileText,
  BarChart3,
  Bell,
  Settings,
  CreditCard,
  Building2,
  GraduationCap,
  UserCheck,
  Shield,
  Search,
  ChevronDown,
  MessageSquare,
  BookOpen,
  Layers,
  LogOut,
  Package,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ROLE_PROFILES } from "@/data/mock-data";
import type { UserRole } from "@/types/zeytufan";

interface NavItem {
  id: string;
  label: string;
  icon: ReactNode;
}

const ROLE_SIDEBAR_ITEMS: Record<UserRole, NavItem[]> = {
  student: [
    { id: "overview", label: "Ana Sayfa", icon: <Home className="w-4 h-4" /> },
    { id: "academic", label: "Akademik Bilgiler", icon: <BookOpen className="w-4 h-4" /> },
    { id: "meetings", label: "Görüşmeler", icon: <Video className="w-4 h-4" /> },
    { id: "tasks", label: "Görevlerim", icon: <CheckSquare className="w-4 h-4" /> },
    { id: "documents", label: "Belgelerim", icon: <FileText className="w-4 h-4" /> },
    { id: "messages", label: "Mesajlar", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "announcements", label: "Duyurular", icon: <Bell className="w-4 h-4" /> },
    { id: "settings", label: "Ayarlar", icon: <Settings className="w-4 h-4" /> },
  ],
  advisor: [
    { id: "overview", label: "Ana Sayfa", icon: <Home className="w-4 h-4" /> },
    { id: "students", label: "Öğrencilerim", icon: <Users className="w-4 h-4" /> },
    { id: "meetings", label: "Görüşmeler", icon: <Video className="w-4 h-4" /> },
    { id: "tasks", label: "Görevler", icon: <CheckSquare className="w-4 h-4" /> },
    { id: "calendar", label: "Takvim", icon: <Calendar className="w-4 h-4" /> },
    { id: "notes", label: "Notlar", icon: <FileText className="w-4 h-4" /> },
    { id: "reports", label: "Raporlar", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "packages", label: "Paket ve Kotam", icon: <Package className="w-4 h-4" /> },
    { id: "messages", label: "Mesajlar", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "settings", label: "Ayarlar", icon: <Settings className="w-4 h-4" /> },
  ],
  institution: [
    { id: "overview", label: "Ana Sayfa", icon: <Home className="w-4 h-4" /> },
    { id: "students", label: "Öğrenciler", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "advisors", label: "Danışmanlar (Öğretmenler)", icon: <UserCheck className="w-4 h-4" /> },
    { id: "departments", label: "Bölümler", icon: <Layers className="w-4 h-4" /> },
    { id: "meetings", label: "Görüşmeler", icon: <Video className="w-4 h-4" /> },
    { id: "reports", label: "Raporlar", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "announcements", label: "Duyurular", icon: <Bell className="w-4 h-4" /> },
    { id: "packages", label: "Ödeme ve Paket", icon: <CreditCard className="w-4 h-4" /> },
    { id: "settings", label: "Ayarlar", icon: <Settings className="w-4 h-4" /> },
  ],
  sysop: [
    { id: "overview", label: "Ana Sayfa", icon: <Home className="w-4 h-4" /> },
    { id: "institutions", label: "Kurumlar", icon: <Building2 className="w-4 h-4" /> },
    { id: "users", label: "Kullanıcılar", icon: <Users className="w-4 h-4" /> },
    { id: "students", label: "Öğrenciler", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "advisors", label: "Danışmanlar", icon: <UserCheck className="w-4 h-4" /> },
    { id: "packages", label: "Paket ve Abonelikler", icon: <Package className="w-4 h-4" /> },
    { id: "payments", label: "Ödemeler", icon: <CreditCard className="w-4 h-4" /> },
    { id: "reports", label: "Raporlar", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "announcements", label: "Duyurular", icon: <Bell className="w-4 h-4" /> },
    { id: "settings", label: "Sistem Ayarları", icon: <Settings className="w-4 h-4" /> },
  ],
};

interface DashboardShellProps {
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  children: ReactNode;
}

export function DashboardShell({
  activeRole,
  onRoleChange,
  activeSection,
  onSectionChange,
  children,
}: DashboardShellProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const profile = ROLE_PROFILES[activeRole];
  const navItems = ROLE_SIDEBAR_ITEMS[activeRole];

  const searchPlaceholder =
    activeRole === "sysop"
      ? "Kullanıcı, kurum veya işlem ara..."
      : activeRole === "institution"
        ? "Öğrenci, danışman öğretmen veya içerik ara..."
        : activeRole === "advisor"
          ? "Öğrenci ara..."
          : "Bir şeyler ara...";

  return (
    <div className="min-h-screen bg-[#f3f6f4] flex flex-col">
      {/* Interactive Demo Role Switcher Top Strip */}
      <div className="bg-[#071f17] text-white px-4 py-2 border-b border-emerald-900/60">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-400/30">
              CANLI ROL SİMÜLATÖRÜ
            </span>
            <span className="text-emerald-100/80 hidden sm:inline">
              Tüm rolleri demo verileriyle anında deneyimleyin:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "student", label: "1. Öğrenci", icon: <GraduationCap className="w-3.5 h-3.5" /> },
                { id: "advisor", label: "2. Danışman (Bireysel Öğretmen)", icon: <UserCheck className="w-3.5 h-3.5" /> },
                { id: "institution", label: "3. Kurum", icon: <Building2 className="w-3.5 h-3.5" /> },
                { id: "sysop", label: "4. Sysop (Yönetici)", icon: <Shield className="w-3.5 h-3.5" /> },
              ] as { id: UserRole; label: string; icon: ReactNode }[]
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  onRoleChange(r.id);
                  onSectionChange("overview");
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeRole === r.id
                    ? "bg-emerald-400 text-[#071f17] shadow-xs"
                    : "bg-white/8 text-emerald-100 hover:bg-white/15"
                }`}
              >
                {r.icon}
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Dashboard Frame */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/80 shrink-0 flex flex-col justify-between p-4">
          <div>
            <div className="px-2 pt-1 pb-5 flex items-center justify-between">
              <BrandLogo size="md" href="/" />
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-[#f2f9f6] text-[#165640] border border-emerald-900/10">
                {profile.roleLabel}
              </span>
            </div>

            {/* Navigation */}
            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSectionChange(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0b2e22] text-white shadow-xs"
                        : "text-slate-600 hover:bg-[#f2f9f6] hover:text-[#0b2e22]"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Active Package Summary Box inside Sidebar */}
          <div className="hidden lg:block mt-6 pt-4 border-t border-slate-100 space-y-3">
            <div className="p-3.5 rounded-xl bg-[#f2f9f6] border border-emerald-900/10">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#165640]">
                Aktif Paket & Lisans
              </span>
              <p className="text-xs font-bold text-[#0b2e22] mt-0.5">
                {profile.packageName}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {profile.organizationName}
              </p>
              <button
                type="button"
                onClick={() => onSectionChange("packages")}
                className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-[#0b2e22] text-white text-[11px] font-semibold hover:bg-[#165640] transition-colors cursor-pointer"
              >
                Paketleri İncele
              </button>
            </div>

            <div className="flex items-center justify-between px-2 text-xs text-slate-500">
              <Link href="/" className="hover:text-[#0b2e22] font-medium">
                ← Ana Sayfa (Landing)
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-medium"
              >
                <LogOut className="w-3.5 h-3.5" />
                Çıkış
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Topbar */}
          <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-7 flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f6f8f7] border border-slate-200/80 text-xs text-[#0b2e22] placeholder:text-slate-400 focus:outline-none focus:border-[#0b2e22]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative w-9 h-9 rounded-xl bg-[#f6f8f7] border border-slate-200/70 flex items-center justify-center text-slate-600 hover:text-[#0b2e22] cursor-pointer"
                aria-label="Bildirimler"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2" />
              </button>

              <div className="h-6 w-px bg-slate-200" />

              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-full ${profile.avatarColor} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                >
                  {profile.avatarInitials}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-[#0b2e22] leading-tight">
                    {profile.fullName}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    {profile.roleLabel}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </div>
            </div>
          </header>

          {/* Main View Canvas */}
          <main className="flex-1 p-4 sm:p-7">{children}</main>
        </div>
      </div>
    </div>
  );
}
