import type { Metadata } from 'next';
import SiteFooter from '@/app/components/site-footer';
import { notFound } from 'next/navigation';
import { services } from '@/lib/services';
import { jsonLd, serviceSchema } from '@/lib/schema';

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

  return (
    <>
      <a className="skip-link" href="#servicio">Saltar al servicio</a>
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
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema(service))} />
      <SiteFooter />
    </>
  );
}
