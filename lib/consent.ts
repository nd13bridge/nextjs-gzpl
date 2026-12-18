'use client';

import { useSyncExternalStore } from 'react';

// Adaptado del gestor de consentimiento de LegalNest.
export const CONSENT_KEY = 'portillolaguna.consent';
// Subir la versión cuando cambien los proveedores o las finalidades (no por cambios de texto).
export const CONSENT_VERSION = 1;
export type ConsentChoices = { analytics: boolean; marketing: boolean };
export type ConsentRecord = ConsentChoices & { version: number; savedAt: number; expiresAt: number };
export const denied: ConsentChoices = { analytics: false, marketing: false };
export const SETTINGS_EVENT = 'portillolaguna:consent-settings';

const initial = { ready: false, record: null as ConsentRecord | null };
let snapshot = initial;
const listeners = new Set<() => void>();

function expiryDate(now: number) {
  const date = new Date(now);
  date.setUTCMonth(date.getUTCMonth() + 6);
  return date.getTime();
}

export function parseConsent(raw: string | null, now = Date.now()): ConsentRecord | null {
  try {
    const value = JSON.parse(raw ?? 'null');
    if (!value || value.version !== CONSENT_VERSION ||
      ![value.analytics, value.marketing].every(v => typeof v === 'boolean') ||
      !Number.isFinite(value.savedAt) || value.savedAt < 0 || !Number.isFinite(value.expiresAt) ||
      value.savedAt > now || value.expiresAt <= now || value.expiresAt <= value.savedAt ||
      value.expiresAt > expiryDate(value.savedAt)) return null;
    return value;
  } catch { return null; }
}

function publish(record: ConsentRecord | null) {
  snapshot = { ready: true, record };
  listeners.forEach(listener => listener());
}

export function getConsent() { return snapshot.record; }
export function allows(category: keyof ConsentChoices) {
  const record = getConsent();
  return Boolean(record && record.expiresAt > Date.now() && record[category]);
}
export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function useConsent() {
  return useSyncExternalStore(subscribeConsent, () => snapshot, () => initial);
}

export function saveConsent(choices: ConsentChoices) {
  const savedAt = Date.now();
  const record: ConsentRecord = { ...choices, version: CONSENT_VERSION, savedAt, expiresAt: expiryDate(savedAt) };
  let persisted = false;
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    persisted = true;
    try { sessionStorage.removeItem(`${CONSENT_KEY}.fallback`); } catch { /* Respaldo opcional. */ }
  } catch {
    try { sessionStorage.setItem(`${CONSENT_KEY}.fallback`, JSON.stringify(record)); } catch { /* Solo en memoria. */ }
  }
  if (persisted && new URL(location.href).searchParams.has('cookie-reset')) {
    const url = new URL(location.href);
    url.searchParams.delete('cookie-reset');
    history.replaceState(history.state, '', url);
  }
  publish(record);
  return persisted;
}

export function initializeConsent() {
  // Una retirada sigue bloqueando el seguimiento aunque no se pudiera guardar antes de recargar.
  const forcedReset = new URL(location.href).searchParams.has('cookie-reset');
  if (forcedReset) saveConsent(denied);
  else if (!snapshot.ready) {
    let fallback: string | null = null;
    try { fallback = sessionStorage.getItem(`${CONSENT_KEY}.fallback`); } catch { /* Sin almacenamiento. */ }
    if (fallback !== null) publish(parseConsent(fallback));
    else try { publish(parseConsent(localStorage.getItem(CONSENT_KEY))); } catch { publish(null); }
  }
  const onStorage = (event: StorageEvent) => {
    if (event.storageArea && event.storageArea !== localStorage) return;
    if (event.key === CONSENT_KEY || event.key === null) {
      try { sessionStorage.removeItem(`${CONSENT_KEY}.fallback`); } catch { /* Sin almacenamiento. */ }
      publish(parseConsent(event.newValue));
    }
  };
  const expire = () => {
    if (snapshot.record && snapshot.record.expiresAt <= Date.now()) publish(null);
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('focus', expire);
  const timer = window.setInterval(expire, 30_000);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', expire);
    window.clearInterval(timer);
  };
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}
