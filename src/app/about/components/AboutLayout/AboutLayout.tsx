import type { ReactNode } from "react";
import styles from "./AboutLayout.module.scss";
import { TopNav } from "../TopNav/TopNav";

type Props = {
  children: ReactNode;
};

export function AboutLayout({ children }: Props) {
  return (
    <div className={styles.macbookPro}>
      <TopNav />
      <div className={styles.portfolioLayout}>
        <main className={styles.portfolioMain}>
          {children}
        </main>
      </div>
    </div>
  );
}
