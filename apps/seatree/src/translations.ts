import type { Relationship } from "./diagram";
import type { Election } from "./history/elections";
import type { Language } from "./preferences";

export const translations = {
  en: {
    home: "Seatree home",
    tagline: "Israel’s parties, election by election",
    sourcesLink: "Data & sources",
    colorTitle: "A party’s color follows its identity.",
    colorNote:
      "Colors distinguish electoral lists; they do not represent coalition membership or political blocs.",
    snapshotTitle: "One election, one snapshot.",
    snapshotNote:
      "Only lists that won seats appear. Joint lists stay together; changes between elections appear in the connecting branches.",
    sourcesTitle: "Election results & sources",
    sourcesSummary: (count: number) =>
      `All ${count} elections · seat counts · parliament share`,
    sourcesNote:
      "Results are transcribed from the linked election sources. Connections follow electoral-list histories, with references included alongside the checked-in dataset. Seat shares are seats divided by 120, not vote percentages.",
    resultSource: "Election result source",
    seatsWon: (date: string) => `Seats won on ${date}`,
    electoralList: "Electoral list",
    seats: "Seats",
    share: "Parliament share",
    footer: "Many parties. One continuous story.",
    back: "Back to the beginning",
    chartEyebrow: "The electoral family tree",
    chartHeading: "Follow the branches.",
    chartIntro: "Each column is an election.",
    chartIntroNext: "Each branch is a party’s next chapter.",
    heightKey: "Height = seats out of 120",
    lineageKey: "Connections = party lineage",
    scrollHint: "Scroll back to explore earlier elections",
    timelineLabel:
      "Election timeline. Scroll horizontally to explore every election.",
    diagramTitle: "Knesset election results, 1949–2026",
    diagramDescription:
      "Party nodes are proportional to seats won. Tapering ribbons show continuity, splits, mergers, and electoral alliances between consecutive elections. Focus, hover, or tap a party for its seat count. Full results are also available in the table below.",
    connectionNote:
      "Ribbons show organizational lineage, not voter transfers. Branch proportions are illustrative.",
    seatHint: "Hover, focus, or tap a party for its result.",
    knesset: "Knesset",
    early: "Early election",
    earlyTitle:
      "Held before the preceding Knesset completed its full term. Open the historical source.",
    noGovernment: "No government formed",
    firstFailed: "First attempt failed",
    seatCount: (count: number) => `Seats: ${count}`,
    shareLabel: (share: string) => `${share} of parliament`,
    lineageCaveat: "Party lineage, not voter transfers.",
    relationships: {
      continuity: "Continuity",
      split: "Split",
      allianceMerger: "Alliance / merger",
      splitAllianceMerger: "Split and alliance / merger",
      successorRename: "Successor list / rename",
    },
  },
  ru: {
    home: "Главная Seatree",
    tagline: "Партии Израиля — от выборов к выборам",
    sourcesLink: "Данные и источники",
    colorTitle: "У каждой партии — свой цвет.",
    colorNote:
      "Цвета различают избирательные списки и не обозначают участие в коалиции или политических блоках.",
    snapshotTitle: "Одни выборы — один снимок.",
    snapshotNote:
      "Показаны только списки, получившие места. Объединённые списки представлены вместе, а изменения между выборами — соединяющими ветвями.",
    sourcesTitle: "Результаты выборов и источники",
    sourcesSummary: (count: number) =>
      `Все ${count} выборов · места · доля в парламенте`,
    sourcesNote:
      "Результаты взяты из источников по ссылкам. Связи отражают историю избирательных списков; ссылки также сохранены вместе с данными проекта. Доля мест рассчитана делением на 120 и не равна доле голосов.",
    resultSource: "Источник результатов выборов",
    seatsWon: (date: string) => `Места по итогам выборов ${date}`,
    electoralList: "Избирательный список",
    seats: "Места",
    share: "Доля в парламенте",
    footer: "Много партий. Одна непрерывная история.",
    back: "Вернуться к началу",
    chartEyebrow: "Родословная партий",
    chartHeading: "Следите за ветвями.",
    chartIntro: "Каждый столбец — выборы.",
    chartIntroNext: "Каждая ветвь — новая глава в истории партии.",
    heightKey: "Высота = места из 120",
    lineageKey: "Связи = преемственность партий",
    scrollHint: "Прокручивайте назад к прошлым выборам",
    timelineLabel:
      "Хронология выборов. Прокручивайте по горизонтали, чтобы увидеть все выборы.",
    diagramTitle: "Результаты выборов в Кнессет, 1949–2026",
    diagramDescription:
      "Высота узлов пропорциональна числу мест. Ленты показывают преемственность, расколы, объединения и избирательные союзы между последовательными выборами. Наведите указатель, перейдите к партии с клавиатуры или нажмите на неё, чтобы узнать число мест. Полные результаты также доступны в таблице ниже.",
    connectionNote:
      "Ленты отражают преемственность партий, а не переходы избирателей. Пропорции ветвей условны.",
    seatHint:
      "Наведите указатель, выберите фокусом или нажмите на партию, чтобы увидеть результат.",
    knesset: "Кнессет",
    early: "Досрочные выборы",
    earlyTitle:
      "Выборы прошли до завершения полного срока предыдущего Кнессета. Открыть исторический источник.",
    noGovernment: "Правительство не сформировано",
    firstFailed: "Первая попытка не удалась",
    seatCount: (count: number) => `Места: ${count}`,
    shareLabel: (share: string) => `${share} мест в парламенте`,
    lineageCaveat: "Преемственность партий, а не переходы избирателей.",
    relationships: {
      continuity: "Преемственность",
      split: "Раскол",
      allianceMerger: "Союз / объединение",
      splitAllianceMerger: "Раскол и союз / объединение",
      successorRename: "Список-преемник / переименование",
    },
  },
  he: {
    home: "דף הבית של Seatree",
    tagline: "מפלגות ישראל, מבחירות לבחירות",
    sourcesLink: "נתונים ומקורות",
    colorTitle: "לכל מפלגה צבע משלה.",
    colorNote:
      "הצבעים מבחינים בין רשימות ואינם מייצגים חברות בקואליציה או השתייכות לגושים פוליטיים.",
    snapshotTitle: "מערכת בחירות אחת, תמונת מצב אחת.",
    snapshotNote:
      "מוצגות רק רשימות שזכו במושבים. רשימות משותפות מוצגות יחד, ושינויים בין מערכות בחירות מופיעים בענפים המקשרים.",
    sourcesTitle: "תוצאות הבחירות ומקורות",
    sourcesSummary: (count: number) =>
      `כל ${count} מערכות הבחירות · מושבים · חלק יחסי בכנסת`,
    sourcesNote:
      "התוצאות הועתקו ממקורות הבחירות המקושרים. הקשרים משקפים את תולדות הרשימות, וההפניות שמורות גם לצד נתוני הפרויקט. החלק היחסי מחושב בחלוקת מספר המושבים ב־120 ואינו אחוז הקולות.",
    resultSource: "מקור תוצאות הבחירות",
    seatsWon: (date: string) => `מושבים בבחירות מיום ${date}`,
    electoralList: "רשימה",
    seats: "מושבים",
    share: "חלק יחסי בכנסת",
    footer: "מפלגות רבות. סיפור אחד מתמשך.",
    back: "חזרה להתחלה",
    chartEyebrow: "אילן היוחסין של המפלגות",
    chartHeading: "עוקבים אחר הענפים.",
    chartIntro: "כל עמודה היא מערכת בחירות.",
    chartIntroNext: "כל ענף הוא פרק חדש בתולדות מפלגה.",
    heightKey: "גובה = מושבים מתוך 120",
    lineageKey: "קשרים = המשכיות בין מפלגות",
    scrollHint: "גללו לאחור כדי לעיין בבחירות קודמות",
    timelineLabel:
      "ציר זמן של הבחירות. גללו אופקית כדי לעיין בכל מערכות הבחירות.",
    diagramTitle: "תוצאות הבחירות לכנסת, 1949–2026",
    diagramDescription:
      "גובה הצמתים יחסי למספר המושבים. הסרטים מציגים המשכיות, פיצולים, איחודים ובריתות בין מערכות בחירות עוקבות. רחפו, התמקדו באמצעות המקלדת או לחצו על מפלגה כדי לראות את מספר המושבים שלה. התוצאות המלאות זמינות גם בטבלה שלמטה.",
    connectionNote:
      "הסרטים מציגים המשכיות ארגונית, ולא מעבר של מצביעים. יחסי הרוחב בענפים נועדו להמחשה.",
    seatHint: "רחפו, התמקדו או לחצו על מפלגה כדי לראות את התוצאה.",
    knesset: "הכנסת",
    early: "בחירות מוקדמות",
    earlyTitle:
      "הבחירות נערכו לפני תום כהונתה המלאה של הכנסת הקודמת. פתיחת המקור ההיסטורי.",
    noGovernment: "לא הוקמה ממשלה",
    firstFailed: "הניסיון הראשון נכשל",
    seatCount: (count: number) => `מושבים: ${count}`,
    shareLabel: (share: string) => `${share} ממושבי הכנסת`,
    lineageCaveat: "המשכיות בין מפלגות, ולא מעבר של מצביעים.",
    relationships: {
      continuity: "המשכיות",
      split: "פיצול",
      allianceMerger: "ברית / איחוד",
      splitAllianceMerger: "פיצול וברית / איחוד",
      successorRename: "רשימה ממשיכה / שינוי שם",
    },
  },
} satisfies Record<Language, Translation>;

