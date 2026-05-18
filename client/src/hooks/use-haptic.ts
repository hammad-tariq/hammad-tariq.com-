import { useCallback, useEffect, useState } from "react";

export type HapticPattern =
  | "light"
  | "medium"
  | "heavy"
  | "selection"
  | "success"
  | "warning"
  | "error";

const PATTERNS: Record<HapticPattern, number | number[]> = {
  light: 8,
  medium: 16,
  heavy: 30,
  selection: 5,
  success: [12, 40, 18],
  warning: [20, 60, 20],
  error: [40, 30, 40, 30, 40],
};

const STORAGE_KEY = "portfolio:haptics-enabled";

function readStored(): boolean {
  if (typeof window === "undefined") return true;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === null) return true;
  return raw === "1";
}

function isVibrationSupported(): boolean {
  return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Event bus so toggle changes propagate across all hook instances in the same tab.
const listeners = new Set<(enabled: boolean) => void>();
function emit(enabled: boolean) {
  listeners.forEach((l) => l(enabled));
}

export function useHaptic() {
  const [enabled, setEnabledState] = useState<boolean>(readStored);

  useEffect(() => {
    const handler = (v: boolean) => setEnabledState(v);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const setEnabled = useCallback((value: boolean) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    }
    setEnabledState(value);
    emit(value);
  }, []);

  const toggle = useCallback(() => setEnabled(!enabled), [enabled, setEnabled]);

  const trigger = useCallback(
    (pattern: HapticPattern = "light") => {
      if (!enabled) return;
      if (prefersReducedMotion()) return;
      if (!isVibrationSupported()) return;
      try {
        navigator.vibrate(PATTERNS[pattern]);
      } catch {
        // some browsers throw on certain values; ignore
      }
    },
    [enabled],
  );

  return {
    enabled,
    supported: isVibrationSupported(),
    setEnabled,
    toggle,
    trigger,
  };
}
