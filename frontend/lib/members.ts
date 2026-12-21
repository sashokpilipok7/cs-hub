export type MemberRole = "member" | "mentor" | "manager";
export type MemberStatus = "active" | "graduate" | "inactive";

export interface NamedRefOut {
  id: number;
  name: string;
}

export interface MemberPublicOut {
  id: number;
  first_name: string;
  last_name: string;
  join_date: string;
  cover_image_url: string | null;
  roles: { id: number; name: MemberRole } | null;
  statuses: { id: number; name: MemberStatus } | null;
  projects: NamedRefOut[];
  skills: NamedRefOut[];
  languages: NamedRefOut[];
}

export interface MembersResponse {
  members: MemberPublicOut[];
}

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
