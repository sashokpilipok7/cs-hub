"use client";

import { Select, TextInput } from "@mantine/core";
import { MEMBER_ROLE_LABELS, MEMBER_STATUS_LABELS } from "@/constants";
import type { MemberFilters, MemberRole, MemberStatus } from "@/lib/members";
import styles from "./style.module.css";

interface MemberListFilterProps {
  value: MemberFilters;
  onChange: (filters: MemberFilters) => void;
}

const toOptions = <T extends string>(labels: Record<T, string>) =>
  (Object.keys(labels) as T[]).map((value) => ({
    value,
    label: labels[value],
  }));

const ROLE_OPTIONS = toOptions(MEMBER_ROLE_LABELS);
const STATUS_OPTIONS = toOptions(MEMBER_STATUS_LABELS);

export default function MemberListFilter({
  value,
  onChange,
}: MemberListFilterProps) {
  return (
    <div className={styles.wrapper} role="search">
      <TextInput
        label="Пошук"
        type="search"
        placeholder="Прізвище або ім'я"
        value={value.search}
        onChange={(event) =>
          onChange({ ...value, search: event.currentTarget.value })
        }
      />
      <Select
        label="Роль"
        placeholder="Всі"
        data={ROLE_OPTIONS}
        clearable
        value={value.role}
        onChange={(role) =>
          onChange({ ...value, role: role as MemberRole | null })
        }
      />
      <Select
        label="Статус"
        placeholder="Всі"
        data={STATUS_OPTIONS}
        clearable
        value={value.status}
        onChange={(status) =>
          onChange({ ...value, status: status as MemberStatus | null })
        }
      />
    </div>
  );
}
