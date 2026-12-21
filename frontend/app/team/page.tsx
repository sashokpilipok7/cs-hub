"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import clsx from "clsx";
import MemberCard from "@/components/memberCard";
import Pagination from "@/components/paginator";
import { api_hub } from "@/lib/api";
import type {
  MemberPublicOut,
  MemberRole,
  MembersResponse,
} from "@/lib/members";
import styles from "./page.module.css";

// Page-specific view model — only what MemberCard and the filters need.
interface TeamMember {
  id: number;
  firstName: string;
  lastName: string;
  imageUrl: string;
  teamDate: string;
  role: MemberRole | null;
}

const FILTERS: { label: string; role: MemberRole | null }[] = [
  { label: "Всі", role: null },
  { label: "Керівник", role: "manager" },
  { label: "Ментор", role: "mentor" },
  { label: "Учасник", role: "member" },
];

const MEMBERS_PER_PAGE = 12;

function transformForViewTeam(members: MemberPublicOut[]): TeamMember[] {
  return members.map((m) => ({
    id: m.id,
    firstName: m.first_name,
    lastName: m.last_name,
    imageUrl: m.cover_image_url || "FALLBACK_IMAGE",
    teamDate: new Date(m.join_date).toLocaleDateString("uk-UA"),
    role: m.roles?.name ?? null,
  }));
}

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number] | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let isCancelled = false;
    api_hub
      .get<MembersResponse>("/members")
      .then((res) => {
        if (!isCancelled)
          setTeamMembers(transformForViewTeam(res.data.members ?? []));
      })
      .catch((error) => console.error("Error fetching team members:", error));
    return () => {
      isCancelled = true;
    };
  }, []);

  const filteredMembers = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return teamMembers.filter(
      (m) =>
        (!filter?.role || m.role === filter.role) &&
        `${m.lastName} ${m.firstName}`.toLowerCase().includes(search),
    );
  }, [filter, searchTerm, teamMembers]);

  const totalPages = Math.ceil(filteredMembers.length / MEMBERS_PER_PAGE);
  const displayedMembers = filteredMembers.slice(
    (currentPage - 1) * MEMBERS_PER_PAGE,
    currentPage * MEMBERS_PER_PAGE,
  );

  function handlePageChange(pageNumber: number) {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFilterChange(option: (typeof FILTERS)[number]) {
    setFilter(option);
    setCurrentPage(1);
    setIsOpen(false);
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.pageTitle}>Список останніх учасників</h1>

      <div className={clsx(styles.wrapperContainer, styles.filtersWrapper)}>
        <div className={styles.searchInput}>
          <input
            type="search"
            name="search"
            id="searchInput"
            placeholder="Прізвище або ім'я учасника..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        <div className={styles.selectWrapper}>
          <div
            className={clsx(styles.filterSelect, isOpen && styles.active)}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span>{filter?.label ?? "Фільтри"}</span>
            <span className={styles.arrowIcon}></span>
          </div>
          {isOpen && (
            <ul className={styles.optionsList}>
              {FILTERS.map((option) => (
                <li
                  key={option.label}
                  className={styles.optionItem}
                  onClick={() => handleFilterChange(option)}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <section className={clsx(styles.wrapperContainer, styles.membersSection)}>
        {displayedMembers.length > 0 ? (
          displayedMembers.map((member) => (
            <div key={member.id} className={styles.cardWrapper}>
              <MemberCard member={member} />
            </div>
          ))
        ) : (
          <div className={styles.noResultsWrapper}>
            <p className={styles.noResults}>
              Учасників за вашим запитом не знайдено
            </p>
          </div>
        )}
      </section>

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </main>
  );
}