export function formatDate(language: Language, date: string) {
  return dateFormats[language].format(new Date(date));
}

export function formatShare(language: Language, seats: number) {
  return shareFormats[language].format(seats / 120);
}

export function formationNote(language: Language, election: Election) {
  if (language === "en") {
    return election.formation?.note;
  }
  return formationNotes[language][election.number] ?? election.formation?.note;
}

interface Translation {
  home: string;
  tagline: string;
  sourcesLink: string;
  colorTitle: string;
  colorNote: string;
  snapshotTitle: string;
  snapshotNote: string;
  sourcesTitle: string;
  sourcesSummary: (count: number) => string;
  sourcesNote: string;
  resultSource: string;
  seatsWon: (date: string) => string;
  electoralList: string;
  seats: string;
  share: string;
  footer: string;
  back: string;
  chartEyebrow: string;
  chartHeading: string;
  chartIntro: string;
  chartIntroNext: string;
  heightKey: string;
  lineageKey: string;
  scrollHint: string;
  timelineLabel: string;
  diagramTitle: string;
  diagramDescription: string;
  connectionNote: string;
  seatHint: string;
  knesset: string;
  early: string;
  earlyTitle: string;
  noGovernment: string;
  firstFailed: string;
  seatCount: (count: number) => string;
  shareLabel: (share: string) => string;
  lineageCaveat: string;
  relationships: Record<Relationship, string>;
}

