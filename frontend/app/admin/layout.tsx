import AdminProvider from "@/components/adminProvider";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminProvider>{children}</AdminProvider>;
}
