"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { HERO_PREVIEW_LIMIT, routes } from "@/constants";
import { api_hub } from "@/lib/api";
import {
  getMemberMetrics,
  type MemberMetrics,
  type MemberPublicOut,
  type MembersResponse,
} from "@/lib/members";
import GlobusImage from "@/assets/img/globus.png";
import styles from "./page.module.css";

import {
  MetricIcon1,
  MetricIcon2,
  MetricIcon3,
  MetricIcon4,
  MetricIcon5,
} from "@/icons/metric";
import clsx from "clsx";

const METRICS: {
  key: keyof MemberMetrics;
  label: string;
  color: string;
  icon: React.ReactNode;
}[] = [
  {
    key: "total",
    label: "учасників у базі",
    color: "#3a6df0",
    icon: <MetricIcon1 />,
  },
  {
    key: "active",
    label: "активних учасників",
    color: "#3158bb",
    icon: <MetricIcon2 />,
  },
  {
    key: "mentors",
    label: "менторів",
    color: "#22408b",
    icon: <MetricIcon3 />,
  },
  {
    key: "projects",
    label: "проєктів",
    color: "#0d1936",
    icon: <MetricIcon4 />,
  },
  { key: "skills", label: "навичок", color: "#0e1a37", icon: <MetricIcon5 /> },
];

export default function Home() {
  const [members, setMembers] = useState<MemberPublicOut[]>([]);

  useEffect(() => {
    let isCancelled = false;
    api_hub
      .get<MembersResponse>("/members")
      .then((res) => {
        if (!isCancelled) setMembers(res.data.members ?? []);
      })
      .catch((error) => console.warn("Hub API not responding:", error));
    return () => {
      isCancelled = true;
    };
  }, []);

  const metrics = useMemo(() => getMemberMetrics(members), [members]);

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1>
              Digital Department <br />{" "}
              <span className={styles.accent}>CS-Hub</span>
            </h1>
            <p>
              Єдине джерело даних про учасників наукових гуртків кафедри. Їх
              навички, досвід та проєкти. Синхронізація з АСУ, Github Projects
              та журналом успішності.{" "}
            </p>
            <Link
              href={routes.adminLogin}
              className={clsx(styles.pillButton, "mt-3")}
            >
              До адмінки →
            </Link>
          </div>
          <div className={styles.heroGraphic}>
            <Image unoptimized src={GlobusImage} alt="" priority />
          </div>
        </div>
      </section>

      <section className={styles.metrics}>
        <div className={styles.container}>
          <h2>
            Метрики <span className={styles.accent}>збережених учасників </span>{" "}
            в хабі
          </h2>
          <ul className={styles.metricsGrid}>
            {METRICS.map(({ key, label, color, icon }) => (
              <li key={key} className={styles.metric}>
                <span
                  className={styles.metricIcon}
                  style={{ backgroundColor: color }}
                >
                  {icon}
                </span>

                <div>
                  <strong>{metrics[key]}</strong>
                  <p>{label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.explore}>
        <div className={`${styles.container} ${styles.exploreContainer}`}>
          <div>
            <h2 className={styles.exploreTitle}>
              Досліджуй <span className={styles.accent}>Hub</span> API
            </h2>
            <div className={styles.pill}>
              <Link href="/api/docs" className={styles.pillLink}>
                API Docs
              </Link>
              <Link href={routes.adminLogin} className={styles.pillButton}>
                До адмінки →
              </Link>
            </div>
          </div>

          <ul className={styles.preview}>
            {members.slice(0, HERO_PREVIEW_LIMIT).map((member) => (
              <li key={member.id}>
                {member.first_name} <br /> {member.last_name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
