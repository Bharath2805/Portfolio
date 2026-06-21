"use client";

import { create } from "zustand";

type PortfolioMode = "immersive" | "fast";

type PortfolioState = {
  mode: PortfolioMode;
  booted: boolean;
  focusedSlug: string | null;
  reducedMotion: boolean;
  canImmerse: boolean;
  setMode: (mode: PortfolioMode) => void;
  focusMachine: (slug: string) => void;
  clearFocus: () => void;
  setBooted: (booted: boolean) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  setCanImmerse: (canImmerse: boolean) => void;
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  mode: "fast",
  booted: false,
  focusedSlug: null,
  reducedMotion: false,
  canImmerse: false,
  setMode: (mode) => set({ mode }),
  focusMachine: (focusedSlug) => set({ focusedSlug }),
  clearFocus: () => set({ focusedSlug: null }),
  setBooted: (booted) => set({ booted }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setCanImmerse: (canImmerse) => set({ canImmerse }),
}));
