import type { Metadata } from 'next';
import FirmLogo from '@/app/components/firm-logo';
import SiteFooter from '@/app/components/site-footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { firm } from '@/lib/content';
import { services } from '@/lib/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return { title: service.seoTitle, description: service.description };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  const related = service.related.map((slug) => services.find((item) => item.slug === slug)).filter((item) => item !== undefined);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      <a className="skip-link" href="#servicio">Saltar al servicio</a>
      <header className="service-masthead">
        <div className="brand-lockup"><FirmLogo /></div>
      </header>
      <main id="servicio">
        <div className="profile-hero">
          <div className="service-intro">
            <h1>{service.title}</h1>
            <p>{service.introduction}</p>
          </div>
        </div>
        <div className="profile-body">
          {service.sections.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
          <section className="service-faq">
            <h2>Preguntas frecuentes</h2>
            {service.faqs.map(([question, answer]) => (
              <div className="service-faq-item" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </section>
          <section className="service-contact">
            <p>
              Cada finca tiene su historia. {service.contactLead} llámenos al{' '}
              <a href={`tel:+34${firm.phone.replaceAll(' ', '')}`}>(+34) {firm.phone}</a> o escríbanos a{' '}
              <a href={`mailto:${firm.email}`}>{firm.email}</a> y le daremos una primera valoración.
            </p>
          </section>
          <nav className="service-related" aria-label="Especialidades relacionadas">
            <h2>Especialidades relacionadas</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}><Link href={`/${item.slug}`}>{item.title}</Link></li>
              ))}
            </ul>
          </nav>
          <Link className="service-back" href="/#especialidades">Volver</Link>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <SiteFooter />
    </>
  );
}
