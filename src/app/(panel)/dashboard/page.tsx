"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { AccountHomeView } from "@/widgets/dashboard/account-home.widget";
import {
  AccountSettingsSupportView,
  AdvisorStudentsPortfolioView,
  DomainsWorkspacesView,
  InstitutionAdvisorsRosterView,
  InstitutionDepartmentsReportView,
  InstitutionStudentsAssignmentView,
  ObservabilityAnalyticsView,
  RecentsAuditView,
  SysopInfrastructureHealthView,
  SysopInstitutionsLicenseView,
} from "@/widgets/dashboard/hub-subpages.widget";
import { StudentDashboardView } from "@/widgets/dashboard/student-overview.widget";
import { AdvisorDashboardView } from "@/widgets/dashboard/advisor-overview.widget";
import { InstitutionDashboardView } from "@/widgets/dashboard/institution-overview.widget";
import { SysopDashboardView } from "@/widgets/dashboard/sysop-overview.widget";
import { PackagingMatrixWidget } from "@/widgets/billing/pricing-matrix.widget";
import { WeeklyPlannerAiWidget } from "@/widgets/edumy/weekly-planner-ai.widget";
import { ExamCenterAnalysisWidget } from "@/widgets/edumy/exam-center-analysis.widget";
import { QuestionResourceTrackerWidget } from "@/widgets/edumy/question-resource-tracker.widget";
import { SmartCalendarZoomWidget } from "@/widgets/edumy/smart-calendar-zoom.widget";
import { PreAccountingFinanceWidget } from "@/widgets/edumy/pre-accounting-finance.widget";
import { ReportsSmsCenterWidget } from "@/widgets/edumy/reports-sms-center.widget";
import { EduStoreDealersWidget } from "@/widgets/edumy/edu-store-dealers.widget";
import { WidgetCard } from "@/components/ui/widget-card";
import {
  MULTI_ROLE_ACCOUNTS,
  ROLE_BADGE_META,
  ROLE_PROFILES,
} from "@/constants";
import type { MultiRoleAccount, UserRole } from "@/types";

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleParam = searchParams.get("role") as UserRole | null;
  const sectionParam = searchParams.get("section");

  // Logged-in user always has Sysop + Kurum Sahibi + Danışman roles assigned
  // (plus student if they logged in via student demo)
  const activeRoles: UserRole[] =
    roleParam === "student"
      ? ["sysop", "institution", "advisor", "student"]
      : ["sysop", "institution", "advisor", "student"];

  const urlKey = `${roleParam || ""}:${sectionParam || ""}`;

  const [overrideState, setOverrideState] = useState<{
    urlKey: string;
    section: string;
  } | null>(null);
  const [selectedPackageId, setSelectedPackageId] =
    useState<string>("pkg-edumy-silver");

  const defaultSectionFromUrl = sectionParam
    ? sectionParam
    : roleParam === "advisor"
      ? "advisor-overview"
      : roleParam === "institution"
        ? "institution-overview"
        : roleParam === "sysop"
          ? "sysop-overview"
          : roleParam === "student"
            ? "student-overview"
            : "account-home";

  const activeSection =
    overrideState && overrideState.urlKey === urlKey
      ? overrideState.section
      : defaultSectionFromUrl;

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
          : roleParam && ROLE_PROFILES[roleParam]
            ? roleParam
            : "hub";

  const effectiveRoleForProfile: UserRole | null =
    activeRoleView !== "hub" ? activeRoleView : roleParam;

  const baseAccount = MULTI_ROLE_ACCOUNTS["sysop-institution-advisor"];
  const profileFromRole =
    effectiveRoleForProfile && ROLE_PROFILES[effectiveRoleForProfile]
      ? ROLE_PROFILES[effectiveRoleForProfile]
      : null;

  const currentAccount: MultiRoleAccount = profileFromRole
    ? {
        ...baseAccount,
        fullName: profileFromRole.fullName,
        email: profileFromRole.email,
        avatarUrl: profileFromRole.avatarUrl,
        avatarInitials: profileFromRole.avatarInitials,
        primaryOrganization:
          profileFromRole.organizationName || baseAccount.primaryOrganization,
        packageSummary:
          profileFromRole.packageName || baseAccount.packageSummary,
        roles: activeRoles,
      }
    : {
        ...baseAccount,
        roles: activeRoles,
      };

  const handleSectionChange = (nextSection: string) => {
    setOverrideState({ urlKey, section: nextSection });
    if (nextSection.startsWith("advisor-")) {
      router.replace(`/dashboard?role=advisor&section=${nextSection}`, {
        scroll: false,
      });
    } else if (nextSection.startsWith("institution-")) {
      router.replace(`/dashboard?role=institution&section=${nextSection}`, {
        scroll: false,
      });
    } else if (nextSection.startsWith("sysop-")) {
      router.replace(`/dashboard?role=sysop&section=${nextSection}`, {
        scroll: false,
      });
    } else if (nextSection.startsWith("student-")) {
      router.replace(`/dashboard?role=student&section=${nextSection}`, {
        scroll: false,
      });
    } else {
      const roleQuery =
        activeRoleView !== "hub" ? `role=${activeRoleView}&` : "";
      router.replace(`/dashboard?${roleQuery}section=${nextSection}`, {
        scroll: false,
      });
    }
  };

  const handleSelectRoleView = (target: UserRole | "hub") => {
    if (target === "hub") {
      setOverrideState({ urlKey, section: "account-home" });
      router.replace("/dashboard?section=account-home", { scroll: false });
      return;
    }
    const sectionMap: Record<UserRole, string> = {
      sysop: "sysop-overview",
      institution: "institution-overview",
      advisor: "advisor-overview",
      student: "student-overview",
    };
    const nextSec = sectionMap[target];
    setOverrideState({ urlKey, section: nextSec });
    router.replace(`/dashboard?role=${target}&section=${nextSec}`, {
      scroll: false,
    });
  };

  const renderSectionView = () => {
    switch (activeSection) {
      case "recents":
        return <RecentsAuditView onNavigateSection={handleSectionChange} />;
      case "domains":
        return (
          <DomainsWorkspacesView onNavigateSection={handleSectionChange} />
        );
      case "observability":
        return (
          <ObservabilityAnalyticsView onNavigateSection={handleSectionChange} />
        );
      case "account-settings":
        return (
          <AccountSettingsSupportView
            account={currentAccount}
            initialTab="settings"
            onNavigateSection={handleSectionChange}
          />
        );
      case "support":
        return (
          <AccountSettingsSupportView
            account={currentAccount}
            initialTab="support"
            onNavigateSection={handleSectionChange}
          />
        );
      case "packages":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                EduMy Paket, Lisans ve Özelleştirme Merkezi
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Aktif rolleriniz:{" "}
                {activeRoles
                  .map((r) => ROLE_BADGE_META[r].shortLabel)
                  .join(" + ")}{" "}
                • Bireysel Koç Lisansı (Standart, Silver, Gold - 240 Gün) ve
                Kurumsal Bayi Lisansınızı özelleştirin
              </p>
            </div>
            <WidgetCard
              title="Paket Türü ve Paket Özelliği Seçerek İhtiyacınıza Göre EduMy Oluşturun"
              subtitle="Bireysel / Kurumsal • Yazılım Lisansı / Yazılım Lisansı & Deneme Paketi"
            >
              <PackagingMatrixWidget
                compact
                activePackageId={selectedPackageId}
                onSelectPackage={(pkgId) => setSelectedPackageId(pkgId)}
              />
            </WidgetCard>
          </div>
        );

      // ADVISOR / COACH MODULES
      case "advisor-planning":
      case "advisor-tasks":
        return <WeeklyPlannerAiWidget />;
      case "advisor-exams":
        return <ExamCenterAnalysisWidget />;
      case "advisor-tracking":
        return <QuestionResourceTrackerWidget />;
      case "advisor-meetings":
        return <SmartCalendarZoomWidget />;
      case "advisor-reports-sms":
        return <ReportsSmsCenterWidget />;
      case "advisor-students":
        return (
          <AdvisorStudentsPortfolioView
            onNavigateSection={handleSectionChange}
          />
        );
      case "advisor-overview":
        return <AdvisorDashboardView onNavigateSection={handleSectionChange} />;

      // INSTITUTION / DEALER MODULES
      case "institution-accounting":
        return <PreAccountingFinanceWidget />;
      case "institution-store":
        return <EduStoreDealersWidget defaultTab="store" />;
      case "institution-advisors":
        return (
          <InstitutionAdvisorsRosterView
            onNavigateSection={handleSectionChange}
          />
        );
      case "institution-students":
        return (
          <InstitutionStudentsAssignmentView
            onNavigateSection={handleSectionChange}
          />
        );
      case "institution-departments":
        return (
          <InstitutionDepartmentsReportView
            onNavigateSection={handleSectionChange}
          />
        );
      case "institution-overview":
        return (
          <InstitutionDashboardView onNavigateSection={handleSectionChange} />
        );

      // SYSOP / DEALERS MODULES
      case "sysop-dealers":
        return <EduStoreDealersWidget defaultTab="dealers" />;
      case "sysop-health":
        return <SysopInfrastructureHealthView />;
      case "sysop-institutions":
        return (
          <SysopInstitutionsLicenseView
            onNavigateSection={handleSectionChange}
          />
        );
      case "sysop-overview":
        return <SysopDashboardView onNavigateSection={handleSectionChange} />;

      // STUDENT PORTAL MODULES
      case "student-courses":
        return <WeeklyPlannerAiWidget isStudentView />;
      case "student-exams":
        return <ExamCenterAnalysisWidget isStudentView />;
      case "student-tracking":
        return <QuestionResourceTrackerWidget isStudentView />;
      case "student-meetings":
        return <SmartCalendarZoomWidget />;
      case "student-reports":
        return <ReportsSmsCenterWidget />;
      case "student-overview":
        return <StudentDashboardView onNavigateSection={handleSectionChange} />;

      default:
        return <AdvisorDashboardView onNavigateSection={handleSectionChange} />;
    }
  };

  return (
    <DashboardShell
      account={currentAccount}
      activeRoles={activeRoles}
      activeRoleView={activeRoleView}
      onSelectRoleView={handleSelectRoleView}
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
    >
      {activeSection === "account-home" ? (
        <AccountHomeView
          account={currentAccount}
          activeRoles={activeRoles}
          onSelectRoleView={handleSelectRoleView}
          onNavigateSection={handleSectionChange}
        />
      ) : (
        <div className="max-w-[1360px] mx-auto space-y-6">
          {renderSectionView()}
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
