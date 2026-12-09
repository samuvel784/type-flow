import type { SessionResult } from "@/lib/typing/session";
import {
  createEmptyProgress,
  PROGRESS_KEY,
  progressSchema,
  sessionRecordSchema,
  themeSchema,
  THEME_KEY,
  type Progress,
  type ThemePreference,
} from "./schema";

function getStorage(): Storage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function isStorageAvailable(): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    const key = "__typeflow_probe__";
    storage.setItem(key, "1");
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function loadProgress(): Progress {
  const storage = getStorage();
  if (!storage) return createEmptyProgress();
  try {
    const raw = storage.getItem(PROGRESS_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : createEmptyProgress();
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: Progress): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function addSessionToProgress(
  progress: Progress,
  result: SessionResult,
): Progress {
  const validated = sessionRecordSchema.safeParse(result);
  if (!validated.success) return progress;
  if (progress.sessions.some((session) => session.id === validated.data.id)) {
    return progress;
  }
  const sessions = [...progress.sessions, validated.data].slice(-500);
  return {
    ...progress,
    updatedAt: Date.now(),
    sessions,
  };
}

export function clearProgress(): void {
  try {
    getStorage()?.removeItem(PROGRESS_KEY);
  } catch {
    // Storage can be blocked; clearing is best-effort.
  }
}

export function clearPreferencesOnly(progress: Progress): Progress {
  return {
    ...progress,
    preferences: createEmptyProgress().preferences,
    updatedAt: Date.now(),
  };
}

export function exportProgressJson(progress: Progress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(
  raw: string,
): { ok: true; progress: Progress } | { ok: false; error: string } {
  try {
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return { ok: false, error: "This file is not a valid TypeFlow progress export." };
    }
    return { ok: true, progress: parsed.data };
  } catch {
    return { ok: false, error: "This file contains invalid JSON." };
  }
}

export function loadThemePreference(): ThemePreference {
  try {
    const raw = getStorage()?.getItem(THEME_KEY);
    const parsed = themeSchema.safeParse(raw);
    return parsed.success ? parsed.data : "system";
  } catch {
    return "system";
  }
}

export function saveThemePreference(theme: ThemePreference): void {
  try {
    getStorage()?.setItem(THEME_KEY, theme);
  } catch {
    // Optional preference only.
  }
}

export function clearThemePreference(): void {
  try {
    getStorage()?.removeItem(THEME_KEY);
  } catch {
    // Optional preference only.
  }
}

export function downloadProgress(progress: Progress): void {
  const blob = new Blob([exportProgressJson(progress)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `typeflow-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
