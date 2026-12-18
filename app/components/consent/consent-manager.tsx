'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { denied, getConsent, initializeConsent, saveConsent, subscribeConsent, useConsent, SETTINGS_EVENT, type ConsentChoices } from '@/lib/consent';
import { needsTrackingReset, stopTrackingAndReload, synchronizeTracking } from '@/lib/tracking';
import { consentCopy as copy } from './copy';

// Adaptado del gestor de consentimiento de LegalNest.
const privacyPath = '/politica-de-privacidad';
const cookiesPath = '/politica-de-cookies';

export default function ConsentManager() {
  const pathname = usePathname();
  const { ready, record } = useConsent();
  const [editing, setEditing] = useState(false);
  const [details, setDetails] = useState(false);
  const [draft, setDraft] = useState<ConsentChoices>(denied);
  const [memoryOnly, setMemoryOnly] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const saving = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  // Las políticas se pueden leer sin decidir antes, también en una pestaña nueva.
  const policyPage = pathname === cookiesPath || pathname === privacyPath;
  const open = ready && (editing || (!record && !policyPage));

  useEffect(() => {
    const cleanup = initializeConsent();
    let previous = getConsent();
    const unsubscribe = subscribeConsent(() => {
      const next = getConsent();
      if (!saving.current && needsTrackingReset(previous, next)) stopTrackingAndReload();
      previous = next;
    });
    const settings = () => {
      setDraft(getConsent() ?? denied);
      setDetails(true);
      setEditing(true);
    };
    window.addEventListener(SETTINGS_EVENT, settings);
    return () => { cleanup(); unsubscribe(); window.removeEventListener(SETTINGS_EVENT, settings); };
  }, []);

  useEffect(() => {
    if (ready) synchronizeTracking();
  }, [ready, record]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!open) {
      if (element.open) element.close();
      return;
    }
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      returnFocus.current?.focus();
    };
  }, [open]);

  function choose(choices: ConsentChoices) {
    if (needsTrackingReset(getConsent(), choices)) {
      // Se guarda antes de avisar a los suscriptores para que la recarga recupere la elección.
      saving.current = true;
      const persisted = saveConsent(choices);
      saving.current = false;
      stopTrackingAndReload(persisted);
      return;
    }
    const persisted = saveConsent(choices);
    setMemoryOnly(!persisted);
    setEditing(false);
    setDetails(false);
  }

  return <>
    {memoryOnly && <p role="status" className="consent-notice">{copy.memory}</p>}
    <dialog ref={dialog} className="consent-dialog" aria-labelledby="consent-title" aria-describedby="consent-intro"
      onCancel={event => { event.preventDefault(); if (record) setEditing(false); }}>
      <div className="consent-content">
        <h2 id="consent-title">{details ? copy.settings : copy.title}</h2>
        <p id="consent-intro">{copy.intro}</p>
        {details && <div className="consent-options">
          <div className="consent-option"><div><strong>{copy.necessary}</strong><p>{copy.necessaryText}</p></div><span className="consent-always">{copy.always}</span></div>
          {(['analytics', 'marketing'] as const).map(category => <label key={category} className="consent-option">
            <span><strong>{copy[category]}</strong><span className="consent-description" id={`consent-${category}`}>{copy[`${category}Text`]}</span></span>
            <input type="checkbox" checked={draft[category]} aria-describedby={`consent-${category}`} onChange={event => setDraft(current => ({ ...current, [category]: event.target.checked }))} />
          </label>)}
          <p className="consent-warning">{copy.warning}</p>
        </div>}
        <div className="consent-actions">
          <button type="button" onClick={() => choose({ analytics: true, marketing: true })}>{copy.accept}</button>
          <button type="button" onClick={() => choose(denied)}>{copy.reject}</button>
          {details
            ? <button type="button" onClick={() => choose(draft)}>{copy.save}</button>
            : <button type="button" onClick={() => { setDraft(record ?? denied); setDetails(true); }}>{copy.configure}</button>}
        </div>
        <p className="consent-detail">{copy.detail}</p>
        <div className="consent-links">
          <a href={privacyPath} target="_blank" rel="noopener noreferrer">{copy.privacy}</a>
          <a href={cookiesPath} target="_blank" rel="noopener noreferrer">{copy.policy}</a>
          {record && <button type="button" onClick={() => setEditing(false)}>{copy.close}</button>}
          {!record && details && <button type="button" onClick={() => setDetails(false)}>{copy.back}</button>}
        </div>
      </div>
    </dialog>
  </>;
}
