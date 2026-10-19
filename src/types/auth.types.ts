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
