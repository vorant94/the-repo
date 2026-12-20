import { useLayoutEffect, useRef, useState } from "react";
import { columnWidth, createDiagram, type DiagramNode } from "./diagram";
import styles from "./election-chart.module.css";
import { ElectionHeading } from "./election-heading";
import { elections } from "./history/elections";
import { parties, partyColors } from "./history/parties";
import type { Language } from "./preferences";
import { formatDate, formatShare, translations } from "./translations";

export function ElectionChart({ language }: ElectionChartProps) {
  const text = translations[language];
  const rightToLeft = language === "he";
  const diagram = rightToLeft ? diagrams.rtl : diagrams.ltr;
  const [detail, setDetail] = useState<DiagramNode | null>(null);
  const scrollRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const scroll = scrollRef.current;
    if (!scroll) {
      return;
    }
    scroll.scrollLeft = rightToLeft ? -scroll.scrollWidth : scroll.scrollWidth;
  }, [rightToLeft]);
  return (
    <section
      className={styles.panel}
      aria-labelledby="chart-heading"
    >
      <div className={styles.topline}>
        <div>
          <span className={styles.eyebrow}>{text.chartEyebrow}</span>
          <h1
            id="chart-heading"
            className={styles.heading}
          >
            {text.chartHeading}
          </h1>
        </div>
        <p>
          {text.chartIntro}
          <br />
          {text.chartIntroNext}
        </p>
      </div>
      <div className={styles.key}>
        <span>
          <i className={styles.keyBar} />
          {text.heightKey}
        </span>
        <span>
          <i className={styles.keyRibbon} />
          {text.lineageKey}
        </span>
        <span className={styles.scrollHint}>
          {text.scrollHint}{" "}
          <span aria-hidden="true">{rightToLeft ? "→" : "←"}</span>
        </span>
      </div>
      <section
        ref={scrollRef}
        className={styles.scroll}
        aria-label={text.timelineLabel}
        dir={rightToLeft ? "rtl" : "ltr"}
      >
        <div
          className={styles.canvas}
          dir="ltr"
          style={{ width: diagram.width }}
        >
          <div
            className={styles.electionHeadings}
            dir={rightToLeft ? "rtl" : "ltr"}
            style={{
              gridTemplateColumns: `repeat(${elections.length - 1}, ${columnWidth}px) ${diagram.width - 30 - (elections.length - 1) * columnWidth}px`,
            }}
          >
            {elections.map((election) => (
              <ElectionHeading
                key={election.number}
                election={election}
                language={language}
              />
            ))}
          </div>
          <svg
            width={diagram.width}
            height={diagram.height}
            aria-labelledby="diagram-title diagram-description"
          >
            <title id="diagram-title">{text.diagramTitle}</title>
            <desc id="diagram-description">{text.diagramDescription}</desc>
            <defs>
              {diagram.ribbons.map((ribbon) => (
                <linearGradient
                  key={ribbon.id}
                  id={`ribbon-${ribbon.id}`}
                  gradientUnits="userSpaceOnUse"
                  x1={rightToLeft ? ribbon.source.x0 : ribbon.source.x1}
                  x2={rightToLeft ? ribbon.target.x1 : ribbon.target.x0}
                >
                  <stop
                    offset="0%"
                    stopColor={partyColors[ribbon.source.party]}
                  />
                  <stop
                    offset="100%"
                    stopColor={partyColors[ribbon.target.party]}
                  />
                </linearGradient>
              ))}
            </defs>
            {elections.map((election, column) => (
              <line
                key={election.number}
                x1={
                  rightToLeft
                    ? diagram.width - 30 - column * columnWidth
                    : 30 + column * columnWidth
                }
                x2={
                  rightToLeft
                    ? diagram.width - 30 - column * columnWidth
                    : 30 + column * columnWidth
                }
                y1={0}
                y2={diagram.height}
                className={styles.columnGuide}
              />
            ))}
            <g className={styles.ribbons}>
              {diagram.ribbons.map((ribbon) => (
                <path
                  key={ribbon.id}
                  d={ribbon.path}
                  fill={`url(#ribbon-${ribbon.id})`}
                >
                  <title>
                    {parties[ribbon.source.party]} {rightToLeft ? "←" : "→"}{" "}
                    {parties[ribbon.target.party]}:{" "}
                    {text.relationships[ribbon.relationship]}.{" "}
                    {text.lineageCaveat}
                  </title>
                </path>
              ))}
            </g>
            {diagram.nodes.map((node) => (
              <g key={node.id}>
                <rect
                  x={node.x0}
                  y={node.y0}
                  width={node.x1 - node.x0}
                  height={node.y1 - node.y0}
                  rx={2}
                  fill={partyColors[node.party]}
                />
                <foreignObject
                  x={rightToLeft ? node.x1 + 3 - 245 : node.x0 - 3}
                  y={
                    (node.y0 + node.y1) / 2 -
                    Math.max(24, node.y1 - node.y0) / 2
                  }
                  width={245}
                  height={Math.max(24, node.y1 - node.y0)}
                >
                  <button
                    type="button"
                    className={`${styles.partyNode} ${rightToLeft ? styles.partyNodeRtl : ""}`}
                    aria-label={`${parties[node.party]}, ${formatDate(language, node.election.date)}: ${text.seatCount(node.seats)}, ${text.shareLabel(formatShare(language, node.seats))}`}
                    dir="ltr"
                    onMouseEnter={() => setDetail(node)}
                    onMouseLeave={() => setDetail(null)}
                    onFocus={() => setDetail(node)}
                    onBlur={() => setDetail(null)}
                    onClick={() => setDetail(node)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setDetail(null);
                      }
                    }}
                  >
                    {parties[node.party]}
                  </button>
                </foreignObject>
                <title>
                  {parties[node.party]} · {text.seatCount(node.seats)} ·{" "}
                  {text.shareLabel(formatShare(language, node.seats))}
                </title>
              </g>
            ))}
          </svg>
        </div>
      </section>
      <div className={styles.bottomline}>
        <p>{text.connectionNote}</p>
        <div
          className={`${styles.seatDetail} ${detail ? styles.seatDetailVisible : ""}`}
          role="status"
          aria-live="polite"
        >
          {detail ? (
            <>
              <strong
                style={{ borderInlineStartColor: partyColors[detail.party] }}
              >
                <bdi dir="ltr">{parties[detail.party]}</bdi>
              </strong>
              <span>
                {formatDate(language, detail.election.date)} ·{" "}
                <b>{text.seatCount(detail.seats)}</b> ·{" "}
                {text.shareLabel(formatShare(language, detail.seats))}
              </span>
            </>
          ) : (
            <span>{text.seatHint}</span>
          )}
        </div>
      </div>
    </section>
  );
}

const diagrams = {
  ltr: createDiagram(elections),
  rtl: createDiagram(elections, "rtl"),
};

interface ElectionChartProps {
  language: Language;
}
