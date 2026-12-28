"use client";

import type { ReactNode } from "react";
import { Group, LoadingOverlay, Title } from "@mantine/core";
import styles from "./style.module.css";

interface AdminPageProps {
  title: string;
  isLoading?: boolean;
  action?: ReactNode;
  children: ReactNode;
}

export default function AdminPage({
  title,
  isLoading = false,
  action,
  children,
}: AdminPageProps) {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <LoadingOverlay visible={isLoading} />
        <Group justify="space-between">
          <Title order={1} className={styles.title}>
            {title}
          </Title>
          {action}
        </Group>
        {children}
      </div>
    </main>
  );
}
