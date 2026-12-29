import type { Metadata } from "next";
import AuthCard from "@/components/authCard";
import LoginForm from "@/app/admin/login/components/loginForm";
import { routes } from "@/constants";

export const metadata: Metadata = { title: "Вхід | CS-HUB" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Вхід"
      footerLink={{ label: "Реєстрація", href: routes.adminRegister }}
    >
      <LoginForm />
    </AuthCard>
  );
}
