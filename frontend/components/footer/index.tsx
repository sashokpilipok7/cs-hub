import styles from "./style.module.css";

export default async function Footer() {
  return (
    <div id="footer">
      <footer className={styles.footer}>
        <div className={styles.copyright}>
          <div className={styles["copyright-text"]}>
            © 2026 Кафедра комп&apos;ютерних наук. Усі права захищені.
          </div>
        </div>
      </footer>
    </div>
  );
}
