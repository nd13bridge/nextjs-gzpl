'use client';

import { allows, getConsent, type ConsentChoices } from './consent';

// Google Tag Manager solo se carga cuando la persona acepta analítica o publicidad.
// Antes de cargarlo se fija el modo de consentimiento de Google (todo denegado)
// y se actualiza con la elección, para que las etiquetas del contenedor lo respeten.
export const GTM_ID = 'GTM-W28JVHRJ';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let started = false;
let blocked = false;

function googleConsent(choices: ConsentChoices) {
  return {
    analytics_storage: choices.analytics ? 'granted' : 'denied',
    ad_storage: choices.marketing ? 'granted' : 'denied',
    ad_user_data: choices.marketing ? 'granted' : 'denied',
    ad_personalization: choices.marketing ? 'granted' : 'denied',
  };
}

function initGoogle() {
  window.dataLayer ??= [];
  // Google exige el objeto arguments (no un array) en el dataLayer.
  window.gtag ??= function () {
    // eslint-disable-next-line prefer-rest-params -- formato requerido por Google.
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', googleConsent({ analytics: false, marketing: false }));
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'url_passthrough', false);
}

function loadGtm() {
  window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  if (document.getElementById('gtm-script')) return;
  const element = document.createElement('script');
  element.id = 'gtm-script';
  element.async = true;
  element.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(element);
}

export function synchronizeTracking() {
  if (blocked) return;
  const consent = getConsent();
  if (!consent || !(allows('analytics') || allows('marketing'))) return;
  if (!started) initGoogle();
  window.gtag?.('consent', 'update', googleConsent(consent));
  if (!started) { loadGtm(); started = true; }
}

export function needsTrackingReset(before: ConsentChoices | null, after: ConsentChoices | null) {
  return Boolean(started && before && (
    (before.analytics && !after?.analytics) || (before.marketing && !after?.marketing)
  ));
}

export function stopTrackingAndReload(persisted = true) {
  blocked = true;
  if (started) window.gtag?.('consent', 'update', googleConsent({ analytics: false, marketing: false }));
  // Las cookies de otros dominios o HttpOnly no se pueden borrar desde la página.
  const record = getConsent();
  const patterns = [
    !record?.analytics && /^_ga(?:_|$)|^_gid$|^_gat/,
    !record?.marketing && /^(?:_gcl_|_fb[pc]$|gwcc$)/,
  ].filter(Boolean) as RegExp[];
  const host = location.hostname.split('.');
  const domains = ['', ...host.map((_, index) => `; Domain=${host.slice(index).join('.')}`)];
  const paths = ['/', ...location.pathname.split('/').filter(Boolean).map((_, index, parts) => `/${parts.slice(0, index + 1).join('/')}`)];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!patterns.some(pattern => pattern.test(name))) continue;
    for (const domain of domains) for (const path of paths) document.cookie = `${name}=; Max-Age=0; Path=${path}${domain}; SameSite=Lax`;
  }
  if (persisted) location.reload();
  else {
    const url = new URL(location.href);
    url.searchParams.set('cookie-reset', '1');
    location.replace(url);
  }
}
