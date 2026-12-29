"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Alert, Button } from "@mantine/core";
import AdminPage from "@/components/adminPage";
import MemberListFilter from "@/app/admin/members/components/memberListFilter";
import MemberTable from "@/app/admin/members/components/memberTable";
import { api_hub } from "@/lib/api";
import {
  filterMembers,
  type MemberFilters,
  type MemberPublicOut,
  type MembersResponse,
} from "@/lib/members";
import { routes } from "@/constants";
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
        setMembers(data);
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
    <AdminPage
      title="Список учасників"
      isLoading={isLoading}
      action={
        <Button component={Link} href={routes.adminMemberCreate}>
          Додати учасника
        </Button>
      }
    >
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
    </AdminPage>
  );
}
