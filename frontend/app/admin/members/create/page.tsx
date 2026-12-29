import type { Metadata } from "next";
import MemberCreateForm from "@/app/admin/members/components/memberCreateForm";

export const metadata: Metadata = { title: "Створити нового учасника, CS-HUB" };

export default function MemberCreatePage() {
  return <MemberCreateForm />;
}
