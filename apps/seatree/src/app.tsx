import { useLayoutEffect } from "react";
import styles from "./app.module.css";
import { ElectionChart } from "./election-chart";
import { elections } from "./history/elections";
import { parties } from "./history/parties";
import {
  formatDate,
  formationNote,
  formatShare,
  translations,
} from "./translations";
import { useLanguage } from "./use-language";

export function App() {
  const language = useLanguage();
  const text = translations[language];
  const linkArrow = language === "he" ? "↖" : "↗";
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "he" ? "rtl" : "ltr";
    document.title = `Seatree — ${text.tagline}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", text.diagramDescription);
  }, [language, text]);
  return (
    <>
      <header
        id="page-top"
        className={styles.header}
      >
        <a
          href="#page-top"
          className={styles.wordmark}
          aria-label={text.home}
          dir="ltr"
        >
          <svg
            width="30"
            height="32"
            viewBox="0 0 30 32"
            aria-hidden="true"
          >
            <path
              d="M5 3v7c0 5 20 5 20 10v9M25 3v7c0 5-20 5-20 10v9M15 3v26"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          seatree<span className={styles.wordmarkDot}>.</span>
        </a>
        <span className={styles.headerCaption}>{text.tagline}</span>
        <a
          href="#sources"
          className={styles.sourceLink}
        >
          {text.sourcesLink} <span aria-hidden="true">{linkArrow}</span>
        </a>
      </header>
      <main className={styles.main}>
        <ElectionChart language={language} />
        <div className={styles.readingNotes}>
          <p>
            <strong>{text.colorTitle}</strong> {text.colorNote}
          </p>
          <p>
            <strong>{text.snapshotTitle}</strong> {text.snapshotNote}
          </p>
        </div>
        <details
          id="sources"
          className={styles.sources}
        >
          <summary>
            {text.sourcesTitle}{" "}
            <span>{text.sourcesSummary(elections.length)}</span>
          </summary>
          <p>{text.sourcesNote}</p>
          {elections.map((election) => (
            <details
              key={election.number}
              className={styles.electionResults}
            >
              <summary>
                {text.knesset} {election.number}{" "}
                <time dateTime={election.date}>
                  {formatDate(language, election.date)}
                </time>
              </summary>
              <a
                href={election.source}
                target="_blank"
                rel="noreferrer"
              >
                {text.resultSource} <span aria-hidden="true">{linkArrow}</span>
              </a>
              {election.formation && (
                <p>
                  <a
                    href={election.formation.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {election.formation.label === "No government formed"
                      ? text.noGovernment
                      : text.firstFailed}{" "}
                    <span aria-hidden="true">{linkArrow}</span>
                  </a>{" "}
                  — {formationNote(language, election)}
                </p>
              )}
              <table>
                <caption>
                  {text.seatsWon(formatDate(language, election.date))}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{text.electoralList}</th>
                    <th scope="col">{text.seats}</th>
                    <th scope="col">{text.share}</th>
                  </tr>
                </thead>
                <tbody>
                  {election.results.map((result) => (
                    <tr key={result.party}>
                      <th scope="row">
                        <bdi dir="ltr">{parties[result.party]}</bdi>
                      </th>
                      <td>{result.seats}</td>
                      <td>{formatShare(language, result.seats)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
        </details>
      </main>
      <footer className={styles.footer}>
        <span
          className={styles.footerBrand}
          dir="ltr"
        >
          seatree.
        </span>
        <span>{text.footer}</span>
        <a href="#page-top">{text.back} ↑</a>
      </footer>
    </>
  );
}
