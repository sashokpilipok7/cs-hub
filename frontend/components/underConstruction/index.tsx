import Link from "next/link";
import { routes } from "@/constants";
import styles from "./style.module.css";

export default function UnderConstruction() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Сторінка ще в розробці</h1>
      <Link href={routes.home} className={styles.link}>
        ← На головну
      </Link>
    </main>
  );
}
