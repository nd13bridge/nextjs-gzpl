import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '@/app/components/site-footer';
import { firm } from '@/lib/content';

export const metadata: Metadata = {
  title: `El despacho | ${firm.name}`,
  description: 'Despacho especializado en derecho registral e inmobiliario con sede en Benidorm (Alicante). Asuntos ante Registros, Catastro y juzgados de toda España.',
};

export default function FirmPage() {
  const [introduction, ...paragraphs] = firm.presentation;

  return (
    <>
      <a className="skip-link" href="#despacho">Saltar al contenido</a>
      <main id="despacho">
        <div className="profile-hero">
          <div className="service-intro">
            <h1>El despacho</h1>
            <p>{introduction}</p>
          </div>
        </div>
        <div className="profile-body">
          <section>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className="service-contact">
            <p>
              Si quiere que estudiemos su caso, <Link href="/contacto">escríbanos desde la página de contacto</Link> o llámenos al{' '}
              <a href={`tel:+34${firm.phone.replaceAll(' ', '')}`}>(+34) {firm.phone}</a>.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
