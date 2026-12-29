import type { Metadata } from "next";
import AuthCard from "@/components/authCard";
import RegisterForm from "@/app/admin/register/components/registerForm";
import { routes } from "@/constants";

export const metadata: Metadata = { title: "Реєстрація | CS-HUB" };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Реєстрація"
      footerLink={{
        label: "Вже маєте обліковий запис? Увійти",
        href: routes.adminLogin,
      }}
    >
      <RegisterForm />
    </AuthCard>
  );
}
