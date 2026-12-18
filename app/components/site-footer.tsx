import FirmLogo from './firm-logo';
import Link from 'next/link';
import { firm } from '@/lib/content';
import CookieSettingsButton from './consent/settings-button';

const legalLinks = [
  { label: 'Aviso Legal', href: '/aviso-legal' },
  { label: 'Política de privacidad', href: '/politica-de-privacidad' },
  { label: 'Política de cookies', href: '/politica-de-cookies' },
];

export default function SiteFooter() {
  const { address } = firm;

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <p className="footer-brand brand-lockup">
            <FirmLogo />
          </p>
        </div>

        <address className="footer-address">
          <p>
            {address.streetAddress}
            <br />
            {address.postalCode} {address.locality} ({address.region})
          </p>
        </address>

        <div className="footer-contact">
          <a className="footer-link-animated" href={`tel:+34${firm.phone.replaceAll(' ', '')}`}>(+34) {firm.phone}</a>
          <a className="footer-link-animated" href={`mailto:${firm.email}`}>{firm.email}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">© {new Date().getFullYear()} {firm.name}. Todos los derechos reservados.</p>
        <nav aria-label="Enlaces legales" className="footer-legal">
          <ul>
            {legalLinks.map(({ label, href }) => (
              <li key={href}>
                <Link className="footer-link-animated" href={href}>{label}</Link>
              </li>
            ))}
            <li><CookieSettingsButton className="footer-link-animated footer-cookie-button" /></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
