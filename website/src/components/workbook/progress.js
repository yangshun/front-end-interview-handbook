import { useSyncExternalStore } from 'react';

// Save only explicit choices. Reading to the bottom never completes a page.
const key = 'feih:workbook:v1';
const empty = new Set();
const listeners = new Set();
let completed;

function load() {
  try {
    const items = JSON.parse(window.localStorage.getItem(key));
    if (Array.isArray(items)) return new Set(items);
  } catch {
    // Browsers may disable storage. Keep progress for this tab in memory.
  }
  return empty;
}

function snapshot() {
  return (completed ??= load());
}

function notify() {
  listeners.forEach((listener) => listener());
}

function onStorage(event) {
  if (event.key === key || event.key === null) {
    completed = load();
    notify();
  }
}

function subscribe(listener) {
  if (!listeners.size) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', onStorage);
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, snapshot, () => empty);
}

export function toggle(id) {
  const next = new Set(snapshot());
  if (next.has(id)) next.delete(id);
  else next.add(id);
  completed = next;
  try {
    window.localStorage.setItem(key, JSON.stringify([...next]));
  } catch {
    // In-memory toggles still work.
  }
  notify();
}
