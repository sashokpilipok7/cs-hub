import { isAxiosError } from "axios";

export type MemberRole = "member" | "mentor" | "manager";
export type MemberStatus = "active" | "graduate" | "inactive";

export interface NamedRefOut {
  id: number;
  name: string;
}

export interface MemberRoleOut {
  id: number;
  name: MemberRole;
}

export interface MemberStatusOut {
  id: number;
  name: MemberStatus;
}

export interface ClubOut {
  id: number;
  name: string;
  description: string | null;
  faculty_id: number;
  lead_member_id: number | null;
}

export interface MemberCreate {
  first_name: string;
  last_name: string;
  middle_name: string | null;
  email: string;
  birth_date: string | null;
  join_date: string | null;
  cover_image_url: string | null;
  role_id: number;
  status_id: number;
  club_id: number | null;
}

export interface MemberPublicOut {
  id: number;
  first_name: string;
  last_name: string;
  join_date: string;
  cover_image_url: string | null;
  roles: MemberRoleOut | null;
  statuses: MemberStatusOut | null;
  projects: NamedRefOut[];
  skills: NamedRefOut[];
  languages: NamedRefOut[];
}

export type MembersResponse = MemberPublicOut[];

export interface MemberMetrics {
  total: number;
  active: number;
  mentors: number;
  projects: number;
  skills: number;
}

const countUnique = (lists: NamedRefOut[][]): number =>
  new Set(lists.flat().map((item) => item.id)).size;

export function getMemberMetrics(members: MemberPublicOut[]): MemberMetrics {
  return {
    total: members.length,
    active: members.filter((m) => m.statuses?.name === "active").length,
    mentors: members.filter(
      (m) => m.roles?.name === "mentor" || m.roles?.name === "manager",
    ).length,
    projects: countUnique(members.map((m) => m.projects ?? [])),
    skills: countUnique(members.map((m) => m.skills ?? [])),
  };
}

export interface MemberFilters {
  search: string;
  role: MemberRole | null;
  status: MemberStatus | null;
}

export function filterMembers(
  members: MemberPublicOut[],
  { search, role, status }: MemberFilters,
): MemberPublicOut[] {
  const query = search.trim().toLowerCase();
  return members.filter(
    (m) =>
      (!role || m.roles?.name === role) &&
      (!status || m.statuses?.name === status) &&
      `${m.last_name} ${m.first_name} ${m.last_name}`
        .toLowerCase()
        .includes(query),
  );
}

export const validatePastDate = (value: string): string | null =>
  value && new Date(value) > new Date() ? "Дата не може бути в майбутньому" : null;

export function validateImageUrl(value: string): string | null {
  const url = value.trim();
  return !url || (/^https?:\/\//i.test(url) && URL.canParse(url))
    ? null
    : "Некоректне посилання";
}

const MEMBER_ERROR_MESSAGES: Record<number, string> = {
  400: "Обрана роль, статус або гурток більше не існує. Оновіть сторінку",
  409: "Учасник із таким email вже існує",
  422: "Перевірте правильність заповнення полів",
};

export function getMemberErrorMessage(error: unknown): string {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return (
    (status && MEMBER_ERROR_MESSAGES[status]) ||
    "Не вдалося створити учасника. Спробуйте пізніше"
  );
}
