"use client";

import { useState, memo } from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { routes } from "@/constants";
import clsx from "clsx";
import Logo from "@/assets/img/logo.png";
import styles from "./style.module.css";

import HomeIcon from "@/assets/menu-icons/home-icon.png";
import TeamIcon from "@/assets/menu-icons/team-icon.png";
import ProjectsIcon from "@/assets/menu-icons/projects-icon.png";
import ActivityIcon from "@/assets/menu-icons/activity-icon.png";
import ContactsIcon from "@/assets/menu-icons/contacts-icon.png";

type MenuItemType = {
  name: string;
  link: string;
  icon: StaticImageData;
};

const menuItems: MenuItemType[] = [
  { name: "Головна", link: routes.home, icon: HomeIcon },
  { name: "Команда", link: routes.team, icon: TeamIcon },
  { name: "Проєкти", link: routes.projects, icon: ProjectsIcon },
  { name: "Діяльність", link: routes.activity, icon: ActivityIcon },
  { name: "Контакти", link: routes.contacts, icon: ContactsIcon },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleOpenMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function handleCloseMenu() {
    setTimeout(() => {
      setIsMenuOpen(false);
    }, 400);
  }
  return (
    <div className={styles.header} id="header">
      <header className={styles.headerBar}>
        <Link href="/" className={styles["header-logo"]}>
          <div className={styles["header-logo-image"]}>
            <Image src={Logo} alt="Logo" />
          </div>
          <div className={styles["header-logo-text"]}>Цифрова кафедра</div>
        </Link>

        <div
          className={clsx(styles["burger-btn"], isMenuOpen && styles.active)}
          onClick={handleOpenMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div
          className={clsx(styles["menu-wrapper"], isMenuOpen && styles.active)}
        >
          <nav className={clsx(styles.menu, isMenuOpen && styles.active)}>
            <ul>
              {menuItems.map((item) => (
                <li key={item.name} onClick={handleCloseMenu}>
                  <Link href={item.link}>
                    <span className={styles["menu-item-text"]}>
                      <span className={styles["menu-icon"]}>
                        <Image src={item.icon} alt="menu item" />
                      </span>
                      {item.name}
                    </span>
                  </Link>
                  <div className={styles["menu-li-line"]}></div>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <span className={styles["lang-switcher"]}>UA</span>
      </header>
    </div>
  );
}

export default memo(Header);
