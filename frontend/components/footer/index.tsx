import Image from "next/image";
import Link from "next/link";

import Logo from "@/assets/img/logo.png";
import MapIcon from "@/assets/contact-icons/map-icon.png";
import MailIcon from "@/assets/contact-icons/mail-icon.png";
import PhoneIcon from "@/assets/contact-icons/phone-icon.png";

import Instagram from "@/assets/social-media-icons/instagram-icon.png";
import TikTok from "@/assets/social-media-icons/tiktok-icon.png";
import Facebook from "@/assets/social-media-icons/facebook-icon.png";
import LinkedIn from "@/assets/social-media-icons/linkedin-icon.png";
import clsx from "clsx";
import styles from "./style.module.css";

export default async function Footer() {
  return (
    <div id="footer">
      <footer className={styles.footer}>
        <div className={styles["footer-main"]}>
          <div className={styles["footer-content"]}>
            <div className={styles["footer-content-column"]}>
              <div className={styles["footer-logo"]}>
                <div className={styles["logo-image"]}>
                  <Image src={Logo} alt="Logo" />
                </div>
                <div className={styles["logo-text"]}>
                  <div className={styles["logo-text-title"]}>“Цифрова кафедра”</div>
                  <div className={styles["logo-text-subtitle"]}>
                    кафедри комп’ютерних наук КПНУ ім. Івана Огієнка
                  </div>
                </div>
              </div>
              <div className={styles["social-media"]}>
                <a
                  href="https://www.instagram.com/cs_kpnu"
                  target="_blank"
                  className={styles.instagram}
                >
                  <Image src={Instagram} alt="Instagram" />
                </a>
                <a
                  href="https://www.tiktok.com/@cs_kpnu"
                  target="_blank"
                  className={styles.tiktok}
                >
                  <Image src={TikTok} alt="TikTok" />
                </a>
                <a
                  href="https://www.facebook.com/cs.kpnu"
                  target="_blank"
                  className={styles.facebook}
                >
                  <Image src={Facebook} alt="Facebook" />
                </a>
                <a
                  href="https://ua.linkedin.com/company/cs-kpnu"
                  target="_blank"
                  className={styles.linkedin}
                >
                  <Image src={LinkedIn} alt="LinkedIn" />
                </a>
              </div>
            </div>
            <div className={styles["footer-content-column"]}>
              <div className={styles["footer-useful-links"]}>
                <div className={styles["footer-useful-links-title"]}>
                  Корисні посилання
                </div>
                <Link href="/">Головна</Link>
                <Link href="/team">Команда</Link>
                <Link href="/projects">Проєкти</Link>
                <Link href="/activity">Діяльність</Link>
                <Link href="/contacts">Контакти</Link>
              </div>
            </div>
            <div className={styles["footer-content-column"]}>
              <div className={styles["footer-contacts-title"]}>Контакти</div>
              <a
                className={styles["contact-item"]}
                href="https://maps.app.goo.gl/D1QAXSy6cu2XuP7g9"
                target="_blank"
              >
                <div className={clsx(styles["contact-item-icon"], styles.map)}>
                  <Image src={MapIcon} alt="Location" />
                </div>
                <div className={styles["contact-item-text"]}>
                  32301, Україна, Хмельницька область, м. Кам’янець-Подільський,
                  вул. Симона Петлюри, 1, пов. 4, каб. 44
                </div>
              </a>
              <a
                className={styles["contact-item"]}
                href="mailto:digitaldepartment@kpnu.edu.ua"
              >
                <div className={clsx(styles["contact-item-icon"], styles.mail)}>
                  <Image src={MailIcon} alt="Email" />
                </div>
                <div className={styles["contact-item-text"]}>cs.dev@kpnu.edu.ua</div>
              </a>
              <a className={styles["contact-item"]} href="tel: +38 (068) 746 33 28">
                <div className={clsx(styles["contact-item-icon"], styles.phone)}>
                  <Image src={PhoneIcon} alt="Phone" />
                </div>
                <div className={styles["contact-item-text"]}>+38 (097) 805 14 01</div>
              </a>
            </div>
          </div>
        </div>
        <div className={styles.copyright}>
          <div className={styles["copyright-text"]}>
            © 2026 Кафедра комп&apos;ютерних наук. Усі права захищені.
          </div>
        </div>
      </footer>
    </div>
  );
}
