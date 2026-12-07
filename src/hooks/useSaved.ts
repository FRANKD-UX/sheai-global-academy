import { useState } from "react";
export function useSaved(key: string) {
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value)
        ? value.filter((x) => typeof x === "string")
        : [];
    } catch {
      return [];
    }
  });
  const toggle = (id: string) =>
    setSaved((previous) => {
      const next = previous.includes(id)
        ? previous.filter((x) => x !== id)
        : [...previous, id];
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* Preferences remain usable in memory. */
      }
      return next;
    });
  return { saved, toggle };
}
