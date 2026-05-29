import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Emails",
};

const emails = [
  {
    slug: "magic-link",
    label: "Magic Link",
    description: "Transactional sign-in email. Replace {{MAGIC_LINK_URL}} with the one-time URL.",
    src: "/emails/magic-link.html",
  },
  {
    slug: "choice-sheet",
    label: "Choice Sheet",
    description: "Sent after a sitting completes. Contains all 25 answers and their observations.",
    src: "/emails/choice-sheet.html",
  },
];

export default function EmailsPage() {
  return (
    <>
      <AppShell activeNav="emails" />
      <main className={styles.main}>
        <div className={styles.head}>
          <h1 className={styles.heading}>Email Templates</h1>
          <p className={styles.sub}>
            Production-ready HTML — table-based layout, inline styles, tested
            across Gmail, Outlook, and Apple Mail.
          </p>
        </div>

        <div className={styles.grid}>
          {emails.map((email) => (
            <div key={email.slug} className={styles.card}>
              <div className={styles.cardHead}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardLabel}>{email.label}</span>
                  <p className={styles.cardDesc}>{email.description}</p>
                </div>
                <a
                  href={email.src}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.cardLink}
                >
                  Open full&nbsp;↗
                </a>
              </div>
              <div className={styles.frameWrap}>
                <iframe
                  src={email.src}
                  title={`${email.label} email preview`}
                  className={styles.frame}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
