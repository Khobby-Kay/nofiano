export const STAFF_ROLES = [
  "SUPER_ADMIN",
  "STORE_MANAGER",
  "SOURCING_MANAGER",
  "FARM_MANAGER",
  "FINANCE_OFFICER",
  "CUSTOMER_SUPPORT",
  "DELIVERY_MANAGER",
] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export function roleLabel(role: string) {
  return role.replaceAll("_", " ");
}
