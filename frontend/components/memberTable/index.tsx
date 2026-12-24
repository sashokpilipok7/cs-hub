"use client";

import { Text } from "@mantine/core";
import StatusChip from "@/components/statusChip";
import Table, { type Column } from "@/components/table";
import { MEMBER_ROLE_LABELS } from "@/constants";
import type { MemberPublicOut, NamedRefOut } from "@/lib/members";
import styles from "./style.module.css";

const EMPTY_VALUE = "—";

function renderNames(items: NamedRefOut[]) {
  const names = items.map(({ name }) => name).join(", ");
  return (
    <Text className={styles.names} lineClamp={2} title={names}>
      {names || EMPTY_VALUE}
    </Text>
  );
}

const COLUMNS: Column<MemberPublicOut>[] = [
  { id: "position", label: "№", format: (_member) => _member.id ?? 0 },
  {
    id: "name",
    label: "Прізвище та ім'я",
    minWidth: 170,
    format: (member) => `${member.last_name} ${member.first_name}`,
  },
  {
    id: "role",
    label: "Роль",
    format: ({ roles }) =>
      roles ? MEMBER_ROLE_LABELS[roles.name] : EMPTY_VALUE,
  },
  {
    id: "status",
    label: "Статус",
    minWidth: 130,
    format: ({ statuses }) =>
      statuses ? <StatusChip status={statuses.name} /> : EMPTY_VALUE,
  },
  {
    id: "joinDate",
    label: "У команді з",
    minWidth: 120,
    format: ({ join_date }) =>
      join_date ? new Date(join_date).toLocaleDateString("uk-UA") : EMPTY_VALUE,
  },
  {
    id: "projects",
    label: "Проєкти",
    minWidth: 180,
    format: ({ projects }) => renderNames(projects),
  },
  {
    id: "skills",
    label: "Навички",
    minWidth: 180,
    format: ({ skills }) => renderNames(skills),
  },
  {
    id: "languages",
    label: "Мови",
    minWidth: 120,
    format: ({ languages }) => renderNames(languages),
  },
];

interface MemberTableProps {
  data: MemberPublicOut[];
  isLoading: boolean;
  perPage: number;
  onTablePageLengthChange: (per_page: number) => void;
}

export default function MemberTable(props: MemberTableProps) {
  return <Table label="Учасники" columns={COLUMNS} {...props} />;
}
