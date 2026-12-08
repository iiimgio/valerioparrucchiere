import { useEffect, useState } from 'react';

const STORAGE_KEY = 'valerio_cookie_consent_v1';
const EVENT_NAME = 'valerio-consent-updated';

export function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.maps === 'boolean') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsent(mapsEnabled) {
  if (typeof window === 'undefined') return;
  const payload = {
    necessary: true,
    maps: Boolean(mapsEnabled),
    timestamp: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode restrictions
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: payload }));
}

export function openCookiePreferences() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('valerio-open-cookie-prefs'));
}

export function useCookieConsent() {
  const [consent, setConsent] = useState(() => readStoredConsent());

  useEffect(() => {
    const onUpdate = (event) => {
      setConsent(event.detail ?? readStoredConsent());
    };
    window.addEventListener(EVENT_NAME, onUpdate);
    return () => window.removeEventListener(EVENT_NAME, onUpdate);
  }, []);

  return {
    consent,
    hasDecided: consent !== null,
    mapsAllowed: Boolean(consent?.maps),
    acceptAll: () => saveConsent(true),
    rejectOptional: () => saveConsent(false),
    setMapsAllowed: (allowed) => saveConsent(allowed),
  };
}
