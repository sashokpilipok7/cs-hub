"use client";

import { useEffect, useMemo, useState } from "react";
import { Alert, LoadingOverlay, Title } from "@mantine/core";
import MemberListFilter from "@/components/memberListFilter";
import MemberTable from "@/components/memberTable";
import { api_hub } from "@/lib/api";
import {
  filterMembers,
  type MemberFilters,
  type MemberPublicOut,
  type MembersResponse,
} from "@/lib/members";
import styles from "./style.module.css";
import { PER_PAGE_VALUES } from "@/constants/helpers";

const INITIAL_FILTERS: MemberFilters = { search: "", role: null, status: null };

export default function MemberListPage() {
  const [members, setMembers] = useState<MemberPublicOut[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [perPage, setPerPage] = useState(PER_PAGE_VALUES[0]);

  useEffect(() => {
    const controller = new AbortController();
    api_hub
      .get<MembersResponse>("/members", { signal: controller.signal })
      .then(({ data }) => {
        setMembers(data.members);
        setHasError(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const filteredMembers = useMemo(
    () => filterMembers(members, filters).slice(0, perPage),
    [members, filters, perPage],
  );

  function handleFiltersChange(newFilters: MemberFilters) {
    setFilters(newFilters);
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <LoadingOverlay visible={isLoading} />
        <Title order={1} className={styles.title}>
          Список учасників
        </Title>
        {hasError && (
          <Alert role="alert">
            Не вдалося завантажити учасників. Спробуйте оновити сторінку
          </Alert>
        )}
        <MemberListFilter value={filters} onChange={handleFiltersChange} />
        <MemberTable
          data={filteredMembers}
          isLoading={isLoading}
          perPage={perPage}
          onTablePageLengthChange={setPerPage}
        />
      </div>
    </main>
  );
}
