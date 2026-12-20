import styles from "./election-heading.module.css";
import { type Election, earlyElectionSource } from "./history/elections";
import type { Language } from "./preferences";
import { formatDate, formationNote, translations } from "./translations";

export function ElectionHeading({ election, language }: ElectionHeadingProps) {
  const text = translations[language];
  const linkArrow = language === "he" ? "↖" : "↗";
  return (
    <div
      className={styles.heading}
      dir={language === "he" ? "rtl" : "ltr"}
    >
      <span
        className={styles.number}
        dir="auto"
      >
        {text.knesset} {String(election.number).padStart(2, "0")}
      </span>
      <h3>{election.date.slice(0, 4)}</h3>
      <time
        dateTime={election.date}
        dir="auto"
      >
        {formatDate(language, election.date)}
      </time>
      <div className={styles.badges}>
        {election.early && (
          <a
            className={`${styles.badge} ${styles.early}`}
            dir="auto"
            href={election.number >= 24 ? election.source : earlyElectionSource}
            title={text.earlyTitle}
            target="_blank"
            rel="noreferrer"
          >
            {text.early} <span aria-hidden="true">{linkArrow}</span>
          </a>
        )}
        {election.formation && (
          <a
            className={`${styles.badge} ${election.formation.label === "No government formed" ? styles.none : styles.attempt}`}
            dir="auto"
            href={election.formation.source}
            title={formationNote(language, election)}
            target="_blank"
            rel="noreferrer"
          >
            {election.formation.label === "No government formed"
              ? text.noGovernment
              : text.firstFailed}{" "}
            <span aria-hidden="true">{linkArrow}</span>
          </a>
        )}
      </div>
    </div>
  );
}

interface ElectionHeadingProps {
  election: Election;
  language: Language;
}
