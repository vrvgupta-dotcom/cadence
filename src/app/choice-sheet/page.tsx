import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Choice Sheet",
};

interface Entry {
  type: string;
  question: string;
  answer: React.ReactNode;
  observation: string;
}

interface Chapter {
  roman: string;
  name: string;
  heading: string;
  entries: Entry[];
}

const chapters: Chapter[] = [
  {
    roman: "I",
    name: "Tempo",
    heading: "How you move through a day.",
    entries: [
      {
        type: "Forced Choice",
        question: "When the morning is yours to spend, you'd rather…",
        answer: "Begin slowly and finish late.",
        observation:
          "You trust the warm-up. Momentum is something you earn, not summon.",
      },
      {
        type: "Scale 1–7",
        question: "How often do you finish what you started this week?",
        answer: (
          <>
            3 —{" "}
            <span className={styles.answerMuted}>
              rarely, but it doesn&rsquo;t bother me.
            </span>
          </>
        ),
        observation:
          "Completion isn't your unit of meaning. You measure in attention spent, not items closed.",
      },
      {
        type: "Open Field",
        question: "The last thing that made you lose track of time.",
        answer: "“Rearranging the bookshelf by colour, then by mood.”",
        observation:
          "Your absorption tilts toward arrangement — ordering systems for their own sake, not for anyone else’s use.",
      },
      {
        type: "Either / Or",
        question: "A long task — you'd prefer to do it…",
        answer: "In one uninterrupted sitting.",
        observation:
          "You distrust the seam. Breaks cost more to you than fatigue does.",
      },
      {
        type: "Ranked Triplet",
        question: "Order these by how you'd rather spend a quiet hour: read, walk, write.",
        answer: "Walk · Read · Write.",
        observation:
          "Thinking, for you, happens at the speed of footsteps — not page or pen.",
      },
    ],
  },
  {
    roman: "II",
    name: "Threshold",
    heading: "Where you draw the line.",
    entries: [
      {
        type: "Forced Choice",
        question: "Asked for a favour you can't do well, you'd rather…",
        answer: "Say no, and explain nothing.",
        observation:
          "You treat refusal as complete — not as the opening line of a negotiation.",
      },
      {
        type: "Scale 1–7",
        question: "How comfortable are you sitting with someone else's disappointment?",
        answer: (
          <>
            5 —{" "}
            <span className={styles.answerMuted}>more than I used to be.</span>
          </>
        ),
        observation:
          "Something recent taught you that other people’s feelings aren’t emergencies. The lesson is holding.",
      },
      {
        type: "Open Field",
        question: "A thing you used to tolerate and no longer will.",
        answer: "“Conversations where I’m the only one curious.”",
        observation:
          "You’ve stopped subsidising attention. Reciprocity is becoming a hard requirement.",
      },
      {
        type: "Either / Or",
        question: "A boundary works best when it's…",
        answer: "Quiet and consistent.",
        observation:
          "You believe in the slow accrual of evidence over the single announced rule.",
      },
      {
        type: "Multiple Choice",
        question: "Which costs you most?",
        answer: "Being misunderstood by someone close.",
        observation:
          "Proximity raises the stakes for you, not lowers them. Intimacy is where the bruises register.",
      },
    ],
  },
  {
    roman: "III",
    name: "Mirror",
    heading: "What you see when you look.",
    entries: [
      {
        type: "Open Field",
        question: "One word a stranger has used about you that stuck.",
        answer: "“Watchful.”",
        observation:
          "You collect the room before you enter it. Most people don’t notice this; the one who did is the one you remembered.",
      },
      {
        type: "Forced Choice",
        question: "You'd rather be seen as…",
        answer: "Interesting, not impressive.",
        observation:
          "Status, to you, is a weaker reward than being asked a second question.",
      },
      {
        type: "Scale 1–7",
        question: "How accurately does your inner monologue match what you say out loud?",
        answer: (
          <>
            4 —{" "}
            <span className={styles.answerMuted}>
              about half of it makes it through.
            </span>
          </>
        ),
        observation:
          "You edit in real time. Whether that’s tact or self-protection depends on the day.",
      },
      {
        type: "Either / Or",
        question: "The version of yourself you trust most is the one…",
        answer: "Alone at the end of the day.",
        observation:
          "Solitude is where your verdicts get made. The morning you is provisional.",
      },
      {
        type: "Open Field",
        question: "A compliment you've never quite believed.",
        answer: "“You’re very patient.”",
        observation:
          "From the inside, what reads as patience is something closer to deferral. You know the difference. They don’t.",
      },
    ],
  },
  {
    roman: "IV",
    name: "Compass",
    heading: "What you're pointed at.",
    entries: [
      {
        type: "Forced Choice",
        question: "If you had to choose now: depth, or breadth?",
        answer: "Depth.",
        observation:
          "You’d rather know one thing too well than ten things adequately. This is a preference, not a virtue.",
      },
      {
        type: "Open Field",
        question: "A thing you want that you don't usually admit to.",
        answer: "“To be the one people quote.”",
        observation:
          "The recognition you actually want is for the way you put things — not for what you do.",
      },
      {
        type: "Scale 1–7",
        question: "How close is your life now to what you imagined at twenty?",
        answer: (
          <>
            2 —{" "}
            <span className={styles.answerMuted}>
              barely recognisable, and that&rsquo;s fine.
            </span>
          </>
        ),
        observation:
          "You’ve stopped grading your present against an earlier draft. Most people never manage this.",
      },
      {
        type: "Either / Or",
        question: "A good life is closer to…",
        answer: "A few rooms, fully lived in.",
        observation:
          "You’d rather wear out a small life than tour a large one.",
      },
      {
        type: "Ranked Triplet",
        question: "Order these by what you'd protect first: time, attention, reputation.",
        answer: "Attention · Time · Reputation.",
        observation:
          "You guard the inside more carefully than the outside. Reputation, you suspect, mostly takes care of itself.",
      },
    ],
  },
  {
    roman: "V",
    name: "Cadence",
    heading: "The shape of your repeating.",
    entries: [
      {
        type: "Open Field",
        question: "Something you've done at least a hundred times this year.",
        answer: "“Re-read the same three pages before sleep.”",
        observation:
          "Ritual, for you, isn’t about progress — it’s a way of arriving back at yourself.",
      },
      {
        type: "Forced Choice",
        question: "A habit you'd defend in court…",
        answer: "Walking home the long way.",
        observation:
          "You build margin into your transitions. The detour is doing important work.",
      },
      {
        type: "Scale 1–7",
        question: "How easily do you change your mind when given good reason?",
        answer: (
          <>
            6 —{" "}
            <span className={styles.answerMuted}>
              quickly, and without a fuss.
            </span>
          </>
        ),
        observation:
          "You’ve untangled your identity from your positions. Rare, and probably worked-for.",
      },
      {
        type: "Either / Or",
        question: "Change, for you, tends to come…",
        answer: "Slowly, and then all at once.",
        observation:
          "You let pressure accumulate underneath the surface, then act decisively when you finally do.",
      },
      {
        type: "Open Field",
        question: "Where, in your week, are you most recognisably yourself?",
        answer: "“Sunday evening, kitchen, no music.”",
        observation:
          "Your home self is a quiet self. Anyone who has only met you elsewhere has met a costume.",
      },
    ],
  },
];

