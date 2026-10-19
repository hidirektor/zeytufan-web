import rolesData from "@demo-data/roles.json";
import type {
  MultiRoleAccount,
  MultiRolePresetId,
  RoleProfile,
  UserRole,
} from "@/types";

export const ROLE_PROFILES = rolesData as Record<UserRole, RoleProfile>;

export const ROLE_BADGE_META: Record<
  UserRole,
  {
    label: string;
    shortLabel: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    dotColor: string;
  }
> = {
  sysop: {
    label: "Sysop (Sistem Yöneticisi)",
    shortLabel: "Sysop",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
    badgeBorder: "border-orange-200",
    dotColor: "bg-orange-500",
  },
  institution: {
    label: "Kurum Sahibi",
    shortLabel: "Kurum Sahibi",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    badgeBorder: "border-emerald-200",
    dotColor: "bg-emerald-600",
  },
  advisor: {
    label: "Danışman (Öğretmen)",
    shortLabel: "Danışman",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
    badgeBorder: "border-sky-200",
    dotColor: "bg-sky-500",
  },
  student: {
    label: "Öğrenci",
    shortLabel: "Öğrenci",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    badgeBorder: "border-violet-200",
    dotColor: "bg-violet-500",
  },
};

export const MULTI_ROLE_ACCOUNTS: Record<MultiRolePresetId, MultiRoleAccount> = {
  "sysop-institution-advisor": {
    id: "sysop-institution-advisor",
    label: "Sysop + Kurum Sahibi + Danışman",
    shortLabel: "Sysop • Kurum • Danışman",
    fullName: "Ahmet Yılmaz",
    email: "info@zeytufan.com",
    avatarUrl: "/demo-data/images/avatars/ahmet-yilmaz.svg",
    avatarInitials: "AY",
    roles: ["sysop", "institution", "advisor"],
    primaryOrganization: "Zeytufan Cloud HQ & Modern Kolej",
    packageSummary: "Root Sysop + Kurumsal Enterprise + Pro Danışman",
    description:
      "Hem platformu yönetir (Sysop), hem kurum sahibidir, hem de kendi öğrencilerine bizzat danışmanlık verir.",
  },
  "institution-advisor": {
    id: "institution-advisor",
    label: "Kurum Sahibi + Danışman",
    shortLabel: "Kurum Sahibi • Danışman",
    fullName: "Mehmet Kaya",
    email: "mehmet@modernkolej.edu.tr",
    avatarUrl: "/demo-data/images/avatars/mehmet-kaya.svg",
    avatarInitials: "MK",
    roles: ["institution", "advisor"],
    primaryOrganization: "Modern Kolej & Akademi",
    packageSummary: "Kurumsal Enterprise + Aktif Danışman Kotası",
    description:
      "Kurumundaki tüm öğretmen ve öğrencileri yönetirken aynı zamanda kendi danışmanlık öğrencileriyle görüşme yürütür.",
  },
  "advisor-only": {
    id: "advisor-only",
    label: "Bireysel & Kurum Danışmanı",
    shortLabel: "Danışman",
    fullName: "Ayşe Demir",
    email: "ayse.demir@zeytufan.com",
    avatarUrl: "/demo-data/images/avatars/ayse-demir.svg",
    avatarInitials: "AD",
    roles: ["advisor"],
    primaryOrganization: "Bağımsız Danışman & Modern Kolej",
    packageSummary: "Profesyonel Danışman Paketi",
    description:
      "Bireysel öğrenci portföyünü ve kurumsal atanmış öğrencilerini tek panelden takip eder.",
  },
  "institution-only": {
    id: "institution-only",
    label: "Sadece Kurum Sahibi",
    shortLabel: "Kurum Sahibi",
    fullName: "Modern Kolej Yönetimi",
    email: "yonetim@modernkolej.edu.tr",
    avatarUrl: "/demo-data/images/avatars/mehmet-kaya.svg",
    avatarInitials: "MK",
    roles: ["institution"],
    primaryOrganization: "Modern Kolej & Akademi",
    packageSummary: "Kurumsal Enterprise Paketi",
    description:
      "Yalnızca idari kurum yönetimi, öğretmen kadrosu ve öğrenci atama süreçlerini yönetir.",
  },
  "student-only": {
    id: "student-only",
    label: "Öğrenci Hesabı",
    shortLabel: "Öğrenci",
    fullName: "Zeynep Arslan",
    email: "zeynep.arslan@ogrenci.edu.tr",
    avatarUrl: "/demo-data/images/avatars/zeynep-arslan.svg",
    avatarInitials: "ZA",
    roles: ["student"],
    primaryOrganization: "Bahçeşehir Üniversitesi",
    packageSummary: "Öğrenci Portalı (Ücretsiz)",
    description:
      "Danışmanıyla görüşmelerini, görevlerini ve dönem ders performansını takip eder.",
  },
};
