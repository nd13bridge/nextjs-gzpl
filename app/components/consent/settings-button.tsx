'use client';

import { openConsentSettings } from '@/lib/consent';
import { consentCopy } from './copy';

export default function CookieSettingsButton({ className }: { className?: string }) {
  return <button type="button" onClick={openConsentSettings} className={className}>{consentCopy.settings}</button>;
}
