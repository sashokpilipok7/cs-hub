"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { api_hub } from "@/lib/api";

import BubbleImage from "@/assets/img/main-section-bubble.png";
import MainImage from "@/assets/img/mission-section-image.png";
import DigDepImage from "@/assets/img/digital-department.png";
import ProjectImage from "@/assets/img/case1.png";
import styles from "./page.module.css";
import { mockProjects } from "@/data/mockProjects";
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
        console.warn("API not responding, using mock team data for safety loading:", error);
      }
    }

    void fetchMembers();

    return () => {
      isCancelled = true;
    };
  }, []);

  const renderedTitle = "Навчайся. Створюй. Надихай!";
  const titleWords = renderedTitle.split(" ");
  const title1 = titleWords[0] ?? "Навчайся.";
  const title2 = titleWords.slice(1).join(" ") || "Створюй. Надихай!";

  const description = mockedDescription;
  const mission_desc = "Наша місія полягає у забезпеченні рівного доступу до якісної освіти та створенні технологічного впливу, що реалізується через потужні інструменти для самореалізації.";
  const members = "20";
  const projectsCount = "12";
  const years = "3";
  const partners = "20";

  const postsData = useMemo(() => mockProjects.slice(-3), []);

  return (
    <>
      <main className={styles.home}>
        <div>
          {membersDb.map((item: any) => (
            <span style={{ marginRight: "2.5rem" }} key={item?.id ?? item?.full_name}>
              {item?.full_name || item?.name}
            </span>
          ))}
        </div>
        <section className={styles.hero}>
          <div className={clsx(styles.container, styles["hero-container"])}>
            <div className={styles["hero-content"]}>
              {title1 ? (
                <h1>
                  {title1} <br />
                  <span style={{ whiteSpace: "nowrap" }}>{title2}</span>
                </h1>
              ) : (
                <h1>
                  Навчайся.{" "}
                  <span style={{ whiteSpace: "nowrap" }}>
                    Створюй. Надихай!
                  </span>
                </h1>
              )}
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
            <p className={styles["mission-intro"]}>
              {mission_desc}
            </p>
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

        <section className={styles.cases} id="cases">
          <div className={styles.container}>
            <h2>УСПІШНІ КЕЙСИ</h2>
            <div className={styles["featured-case"]}>
              <div className={styles["case-logo"]}>
                <Image src={DigDepImage} alt="digital-department logo" />
                <h3>
                  Цифрова кафедра: <span> інноваційний освітній простір</span>
                </h3>
              </div>
              <div className={styles["case-info"]}>
                <h3>
                  Головний проєкт студентського гуртка кафедри комп'ютерних наук
                  К-ПНУ імені Івана Огієнка.
                </h3>
                <p>
                  Основна мета — розвиток практичних навичок студентів та
                  формування мосту між академічною освітою і реальними вимогами
                  ІТ-ринку. В межах екосистеми створюються та впроваджуються
                  цифрові освітні рішення, університетські системи та
                  перспективні стартапи.
                </p>
                <Link
                  href="/projects/5"
                  className={clsx(styles.btn, styles["btn-primary"])}
                >
                  Детальніше<span className={styles.arrow}>→</span>
                </Link>
              </div>
            </div>

            <div className={styles["cards-grid"]}>
              {postsData.map((project) => (
                <div key={project.id} className={styles.card}>
                  <Image
                    src={project?.coverImage || ProjectImage}
                    width="80"
                    height="80"
                    alt="Icon"
                  />
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <Link
                    href={`/projects/${project.id}`}
                    className={styles["card-link"]}
                  >
                    Детальніше
                  </Link>
                </div>
              ))}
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