const dateFormats: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
  ru: new Intl.DateTimeFormat("ru", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
  he: new Intl.DateTimeFormat("he", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
};
const shareFormats: Record<Language, Intl.NumberFormat> = {
  en: new Intl.NumberFormat("en", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
  ru: new Intl.NumberFormat("ru", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
  he: new Intl.NumberFormat("he", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
};
const formationNotes: Record<"ru" | "he", Record<number, string>> = {
  ru: {
    5: "Бен-Гурион сообщил, что не может сформировать правительство. Затем мандат получил Эшколь и собрал правительство во главе с Бен-Гурионом.",
    21: "Попытка Нетаньяху сформировать правительство провалилась. Кнессет был распущен до формирования нового правительства, что привело к сентябрьским выборам.",
    22: "Ни Нетаньяху, ни Ганц не сформировали правительство. Последующий период парламентского выдвижения также завершился без нового правительства.",
    23: "Первоначальный мандат Ганца истёк до заключения соглашения. Правительство во главе с Нетаньяху было сформировано после последующей парламентской процедуры выдвижения.",
    24: "Мандат Нетаньяху истёк без формирования правительства. Следующий мандат получил Лапид, собравший правительство Беннета — Лапида.",
  },
  he: {
    5: "בן־גוריון הודיע שלא הצליח להרכיב ממשלה. לאחר מכן הוטלה המשימה על אשכול, שהרכיב ממשלה בראשות בן־גוריון.",
    21: "ניסיונו של נתניהו להרכיב ממשלה נכשל. הכנסת התפזרה לפני שהוקמה ממשלה חדשה, ונערכו בחירות נוספות בספטמבר.",
    22: "לא נתניהו ולא גנץ הצליחו להרכיב ממשלה. גם תקופת המועמדות של חברי הכנסת הסתיימה ללא הקמת ממשלה חדשה.",
    23: "המנדט הראשון של גנץ פקע לפני שהושג הסכם. ממשלה בראשות נתניהו הוקמה לאחר הליך המועמדות בכנסת.",
    24: "המנדט של נתניהו פקע ללא הקמת ממשלה. לפיד קיבל את המנדט הבא והרכיב את ממשלת בנט–לפיד.",
  },
};
