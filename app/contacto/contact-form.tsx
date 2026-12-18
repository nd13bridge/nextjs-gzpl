'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { firm } from '@/lib/content';
import { sendContact, type ContactState } from './actions';

const initialState: ContactState = { status: 'idle', message: '' };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  if (state.status === 'sent') {
    return <p className="contact-form-status" role="status">{state.message}</p>;
  }

  return (
    <form className="contact-form" action={formAction}>
      <div className="contact-field">
        <label htmlFor="contact-name">Nombre</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120} defaultValue={state.fields?.name} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={state.fields?.email} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-phone">Teléfono <span>(opcional)</span></label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={state.fields?.phone} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">Mensaje</label>
        <textarea id="contact-message" name="message" rows={6} required maxLength={5000} defaultValue={state.fields?.message} />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">No rellene este campo</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-privacy">
        <p>
          <strong>Protección de datos.</strong> Responsable: {firm.name}. Finalidad: atender su consulta. Legitimación: su consentimiento.
          No se cederán datos a terceros salvo obligación legal; el envío se gestiona a través de un proveedor de correo.
          Puede ejercer sus derechos de acceso, rectificación, supresión y demás escribiendo a {firm.email}.
          Más información en la <Link href="/politica-de-privacidad">política de privacidad</Link>.
        </p>
        <label className="contact-check">
          <input type="checkbox" name="privacy" required />
          <span>He leído y acepto la información sobre protección de datos.</span>
        </label>
      </div>
      {state.status === 'error' && <p className="contact-form-error" role="alert">{state.message}</p>}
      <button className="service-back contact-submit" type="submit" disabled={pending}>
        {pending ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
