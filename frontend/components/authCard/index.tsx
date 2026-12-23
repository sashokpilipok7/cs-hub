import type { ReactNode } from "react";
import Link from "next/link";
import { Paper, Title } from "@mantine/core";
import styles from "./style.module.css";

interface AuthCardProps {
  title: string;
  footerLink: { label: string; href: string };
  children: ReactNode;
}

export default function AuthCard({
  title,
  footerLink,
  children,
}: AuthCardProps) {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Paper className={styles.card}>
          <div className={styles.body}>
            <Title order={1} className={styles.title}>
              {title}
            </Title>
            {children}
          </div>
          <Link href={footerLink.href} className={styles.footer}>
            {footerLink.label}
          </Link>
        </Paper>
      </div>
    </main>
  );
}
