"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, Shield, Building2, UserCheck, GraduationCap } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { AccountHomeView } from "@/widgets/dashboard/account-home.widget";
import { StudentDashboardView } from "@/widgets/dashboard/student-overview.widget";
import { AdvisorDashboardView } from "@/widgets/dashboard/advisor-overview.widget";
import { InstitutionDashboardView } from "@/widgets/dashboard/institution-overview.widget";
import { SysopDashboardView } from "@/widgets/dashboard/sysop-overview.widget";
import { PackagingMatrixWidget } from "@/widgets/billing/pricing-matrix.widget";
import { WidgetCard } from "@/components/ui/widget-card";
import { MULTI_ROLE_ACCOUNTS, ROLE_BADGE_META } from "@/constants";
import type { MultiRolePresetId, UserRole } from "@/types";

function mapRoleParamToPreset(roleParam: string | null): MultiRolePresetId {
  if (roleParam === "sysop") return "sysop-institution-advisor";
  if (roleParam === "institution") return "institution-advisor";
  if (roleParam === "advisor") return "institution-advisor";
  if (roleParam === "student") return "student-only";
  return "sysop-institution-advisor";
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleParam = searchParams.get("role");

  const [activePresetId, setActivePresetId] = useState<MultiRolePresetId>(() =>
    mapRoleParamToPreset(roleParam)
  );
  const [customRoles, setCustomRoles] = useState<UserRole[] | null>(null);
  const [activeSection, setActiveSection] = useState<string>("account-home");
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    "pkg-institution-enterprise"
  );

  const currentAccount = MULTI_ROLE_ACCOUNTS[activePresetId];
  const activeRoles = customRoles ?? currentAccount.roles;

  const handleSelectPreset = (presetId: MultiRolePresetId) => {
    setActivePresetId(presetId);
    setCustomRoles(null);
    setActiveSection("account-home");
    const primaryRole = MULTI_ROLE_ACCOUNTS[presetId].roles[0];
    router.replace(`/dashboard?role=${primaryRole}`, { scroll: false });
  };

  const handleToggleRole = (role: UserRole) => {
    setCustomRoles((prev) => {
      const base = prev ?? currentAccount.roles;
      if (base.includes(role)) {
        // Keep at least 1 active role
        if (base.length <= 1) return base;
        return base.filter((r) => r !== role);
      }
      return [...base, role];
    });
  };

  const isAdvisorSection = activeSection.startsWith("advisor-");
  const isInstitutionSection = activeSection.startsWith("institution-");
  const isSysopSection = activeSection.startsWith("sysop-");
  const isStudentSection = activeSection.startsWith("student-");

  return (
    <DashboardShell
      activePresetId={activePresetId}
      onSelectPreset={handleSelectPreset}
      activeRoles={activeRoles}
      onToggleRole={handleToggleRole}
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    >
      {activeSection === "account-home" ||
      activeSection === "recents" ||
      activeSection === "domains" ||
      activeSection === "observability" ? (
        <AccountHomeView
          account={currentAccount}
          activeRoles={activeRoles}
          onToggleRole={handleToggleRole}
          onNavigateSection={setActiveSection}
        />
      ) : (
        <div className="max-w-[1360px] mx-auto space-y-6">
          {/* Sub-view Top Navigation Bar: Back to Account Home + Active Multi-Role Hat Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
            <button
              type="button"
              onClick={() => setActiveSection("account-home")}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Account home (Genel Merkez)</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 mr-1">
                Hesabınızdaki Roller Arası Geçiş:
              </span>
              {activeRoles.includes("sysop") && (
                <button
                  type="button"
                  onClick={() => setActiveSection("sysop-overview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isSysopSection
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Sysop Görünümü</span>
                </button>
              )}
              {activeRoles.includes("institution") && (
                <button
                  type="button"
                  onClick={() => setActiveSection("institution-overview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isInstitutionSection
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Kurum Sahibi Görünümü</span>
                </button>
              )}
              {activeRoles.includes("advisor") && (
                <button
                  type="button"
                  onClick={() => setActiveSection("advisor-overview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isAdvisorSection
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Danışman Görünümü</span>
                </button>
              )}
              {activeRoles.includes("student") && (
                <button
                  type="button"
                  onClick={() => setActiveSection("student-overview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isStudentSection
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Öğrenci Görünümü</span>
                </button>
              )}
            </div>
          </div>

          {activeSection === "packages" ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Hesap, Rol ve Paket Yönetimi
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Aktif rolleriniz:{" "}
                  {activeRoles
                    .map((r) => ROLE_BADGE_META[r].shortLabel)
                    .join(" + ")}{" "}
                  • Bireysel danışman kotanızı ve kurumsal öğretmen/öğrenci
                  lisanslarınızı tek hesaptan yönetin
                </p>
              </div>
              <WidgetCard
                title="Aktif Paket ve Ölçeklendirme Seçenekleri"
                subtitle="İhtiyacınıza göre bireysel danışman kotanızı veya kurumsal öğretmen/öğrenci lisansınızı yükseltin"
              >
                <PackagingMatrixWidget
                  compact
                  activePackageId={selectedPackageId}
                  onSelectPackage={(pkgId) => setSelectedPackageId(pkgId)}
                />
              </WidgetCard>
            </div>
          ) : isSysopSection ? (
            <SysopDashboardView />
          ) : isInstitutionSection ? (
            <InstitutionDashboardView />
          ) : isStudentSection ? (
            <StudentDashboardView />
          ) : (
            <AdvisorDashboardView />
          )}
        </div>
      )}
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <DashboardContent />
    </Suspense>
  );
}
