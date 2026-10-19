"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { StudentDashboardView } from "@/components/widgets/student-dashboard-widgets";
import { AdvisorDashboardView } from "@/components/widgets/advisor-dashboard-widgets";
import { InstitutionDashboardView } from "@/components/widgets/institution-dashboard-widgets";
import { SysopDashboardView } from "@/components/widgets/sysop-dashboard-widgets";
import { PackagingMatrixWidget } from "@/components/widgets/packaging-matrix-widget";
import { WidgetCard } from "@/components/ui/widget-card";
import type { UserRole } from "@/types/zeytufan";

const VALID_ROLES: UserRole[] = ["student", "advisor", "institution", "sysop"];

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleParam = searchParams.get("role") as UserRole | null;

  const [fallbackRole, setFallbackRole] = useState<UserRole>("advisor");
  const activeRole: UserRole =
    roleParam && VALID_ROLES.includes(roleParam) ? roleParam : fallbackRole;

  const [activeSection, setActiveSection] = useState<string>("overview");
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    activeRole === "institution"
      ? "pkg-institution-enterprise"
      : activeRole === "advisor"
        ? "pkg-advisor-pro"
        : "pkg-student-free"
  );

  const handleRoleChange = (newRole: UserRole) => {
    setFallbackRole(newRole);
    router.replace(`/dashboard?role=${newRole}`, { scroll: false });
  };

  return (
    <DashboardShell
      activeRole={activeRole}
      onRoleChange={handleRoleChange}
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    >
      {activeSection === "packages" ? (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
              Danışman ve Kurum Paket Yönetimi
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Bireysel öğretmen/danışman paketleri ve çoklu öğretmen-öğrenci destekli kurumsal
              abonelikler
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
      ) : (
        <>
          {activeRole === "student" && <StudentDashboardView />}
          {activeRole === "advisor" && <AdvisorDashboardView />}
          {activeRole === "institution" && <InstitutionDashboardView />}
          {activeRole === "sysop" && <SysopDashboardView />}
        </>
      )}
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f3f6f4]" />}>
      <DashboardContent />
    </Suspense>
  );
}
