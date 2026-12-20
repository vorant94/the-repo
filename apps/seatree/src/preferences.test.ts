import { assert, test } from "vitest";
import { resolveLanguage, resolveTheme } from "./preferences";

test("language override wins over browser preferences", () => {
  const expected = "he";
  assert.equal(resolveLanguage("he", ["ru-RU", "en-US"]), expected);
});

test("regional language overrides are normalized", () => {
  const expected = "ru";
  assert.equal(resolveLanguage("RU-ru", ["en-US"]), expected);
});

test("the first supported browser language wins", () => {
  const expected = "ru";
  assert.equal(resolveLanguage(null, ["fr-FR", "ru-RU", "he-IL"]), expected);
});

test("browser preference order is preserved", () => {
  const expected = "en";
  assert.equal(resolveLanguage(null, ["en-US", "he-IL"]), expected);
});

test("legacy Hebrew browser locales are recognized", () => {
  const expected = "he";
  assert.equal(resolveLanguage(null, ["iw-IL"]), expected);
});

test("unsupported language overrides fall back to the browser", () => {
  const expected = "he";
  assert.equal(resolveLanguage("fr", ["he-IL"]), expected);
});

test("automatic language selection uses browser preferences", () => {
  const expected = "ru";
  assert.equal(resolveLanguage("auto", ["ru-RU"]), expected);
});

test("unsupported browser languages fall back to English", () => {
  const expected = "en";
  assert.equal(resolveLanguage(null, ["fr-FR", "de-DE"]), expected);
});

test("empty browser preferences fall back to English", () => {
  const expected = "en";
  assert.equal(resolveLanguage(null, []), expected);
});

test("a forced dark theme is independent of device preferences", () => {
  const expected = "dark";
  assert.equal(resolveTheme("dark"), expected);
});

test("a forced light theme is normalized", () => {
  const expected = "light";
  assert.equal(resolveTheme("LIGHT"), expected);
});

test("the default theme follows the device", () => {
  const expected = "system";
  assert.equal(resolveTheme(null), expected);
});

test("system theme leaves preference selection to CSS", () => {
  const expected = "system";
  assert.equal(resolveTheme("system"), expected);
});

test("invalid theme overrides follow the device", () => {
  const expected = "system";
  assert.equal(resolveTheme("invalid"), expected);
});
