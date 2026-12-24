import type { Metadata } from "next";
import MemberListPage from "@/components/memberListPage";

export const metadata: Metadata = { title: "Учасники | CS-HUB" };

export default function MembersPage() {
  return <MemberListPage />;
}
