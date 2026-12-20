# Historical dataset

The dataset contains the 26 Knesset elections from 1949 through 2026, with 308 seat-winning electoral lists. Each election record includes its result source. Names in `parties.ts` are romanized Hebrew names or established abbreviations, never English translations. Internal IDs are implementation identifiers, not display names.

Seats are the election results, not the faction sizes at dissolution. Joint electoral lists are single nodes. The 2001 prime-minister-only election is intentionally excluded. Percentages shown in the website are shares of the 120 parliamentary seats, not vote shares.

`from` identifies predecessors in the **immediately previous election**. Without it, a list connects to its previous appearance only when it won seats in that immediately preceding election. An explicit empty array means no predecessor. The diagram does not invent an intervening seat-winning node when a party was absent or failed the threshold. New and departing lists can therefore have open ends. Connections compress the events between the two elections; they do not show every interim faction or individual member's movements.

At splits, the source node is partitioned in proportion to connected successors' seats; at mergers, the target is partitioned in proportion to connected predecessors' seats. These are illustrative drawing proportions. Each endpoint retains the exact election seat scale. They must never be described as observed voter transfers or measured seat transfers.

Election results are transcribed from the linked result tables. Wikipedia election articles link onward to historical Knesset / Central Elections Committee records and the Israel Democracy Institute. The 2026 results use the [official Knesset result page](https://main.knesset.gov.il/EN/mk/Pages/ElectionsResults26.aspx), cross-checked against the [2026 result table](https://en.wikipedia.org/wiki/2026_Israeli_legislative_election#Results).

## Lineage references

The dataset is hand-curated. References for reviewing the structural changes include:

- [1955 election history](https://en.idi.org.il/israeli-elections-and-parties/elections/1955/): Mapam's split and the religious electoral fronts.
- [1961 election](https://en.wikipedia.org/wiki/1961_Israeli_legislative_election): the liberal alliance and religious lists.
- [1965 election background](https://en.wikipedia.org/wiki/1965_Israeli_legislative_election#Background): HaMa'arakh, Gahal, Rafi, Libralim Atzma'im, and the Maki split.
- [1969 election](https://en.wikipedia.org/wiki/1969_Israeli_legislative_election): the expanded HaMa'arakh and the breakaway lists.
- [1973 election](https://en.wikipedia.org/wiki/1973_Israeli_legislative_election): Likud and the smaller successor lists.
- [1977 election](https://en.wikipedia.org/wiki/1977_Israeli_legislative_election) and [1981 election](https://en.wikipedia.org/wiki/1981_Israeli_legislative_election): Dash, Hadash, Sheli, and subsequent splits.
- [1984 election](https://en.wikipedia.org/wiki/1984_Israeli_legislative_election) and [1988 election](https://en.wikipedia.org/wiki/1988_Israeli_legislative_election): the small lists, splits, and alliances of the period.
- [1992 election](https://en.wikipedia.org/wiki/1992_Israeli_legislative_election) and [1996 election](https://en.wikipedia.org/wiki/1996_Israeli_general_election): Meretz, Yahadut HaTorah, and joint electoral lists.
- [1999 election background](https://en.wikipedia.org/wiki/1999_Israeli_general_election#Background): Yisrael Ahat, Mifleget HaMerkaz, and the breakup of joint lists.
- [2003 election](https://en.wikipedia.org/wiki/2003_Israeli_legislative_election) and [2006 election background](https://en.wikipedia.org/wiki/2006_Israeli_legislative_election#Background): the Kadima split and reconfigured alliances.
- [2009 election](https://en.wikipedia.org/wiki/2009_Israeli_legislative_election), [2013 election](https://en.wikipedia.org/wiki/2013_Israeli_legislative_election), and [2015 election](https://en.wikipedia.org/wiki/2015_Israeli_legislative_election): the joint lists, Hatnua, Kulanu, and HaMahane HaTzioni.
- [April 2019 election](https://en.wikipedia.org/wiki/April_2019_Israeli_legislative_election), [September 2019 election](https://en.wikipedia.org/wiki/September_2019_Israeli_legislative_election), and [2020 election](https://en.wikipedia.org/wiki/2020_Israeli_legislative_election): Kahol Lavan and the changing electoral alliances.
- [2021 election](https://en.wikipedia.org/wiki/2021_Israeli_legislative_election) and [2022 election](https://en.wikipedia.org/wiki/2022_Israeli_legislative_election): splits from Kahol Lavan, Yamina, and HaReshima HaMeshutefet; Tikva Hadasha and HaMahane HaMamlakhti.
- [2026 election](https://en.wikipedia.org/wiki/2026_Israeli_legislative_election): Beyahad, Yashar, HaDemokratim, and the reconfigured joint lists. Meretz did not win seats in 2022, so it has no separate 2022 node feeding the HaDemokratim merger.

## Election badges

“Early election” means the preceding Knesset ended before completing its regular term, using the [IDI historical survey](https://www.idi.org.il/articles/38887), supplemented by the linked election histories for 2021 and 2022. The 1973 election was postponed, not early. The first election is not marked early.

“First attempt failed” refers to the initial post-election government-formation attempt, not later government changes or merely using an authorized extension. This includes [1961](https://en.wikipedia.org/wiki/Tenth_government_of_Israel), [2020](https://en.wikipedia.org/wiki/Thirty-fifth_government_of_Israel#Coalition_government), and [2021](https://en.wikipedia.org/wiki/2021_Israeli_legislative_election#Government_formation).

“No government formed” is used for April and September 2019, when no new government was formed before the next election. A caretaker government continued; the label does not mean Israel had no executive.

## Corrections

Edit records and their references together. Keep every election's total at 120 and preserve separate lists even if they share an origin or similar name. Add new party IDs at the end of `parties.ts` to preserve existing identity colors. Run the tests, TypeScript check, and build after changing data. Automated checks validate arithmetic and diagram invariants; they do not establish the historical correctness or completeness of a lineage interpretation.
