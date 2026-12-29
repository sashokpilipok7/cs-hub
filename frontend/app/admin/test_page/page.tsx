import { notFound } from "next/navigation";
import MemberCreateForm from "@/app/admin/members/components/memberCreateForm";
import MemberListPage from "@/app/admin/members/components/memberListPage";
import LoginPage from "../login/page";
import RegisterPage from "../register/page";

// Component preview, available only in development.
export default function TestPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <LoginPage />
      <RegisterPage />
      <MemberListPage />
      <MemberCreateForm />
    </>
  );
}
