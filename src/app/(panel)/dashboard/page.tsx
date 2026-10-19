"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { AccountHomeView } from "@/widgets/dashboard/account-home.widget";
import { StudentDashboardView } from "@/widgets/dashboard/student-overview.widget";
import { AdvisorDashboardView } from "@/widgets/dashboard/advisor-overview.widget";
import { InstitutionDashboardView } from "@/widgets/dashboard/institution-overview.widget";
import { SysopDashboardView } from "@/widgets/dashboard/sysop-overview.widget";
import { PackagingMatrixWidget } from "@/widgets/billing/pricing-matrix.widget";
import { WidgetCard } from "@/components/ui/widget-card";
import { MULTI_ROLE_ACCOUNTS, ROLE_BADGE_META, ROLE_PROFILES } from "@/constants";
import type { MultiRoleAccount, UserRole } from "@/types";

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleParam = searchParams.get("role") as UserRole | null;

  // Logged-in user always has Sysop + Kurum Sahibi + Danışman roles assigned
  // (plus student if they logged in via student demo)
  const activeRoles: UserRole[] =
    roleParam === "student"
      ? ["sysop", "institution", "advisor", "student"]
      : ["sysop", "institution", "advisor"];

  const baseAccount = MULTI_ROLE_ACCOUNTS["sysop-institution-advisor"];
  const profileFromRole =
    roleParam && ROLE_PROFILES[roleParam] ? ROLE_PROFILES[roleParam] : null;

  const currentAccount: MultiRoleAccount = profileFromRole
    ? {
        ...baseAccount,
        fullName: profileFromRole.fullName,
        email: profileFromRole.email,
        avatarUrl: profileFromRole.avatarUrl,
        avatarInitials: profileFromRole.avatarInitials,
        roles: activeRoles,
      }
    : {
        ...baseAccount,
        roles: activeRoles,
      };

  const [activeSection, setActiveSection] = useState<string>("account-home");
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    "pkg-institution-enterprise"
  );

  const isAdvisorSection = activeSection.startsWith("advisor-");
  const isInstitutionSection = activeSection.startsWith("institution-");
  const isSysopSection = activeSection.startsWith("sysop-");
  const isStudentSection = activeSection.startsWith("student-");

  const activeRoleView: UserRole | "hub" = isSysopSection
    ? "sysop"
    : isInstitutionSection
      ? "institution"
      : isAdvisorSection
        ? "advisor"
        : isStudentSection
          ? "student"
          : "hub";

  const handleSelectRoleView = (target: UserRole | "hub") => {
    if (target === "hub") {
      setActiveSection("account-home");
      return;
    }
    const sectionMap: Record<UserRole, string> = {
      sysop: "sysop-overview",
      institution: "institution-overview",
      advisor: "advisor-overview",
      student: "student-overview",
    };
    setActiveSection(sectionMap[target]);
    router.replace(`/dashboard?role=${target}`, { scroll: false });
  };

  return (
    <DashboardShell
      account={currentAccount}
      activeRoles={activeRoles}
      activeRoleView={activeRoleView}
      onSelectRoleView={handleSelectRoleView}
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
          onSelectRoleView={handleSelectRoleView}
          onNavigateSection={setActiveSection}
        />
      ) : (
        <div className="max-w-[1360px] mx-auto space-y-6">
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
