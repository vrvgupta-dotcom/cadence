import Link from "next/link";
import styles from "./AppShell.module.css";

type NavItem = "portrait" | "sittings" | "account";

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
          href="/sittings"
          className={activeNav === "sittings" ? styles.current : ""}
        >
          Sittings
        </Link>
        <Link
          href="/account"
          className={activeNav === "account" ? styles.current : ""}
        >
          Account
        </Link>
      </nav>
      <div className={styles.who}>{userEmail}</div>
    </header>
  );
}
