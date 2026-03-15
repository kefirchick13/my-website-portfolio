"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./TopNav.module.scss";

const sectionIds = ["about", "skills", "work-experience", "projects", "contact"] as const;
type SectionId = (typeof sectionIds)[number];

const navItems = [
  { hash: "about", label: "About" },
  { hash: "skills", label: "Skills" },
  { hash: "work-experience", label: "Work experience" },
  { hash: "projects", label: "Projects" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/in/saintcitylover", label: "LinkedIn", icon: "linkedin" },
  { href: "https://github.com/kefirchick13", label: "Github", icon: "github" },
];

const HEADER_OFFSET = 100;

function getInitialSection(): SectionId {
  if (typeof window === "undefined") return "about";
  const hash = window.location.hash.slice(1);
  return (hash && sectionIds.includes(hash as SectionId)) ? (hash as SectionId) : "about";
}

export function TopNav() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);

  const isOnAbout = pathname === "/about" || pathname === "/";
  const baseHref = isOnAbout ? "" : "/about";

  useEffect(() => {
    if (!isOnAbout) return;

    const updateActiveSection = () => {
      let current: SectionId = sectionIds[0];
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= HEADER_OFFSET) {
            current = sectionIds[i];
          }
        }
      }
      setActiveSection(current);
      const url = `${window.location.pathname}#${current}`;
      if (window.location.hash.slice(1) !== current) {
        window.history.replaceState(null, "", url);
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && sectionIds.includes(hash as SectionId)) {
        setActiveSection(hash as SectionId);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [isOnAbout]);

  return (
    <header className={styles.topNav}>
      <Link href={isOnAbout ? "/about" : "/"} className={styles.topNavName}>
        SAVELIY IVANOV
      </Link>
      <nav className={styles.topNavLinks}>
        {navItems.map((item) => {
          const isActive = isOnAbout && activeSection === item.hash as SectionId;
          return (
            <Link
              key={item.hash}
              href={`${baseHref}#${item.hash}`}
              className={isActive ? `${styles.topNavLink} ${styles.topNavLinkActive}` : styles.topNavLink}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className={styles.topNavRight}>
        {socialLinks.map(({ href, label, icon }) => (
          <a
            key={icon}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={styles.topNavSocial}
            aria-label={label}
          >
            <Image
              src={`/assets/icons/${icon}.svg`}
              alt=""
              width={20}
              height={20}
            />
            <span>{label}</span>
          </a>
        ))}
        <Link
          href={`${baseHref}#contact`}
          className={activeSection === "contact" ? `${styles.topNavContact} ${styles.topNavContactActive}` : styles.topNavContact}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          Contact me
        </Link>
      </div>
    </header>
  );
}
