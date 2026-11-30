import { useSyncExternalStore } from "react";

export type Language = "en" | "hi";

function getLanguageSnapshot(): Language {
  const match = document.cookie.match(
    /(?:^|; )drivex-language=(en|hi)(?:;|$)/
  );

  return match?.[1] === "hi" ? "hi" : "en";
}

function getServerSnapshot(): Language {
  return "en";
}

function subscribe(callback: () => void) {
  window.addEventListener("drivex-language-change", callback);

  return () => {
    window.removeEventListener("drivex-language-change", callback);
  };
}

export function useLanguagePreference() {
  return useSyncExternalStore(
    subscribe,
    getLanguageSnapshot,
    getServerSnapshot
  );
}

export function saveLanguagePreference(language: Language) {
  document.cookie = `drivex-language=${language}; path=/; max-age=31536000; samesite=lax`;

  window.dispatchEvent(new Event("drivex-language-change"));
}