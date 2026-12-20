import { useSyncExternalStore } from "react";
import { resolveLanguage } from "./preferences";

export function useLanguage() {
  return useSyncExternalStore(subscribe, getLanguage);
}

function getLanguage() {
  const override = new URLSearchParams(window.location.search).get("lang");
  const languages = navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  return resolveLanguage(override, languages);
}

function subscribe(onChange: () => void) {
  window.addEventListener("languagechange", onChange);
  return () => window.removeEventListener("languagechange", onChange);
}
