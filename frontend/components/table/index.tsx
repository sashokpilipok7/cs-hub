"use client";

import type { ReactNode } from "react";
import {
  Group,
  Paper,
  Select,
  Table as MantineTable,
  Text,
} from "@mantine/core";
import clsx from "clsx";
import { PER_PAGE_VALUES } from "@/constants/helpers";
import styles from "./style.module.css";

export interface Column<T> {
  id: string;
  label: string;
  minWidth?: number;
  format: (row: T) => ReactNode;
}

interface TableProps<T> {
  label: string;
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  perPage: number;
  onTablePageLengthChange: (per_page: number) => void;
}

export default function Table<T extends { id: number }>({
  label,
  columns,
  data,
  isLoading = false,
  perPage,
  onTablePageLengthChange,
}: TableProps<T>) {
  return (
    <Paper className={styles.wrapper}>
      <MantineTable.ScrollContainer minWidth={900}>
        <MantineTable aria-label={label} highlightOnHover>
          <MantineTable.Thead>
            <MantineTable.Tr>
              {columns.map(({ id, label: columnLabel, minWidth }) => (
                <MantineTable.Th key={id} miw={minWidth}>
                  {columnLabel}
                </MantineTable.Th>
              ))}
            </MantineTable.Tr>
          </MantineTable.Thead>
          <MantineTable.Tbody>
            {data.length ? (
              data.map((row, index) => (
                <MantineTable.Tr key={row.id}>
                  {columns.map(({ id, format }) => (
                    <MantineTable.Td key={id}>{format(row)}</MantineTable.Td>
                  ))}
                </MantineTable.Tr>
              ))
            ) : (
              <MantineTable.Tr>
                <MantineTable.Td
                  colSpan={columns.length}
                  className={styles.empty}
                >
                  {isLoading ? "Завантаження…" : "Немає записів"}
                </MantineTable.Td>
              </MantineTable.Tr>
            )}
          </MantineTable.Tbody>
        </MantineTable>
      </MantineTable.ScrollContainer>

      <Group className={styles.footer}>
        <Text className={clsx(styles.footerText, styles.perPageLabel)}>
          Кількість останніх учасників:
        </Text>
        <Select
          className={styles.perPage}
          aria-label="Кількість останніх учасників"
          data={PER_PAGE_VALUES.map((value) => String(value))}
          value={String(perPage)}
          allowDeselect={false}
          onChange={(value) => onTablePageLengthChange(Number(value))}
        />
      </Group>
    </Paper>
  );
}
