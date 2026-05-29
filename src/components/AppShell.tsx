import Link from "next/link";
import styles from "./AppShell.module.css";

type NavItem = "portrait" | "choice-sheet" | "emails";

interface AppShellProps {
  activeNav?: NavItem;
  userEmail?: string;
}

export default function AppShell({
  activeNav,
  userEmail = "you@example.com",
}: AppShellProps) {
  return (
    <header className={styles.shell}>
      <Link href="/portrait" className={styles.mark}>
        Cadence
      </Link>
      <nav className={styles.nav}>
        <Link
          href="/portrait"
          className={activeNav === "portrait" ? styles.current : ""}
        >
          Portrait
        </Link>
        <Link
          href="/choice-sheet"
          className={activeNav === "choice-sheet" ? styles.current : ""}
        >
          Choice&nbsp;Sheet
        </Link>
        <Link
          href="/emails"
          className={activeNav === "emails" ? styles.current : ""}
        >
          Emails
        </Link>
      </nav>
      <div className={styles.who}>{userEmail}</div>
    </header>
  );
}
