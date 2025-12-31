'use client';

import type { WaitlistEntry } from './types';

const STORAGE_KEY = 'ai-native-book-waitlist';

export type WaitlistError =
  | 'INVALID_EMAIL'
  | 'DUPLICATE_EMAIL'
  | 'STORAGE_UNAVAILABLE'
  | 'STORAGE_FULL';

export type WaitlistResult =
  | { success: true; message: string }
  | { success: false; error: WaitlistError };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

function getEntries(): WaitlistEntry[] {
  if (!isStorageAvailable()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveEntries(entries: WaitlistEntry[]): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function addEmail(email: string): WaitlistResult {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isValidEmail(normalizedEmail)) {
    return { success: false, error: 'INVALID_EMAIL' };
  }

  if (!isStorageAvailable()) {
    return { success: false, error: 'STORAGE_UNAVAILABLE' };
  }

  const entries = getEntries();

  if (entries.some((entry) => entry.email === normalizedEmail)) {
    return { success: false, error: 'DUPLICATE_EMAIL' };
  }

  const newEntry: WaitlistEntry = {
    email: normalizedEmail,
    timestamp: new Date().toISOString(),
  };

  const updated = [...entries, newEntry];

  if (!saveEntries(updated)) {
    return { success: false, error: 'STORAGE_FULL' };
  }

  return {
    success: true,
    message: 'Successfully added to waitlist!',
  };
}

export function hasEmail(email: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  const entries = getEntries();
  return entries.some((entry) => entry.email === normalizedEmail);
}

export function getAll(): WaitlistEntry[] {
  return getEntries();
}

export function getCount(): number {
  return getEntries().length;
}
