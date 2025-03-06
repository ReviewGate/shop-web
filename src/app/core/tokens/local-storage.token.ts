import { InjectionToken, inject } from '@angular/core';

import { WINDOW } from './window.token';

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * On the server and in Safari private mode `localStorage` is unavailable, so the factory
 * returns an in-memory store: the consumer is not littered with checks, and the data simply
 * do not survive a page reload (ADR-002).
 */
export const LOCAL_STORAGE = new InjectionToken<KeyValueStorage>('LOCAL_STORAGE', {
  providedIn: 'root',
  factory: () => resolveStorage(inject(WINDOW)),
});

function resolveStorage(browserWindow: Window | null): KeyValueStorage {
  try {
    return browserWindow?.localStorage ?? createMemoryStorage();
  } catch {
    // Storage is disabled in the browser settings — touching it throws.
    return createMemoryStorage();
  }
}

function createMemoryStorage(): KeyValueStorage {
  const values = new Map<string, string>();

  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
  };
}
