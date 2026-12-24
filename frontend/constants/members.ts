import type { MemberRole, MemberStatus } from "@/lib/members";

export const HERO_PREVIEW_LIMIT = 5;

export const MEMBER_ROLE_LABELS: Record<MemberRole, string> = {
  manager: "Керівник",
  mentor: "Ментор",
  member: "Учасник",
};

export const MEMBER_STATUS_LABELS: Record<MemberStatus, string> = {
  active: "Активний",
  graduate: "Випускник",
  inactive: "Неактивний",
};
