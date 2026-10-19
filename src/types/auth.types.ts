export type UserRole = "student" | "advisor" | "institution" | "sysop";

export interface RoleProfile {
  role: UserRole;
  roleLabel: string;
  fullName: string;
  title: string;
  email: string;
  avatarInitials: string;
  avatarColor: string;
  avatarUrl: string;
  organizationName?: string;
  packageName: string;
}

export type MultiRolePresetId =
  | "sysop-institution-advisor"
  | "institution-advisor"
  | "advisor-only"
  | "institution-only"
  | "student-only";

export interface MultiRoleAccount {
  id: MultiRolePresetId;
  label: string;
  shortLabel: string;
  fullName: string;
  email: string;
  avatarUrl: string;
  avatarInitials: string;
  roles: UserRole[];
  primaryOrganization: string;
  packageSummary: string;
  description: string;
}
