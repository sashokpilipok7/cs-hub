import type { Metadata } from "next";
import MemberListPage from "@/app/admin/members/components/memberListPage";

export const metadata: Metadata = { title: "Учасники | CS-HUB" };

export default function MembersPage() {
  return <MemberListPage />;
}