export default function ChoiceSheetPage() {
  const date = "24 May 2026";
  const userEmail = "you@example.com";

  return (
    <>
      <AppShell activeNav="choice-sheet" userEmail={userEmail} />
      <main className={styles.main}>
        <div className={styles.container}>

          {/* Header */}
          <header className={styles.header}>
            <div className={styles.headerRow}>
              <span className={styles.wordmark}>Cadence</span>
              <span className={styles.headerLabel}>Choice&nbsp;Sheet</span>
            </div>
            <div className={styles.hairline} />
            <div className={styles.headerMeta}>
              <span>{date}</span>
              <span>{userEmail}</span>
            </div>
          </header>

          {/* Display heading */}
          <div className={styles.displaySection}>
            <h1 className={styles.displayHeading}>
              Twenty&#8209;five&nbsp;choices,
              <br />
              and what they noticed.
            </h1>
            <p className={styles.displayBody}>
              Below is a transcript of every answer you gave, paired with the
              observation it left behind. Read it slowly. The point isn&rsquo;t
              to agree.
            </p>
          </div>

          <div className={styles.hairline} />

          {/* Chapters */}
          {chapters.map((chapter, ci) => (
            <div key={chapter.roman} className={styles.chapter}>
              <div className={styles.chapterKicker}>
                Chapter&nbsp;{chapter.roman}&nbsp;&nbsp;·&nbsp;&nbsp;Test&nbsp;of&nbsp;
                {chapter.name}
              </div>
              <h2 className={styles.chapterHeading}>{chapter.heading}</h2>

              {chapter.entries.map((entry, ei) => (
                <div
                  key={ei}
                  className={`${styles.entry} ${ei === 0 ? styles.entryFirst : ""}`}
                >
                  <div className={styles.entryType}>{entry.type}</div>
                  <p className={styles.entryQuestion}>{entry.question}</p>
                  <p className={styles.entryAnswer}>{entry.answer}</p>
                  <div className={styles.observation}>
                    <div className={styles.observationRule} />
                    <p className={styles.observationText}>{entry.observation}</p>
                  </div>
                </div>
              ))}

              {ci < chapters.length - 1 && (
                <div className={styles.chapterDivider} />
              )}
            </div>
          ))}

          {/* Footer */}
          <footer className={styles.footer}>
            <p className={styles.footerQuote}>
              No score. No grade. No advice.
              <br />
              Only your choices and what they observe about you.
            </p>
            <div className={styles.footerRule} />
            <p className={styles.footerReturn}>
              Return to{" "}
              <Link href="https://cadence.work" className={styles.footerLink}>
                cadence.work
              </Link>{" "}
              to retake —
              <br />
              your portrait grows over time.
            </p>
            <p className={styles.footerMeta}>Cadence&nbsp;·&nbsp;cadence.work</p>
          </footer>

        </div>
      </main>
    </>
  );
}
