import type { Metadata } from 'next';
import SiteFooter from '@/app/components/site-footer';
import { firm } from '@/lib/content';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: `Contacto | ${firm.name}`,
  description: `Contacte con ${firm.name}: teléfono, email, dirección en Benidorm (Alicante) y formulario de consulta. Atendemos asuntos de toda España.`,
};

const time = (value: string) => value.replace(/^0/, '');

export default function ContactPage() {
  const hours = firm.openingHours.map(([open, close]) => `de ${time(open)} a ${time(close)}`).join(' y ');
  const { streetAddress, postalCode, locality, region } = firm.address;

  return (
    <>
      <a className="skip-link" href="#contacto">Saltar al contenido</a>
      <main id="contacto">
        <div className="profile-hero">
          <div className="service-intro">
            <h1>Contacto</h1>
            <p>Cuéntenos su caso. Le responderemos con una primera valoración y le diremos qué documentación necesitamos para estudiarlo, esté donde esté la finca.</p>
          </div>
        </div>
        <div className="contact-layout">
          <section className="contact-form-section" aria-labelledby="contact-form-heading">
            <h2 id="contact-form-heading">Envíenos un mensaje</h2>
            <ContactForm />
          </section>
          <section className="contact-details" aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Datos de contacto</h2>
            <dl>
              <dt>Teléfono</dt>
              <dd><a href={`tel:+34${firm.phone.replaceAll(' ', '')}`}>(+34) {firm.phone}</a></dd>
              <dt>Email</dt>
              <dd><a href={`mailto:${firm.email}`}>{firm.email}</a></dd>
              <dt>Dirección</dt>
              <dd>{streetAddress}<br />{postalCode} {locality} ({region})</dd>
              <dt>Horario</dt>
              <dd>Lunes a viernes, {hours}</dd>
            </dl>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
