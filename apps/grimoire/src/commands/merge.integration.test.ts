import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDeck } from "../formatters/deck.ts";
import { parseDeck } from "../parsers/deck.ts";
import { merge } from "./merge.ts";

test("merges Arbor Elves from the Ponza and Monsters exports into one entry", () => {
  const ponza = parseDeck("4 Arbor Elf (A25) 160");
  const monsters = parseDeck("4 Arbor Elf (M13) 160");
  const expected = "4 Arbor Elf\n";

  assert.equal(formatDeck(merge([ponza, monsters])), expected);
});
