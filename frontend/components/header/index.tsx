"use client";

import { useState, memo } from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { routes } from "@/constants";
import clsx from "clsx";
import Logo from "@/assets/img/logo.png";
import styles from "./style.module.css";

type MenuItemType = {
  name: string;
  link: string;
};

const menuItems: MenuItemType[] = [
  { name: "Головна", link: routes.home },
  { name: "Команда", link: routes.team },
  { name: "Адмін панель", link: routes.adminLogin },
  { name: "Документація", link: routes.api },
  { name: "Контакти", link: routes.contacts },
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
            <Image src={Logo} alt="Logo" unoptimized />
          </div>
          <div className={styles["header-logo-text"]}>CS-HUB</div>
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
                      {item.name}
                    </span>
                  </Link>
                  <div className={styles["menu-li-line"]}></div>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default memo(Header);
