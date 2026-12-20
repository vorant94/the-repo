export type Language = "en" | "ru" | "he";

export function resolveLanguage(
  override: string | null,
  languages: ReadonlyArray<string>,
): Language {
  const forced = supportedLanguage(override);
  if (forced) {
    return forced;
  }
  for (const language of languages) {
    const supported = supportedLanguage(language);
    if (supported) {
      return supported;
    }
  }
  return "en";
}

export function resolveTheme(override: string | null) {
  const theme = override?.toLowerCase();
  if (theme === "light" || theme === "dark") {
    return theme;
  }
  return "system";
}

function supportedLanguage(value: string | null) {
  const language = value?.toLowerCase().split("-")[0];
  if (language === "iw") {
    return "he";
  }
  if (language === "en" || language === "ru" || language === "he") {
    return language;
  }
  return null;
}
