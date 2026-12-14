"use client";

import { useSyncExternalStore } from "react";

// Avoid scroll-linked transitions on touch screens, including landscape phones.
const query = "(max-width: 1023px), (pointer: coarse), (prefers-reduced-motion: reduce)";
function subscribe(change: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}
const snapshot = () => window.matchMedia(query).matches;
const server = () => false;

export function useQuietMotion() {
  return useSyncExternalStore(subscribe, snapshot, server);
}
