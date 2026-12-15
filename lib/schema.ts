// Datos estructurados (JSON-LD, schema.org) del despacho.
import { firm, professionals } from '@/lib/content';
import { portraits } from '@/lib/portraits';
import { services } from '@/lib/services';

type Service = (typeof services)[number];

const absolute = (path: string) => new URL(path, firm.url).toString();

const ids = {
  website: absolute('/#website'),
  firm: absolute('/#despacho'),
  person: (id: string) => absolute(`/#${id}`),
};

const bar = { '@type': 'Organization', name: 'Ilustre Colegio de la Abogacía de Alicante', alternateName: 'ICALI', url: 'https://www.icali.es' };

export function siteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: absolute('/'),
        name: firm.name,
        inLanguage: 'es',
        publisher: { '@id': ids.firm },
      },
      {
        '@type': 'LegalService',
        '@id': ids.firm,
        name: firm.name,
        url: absolute('/'),
        description: firm.description,
        logo: absolute('/images/pilares-symbol.svg'),
        image: absolute('/images/columnas-travertino.webp'),
        telephone: `+34 ${firm.phone}`,
        email: firm.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: firm.address.streetAddress,
          postalCode: firm.address.postalCode,
          addressLocality: firm.address.locality,
          addressRegion: firm.address.region,
          addressCountry: 'ES',
        },
        openingHoursSpecification: firm.openingHours.map(([opens, closes]) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens,
          closes,
        })),
        areaServed: { '@type': 'Country', name: 'España' },
        knowsAbout: services.map(({ title }) => title),
        employee: professionals.map(({ id }) => ({ '@id': ids.person(id) })),
      },
      ...professionals.map((person) => ({
        '@type': 'Person',
        '@id': ids.person(person.id),
        name: person.name,
        jobTitle: person.jobTitle,
        ...(portraits[person.id].publicPath ? { image: absolute(portraits[person.id].publicPath) } : {}),
        worksFor: { '@id': ids.firm },
        memberOf: bar,
        identifier: { '@type': 'PropertyValue', propertyID: 'Número de colegiado (ICALI)', value: person.barNumber },
      })),
    ],
  };
}

export function serviceSchema(service: Service) {
  const url = absolute(`/${service.slug}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: service.title,
        description: service.description,
        url,
        serviceType: service.title,
        provider: { '@id': ids.firm },
        areaServed: { '@type': 'Country', name: 'España' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: absolute('/') },
          { '@type': 'ListItem', position: 2, name: service.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#preguntas`,
        url,
        mainEntity: service.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
