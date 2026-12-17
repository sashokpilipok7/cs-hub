"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import type { StaticImageData } from "next/image";
import clsx from "clsx";
import MemberCard from "@/components/memberCard";
import Pagination from "@/components/paginator";
import { api_hub } from "@/lib/api";
import { mockTeam as teamData } from "@/data/mockTeam";
import UserImage from "../../assets/team-photo-mock/member1.jpg";
import styles from "./page.module.css";


// FIXME: RELOCATE ALL interfaces, constants and utils
interface NamedRelation {
  name?: string | null;
}

interface SourceProject {
  name?: string | null;
}

interface SourceTeamMember {
  id?: string | number;
  name?: string | null;
  full_name?: string | null;
  role?: string | NamedRelation | null;
  roles?: string | NamedRelation | null;
  status?: string | NamedRelation | null;
  statuses?: string | NamedRelation | null;
  degree?: string | null;
  photo?: string | null;
  cover_image_url?: string | null;
  joinDate?: string | null;
  join_date?: string | null;
  projects?: Array<string | SourceProject> | null;
}

interface MembersResponse {
  members?: SourceTeamMember[];
}

interface TeamMember {
  id: string | number;
  lastName: string;
  firstName: string;
  patronymic: string;
  roles: Array<NamedRelation>;
  statuses: Array<NamedRelation>;
  degree: string;
  imageUrl: string | StaticImageData;
  projects: string[];
  teamDate: string;
}

const filterOptions = ["Всі", "Керівник", "Ментор", "Учасник"] as const;
type FilterOption = "Фільтри" | (typeof filterOptions)[number];

function getRelationName(value: string | NamedRelation | null | undefined) {
  return typeof value === "string" ? value : (value?.name ?? "");
}

function normalizeRole(value: string) {
  const normalized = value.toLocaleLowerCase();

  if (normalized.includes("керів") || normalized.includes("manager")) {
    return "Керівник";
  }
  if (normalized.includes("ментор") || normalized.includes("mentor")) {
    return "Ментор";
  }
  if (
    normalized.includes("учас") ||
    normalized.includes("студ") ||
    normalized.includes("member")
  ) {
    return "Учасник";
  }

  return value || "Учасник";
}

function normalizeStatus(value: string) {
  const normalized = value.toLocaleLowerCase();

  if (normalized.includes("graduate") || normalized.includes("випуск")) {
    return "Випускник";
  }
  if (normalized.includes("active") || normalized.includes("актив")) {
    return "Активний";
  }

  return value || "Активний";
}

function transformForViewTeam(data: SourceTeamMember[] = []): TeamMember[] {
  return data.map((member) => {
    const name = (member.full_name ?? member.name ?? "").trim();
    const [lastName = "", firstName = "", ...patronymicParts] = name
      .split(/\s+/)
      .filter(Boolean);
    const rawRole = getRelationName(member.roles ?? member.role);
    const rawStatus = getRelationName(member.statuses ?? member.status);

    return {
      id: member.id ?? `${lastName}-${firstName}`,
      lastName,
      firstName,
      patronymic: patronymicParts.join(" "),
      role: normalizeRole(rawRole),
      status: normalizeStatus(rawStatus),
      degree: member.degree ?? "",
      imageUrl: member.cover_image_url || member.photo || null,
      projects: (member.projects ?? [])
        .map((project) =>
          typeof project === "string" ? project : (project.name ?? ""),
        )
        .filter(Boolean),
      teamDate: member.join_date ?? member.joinDate ?? "",
    };
  });
}

async function getMembers(): Promise<SourceTeamMember[]> {
  const { data } = await api_hub.get<MembersResponse>("/members");
  console.log(data, "data 123" )
  if (!Array.isArray(data.members)) {
    throw new Error("The health response did not contain a members array.");
  }

  return data.members;
}

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<FilterOption>("Фільтри");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let isCancelled = false;

    async function fetchMembers() {
      try {
        const featchedMmembers = await getMembers();
        // const members = transformForViewTeam(featchedMmembers);
        if (!isCancelled) {
          setTeamMembers(featchedMmembers);
        }
      } catch (error) {
        console.error("Error fetching members:", error);
        if (!isCancelled) {
          setTeamMembers(transformForViewTeam(teamData));
        }
      }
    }

    void fetchMembers();

    return () => {
      isCancelled = true;
    };
  }, []);

  const filteredMembers = useMemo(
    () =>
      teamMembers.filter((member) => {
        const matchesStatus =
          selected === "Фільтри" ||
          selected === "Всі" ||
          member.role === selected;
        const fullName = `${member.lastName} ${member.firstName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm.toLowerCase());

        return matchesStatus && matchesSearch;
      }),
    [selected, searchTerm, teamMembers],
  );

  const membersPerPage = 12;
  const totalPages = Math.ceil(filteredMembers.length / membersPerPage);
  const indexOfLastMember = currentPage * membersPerPage;
  const indexOfFirstMember = indexOfLastMember - membersPerPage;
  const displayedMembers = filteredMembers.slice(
    indexOfFirstMember,
    indexOfLastMember,
  );

  function handlePageChange(pageNumber: number) {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFilterChange(option: (typeof filterOptions)[number]) {
    setSelected(option);
    setCurrentPage(1);
    setIsOpen(false);
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.pageTitle}>Наша команда</h1>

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
            <span>{selected}</span>
            <span className={styles.arrowIcon}></span>
          </div>
          {isOpen && (
            <ul className={styles.optionsList}>
              {filterOptions.map((option) => (
                <li
                  key={option}
                  className={styles.optionItem}
                  onClick={() => handleFilterChange(option)}
                >
                  {option}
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
            className={styles.wrapperContainer}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </main>
  );
}
