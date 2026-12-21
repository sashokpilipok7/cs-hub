"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { api_hub } from "@/lib/api";

import BubbleImage from "@/assets/img/main-section-bubble.png";
import MainImage from "@/assets/img/mission-section-image.png";
import styles from "./page.module.css";
import { mockTeam } from "@/data/mockTeam";
import { useEffect, useState, useMemo } from "react";

const mockedDescription =
  "Ми реалізуємо вагомі IT-рішення, посилюючи громадянську позицію молоді, та формуємо партнерство з провідними технічними спеціалістами й організаціями галузі.";

export default function Home() {
  const [membersDb, setMembersDb] = useState<any[]>(mockTeam);

  useEffect(() => {
    let isCancelled = false;

    async function fetchMembers() {
      try {
        const res: any = await api_hub.get("/members", { timeout: 3000 });
        const data = res?.data ?? res;
        const members = data?.members ?? res?.members;
        if (!isCancelled && Array.isArray(members) && members.length > 0) {
          setMembersDb(members);
        }
      } catch (error) {
        console.warn(
          "API not responding, using mock team data for safety loading:",
          error,
        );
      }
    }

    void fetchMembers();

    return () => {
      isCancelled = true;
    };
  }, []);

  const description = mockedDescription;
  const mission_desc =
    "Наша місія полягає у забезпеченні рівного доступу до якісної освіти та створенні технологічного впливу, що реалізується через потужні інструменти для самореалізації.";
  const members = "20";
  const projectsCount = "12";
  const years = "3";
  const partners = "20";

  return (
    <>
      <main className={styles.home}>
        <div>
          {membersDb.map((item: any) => (
            <span
              style={{ marginRight: "2.5rem" }}
              key={item?.id ?? item?.full_name}
            >
              {item?.full_name || item?.name}
            </span>
          ))}
        </div>
        <section className={styles.hero}>
          <div className={clsx(styles.container, styles["hero-container"])}>
            <div className={styles["hero-content"]}>
              <h1>
                Навчайся.{" "}
                <span style={{ whiteSpace: "nowrap" }}>Створюй. Надихай!</span>
              </h1>
              <p dangerouslySetInnerHTML={{ __html: description }}></p>
            </div>
            <div className={styles["hero-graphic"]}>
              <Image src={BubbleImage} alt="Hero Graphic" />
            </div>
          </div>
        </section>

        <section className={styles.mission} id="mission">
          <div className={styles.container}>
            <h2>МІСІЯ</h2>
            <p className={styles["mission-intro"]}>{mission_desc}</p>
            <div className={styles["mission-grid"]}>
              <div className={styles["mission-image"]}>
                <Image src={MainImage} alt="Mission Image" />
              </div>
              <div className={styles["mission-points"]}>
                <ul>
                  <li>
                    <div className={styles["point-icon"]}></div>
                    <div className={styles["point-text"]}>
                      <h3>Розвиток освітніх технологій</h3>
                      <p>
                        Ми створюємо інноваційні платформи, які змінюють підхід
                        до навчання, роблячи його доступнішим та ефективнішим.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className={styles["point-icon"]}></div>
                    <div className={styles["point-text"]}>
                      <h3>Підтримка талантів</h3>
                      <p>
                        Надаємо ресурси та менторство для молодих лідерів, щоб
                        вони могли реалізувати свої ідеї та проекти.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className={styles["point-icon"]}></div>
                    <div className={styles["point-text"]}>
                      <h3>Соціальний вплив</h3>
                      <p>
                        Сприяємо позитивним змінам у суспільстві через освіту та
                        технології, формуючи майбутнє покоління.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.results} id="results">
          <div className={styles.container}>
            <h2>РЕЗУЛЬТАТИ</h2>
            <div className={styles["stats-grid"]}>
              <div className={styles["stat-item"]}>
                <div className={styles["stat-number"]} data-target="20">
                  {members} +
                </div>
                <div className={styles["stat-label"]}>активних учасників</div>
              </div>
              <div className={styles["stat-item"]}>
                <div className={styles["stat-number"]} data-target="12">
                  {projectsCount} +
                </div>
                <div className={styles["stat-label"]}>
                  реалізованих проектів
                </div>
              </div>
              <div className={styles["stat-item"]}>
                <div className={styles["stat-number"]} data-target="3">
                  {years}{" "}
                </div>
                <div className={styles["stat-label"]}>роки досвіду</div>
              </div>
              <div className={styles["stat-item"]}>
                <div className={styles["stat-number"]} data-target="20">
                  {partners}{" "}
                </div>
                <div className={styles["stat-label"]}>партнери</div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta} id="cta">
          <div className={clsx(styles.container, styles["cta-container"])}>
            <div className={styles["cta-content"]}>
              <span className={styles["cta-overline"]}>ЗРОБИ СВІЙ ВНЕСОК</span>
              <h1 className={styles["cta-title"]}>
                <span>НАВЧАЙСЯ</span>
                <span>СТВОРЮЙ</span>
                <span>НАДИХАЙ!</span>
              </h1>
              <Link
                href="/contacts"
                className={clsx(styles.btn, styles["btn-primary"])}
              >
                Приєднатися<span className={styles.arrow}>→</span>
              </Link>
            </div>
            <div className={styles["cta-description"]}>
              <p>
                Долучайся до нашої спільноти та стань частиною змін. Разом ми
                можемо більше!
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
