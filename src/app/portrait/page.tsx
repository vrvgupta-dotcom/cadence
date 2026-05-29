import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Portrait",
};

export default function PortraitPage() {
  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <AppShell activeNav="portrait" userEmail="you@example.com" />
      <main className={styles.page}>
        <div className={styles.pageHead}>
          <div className={styles.crumb}>
            <span className={styles.forest}>Portrait</span>
            <span className={styles.dot}>·</span>
            <span>no sittings yet</span>
          </div>
          <div className={styles.date}>{date}</div>
        </div>

        <section
          className={styles.emptyState}
          aria-labelledby="cad-empty-heading"
        >
          <p className={styles.kicker}>
            Your&nbsp;Portrait{" "}
            <span className={styles.kickerDot}>·</span>{" "}
            Awaiting&nbsp;first&nbsp;sitting
          </p>

          <div className={styles.tickGrid} aria-hidden="true">
            {Array.from({ length: 25 }, (_, i) => (
              <i key={i} className={i === 12 ? styles.tickNow : styles.tick} />
            ))}
          </div>

          <h1 id="cad-empty-heading" className={styles.heading}>
            Your portrait starts here.
          </h1>

          <p className={styles.body}>
            Complete Cadence to see your choice sheet. Return in a few months
            or a year to retake —{" "}
            <em>
              the comparison between two sheets is where the most important
              self-knowledge lives.
            </em>
          </p>

          <Link href="/sit" className={styles.cta}>
            Begin&nbsp;Cadence{" "}
            <span className={styles.ctaArrow}>→</span>
          </Link>

          <p className={styles.meta}>
            25&nbsp;choices{" "}
            <span className={styles.metaDot}>·</span>{" "}
            ~8&nbsp;minutes{" "}
            <span className={styles.metaDot}>·</span>{" "}
            No&nbsp;score
          </p>
        </section>
      </main>
    </>
  );
}
