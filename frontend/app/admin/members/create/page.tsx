import type { Metadata } from "next";
import MemberCreateForm from "@/components/memberCreateForm";

export const metadata: Metadata = { title: "Новий учасник | CS-HUB" };

export default function MemberCreatePage() {
  return <MemberCreateForm />;
}
