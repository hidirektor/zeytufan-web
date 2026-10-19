import rolesData from "@demo-data/roles.json";
import type { RoleProfile, UserRole } from "@/types";

export const ROLE_PROFILES = rolesData as Record<UserRole, RoleProfile>;
