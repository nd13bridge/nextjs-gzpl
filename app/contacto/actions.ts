'use server';

import { firm } from '@/lib/content';

export type ContactState = { status: 'idle' | 'sent' | 'error'; message: string; fields?: Record<string, string> };

const limits = { name: 120, email: 200, phone: 40, message: 5000 };

export async function sendContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: keyof typeof limits) => String(formData.get(key) ?? '').trim().slice(0, limits[key]);
  const fields = { name: read('name'), email: read('email'), phone: read('phone'), message: read('message') };

  // Campo trampa: los humanos no lo ven; si viene relleno, es un bot.
  if (String(formData.get('website') ?? '') !== '') return { status: 'sent', message: 'Gracias. Hemos recibido su mensaje.' };

  if (!fields.name || !fields.email || !fields.message) {
    return { status: 'error', message: 'Indique su nombre, su email y el mensaje.', fields };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return { status: 'error', message: 'Revise el email: no parece válido.', fields };
  }
  if (formData.get('privacy') !== 'on') {
    return { status: 'error', message: 'Para enviar el mensaje debe aceptar la información sobre protección de datos.', fields };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const fallback = `Ahora mismo no podemos enviar el formulario. Llámenos al (+34) ${firm.phone} o escríbanos a ${firm.email}.`;
  if (!apiKey || !from) return { status: 'error', message: fallback, fields };

  const text = [
    `Nombre: ${fields.name}`,
    `Email: ${fields.email}`,
    `Teléfono: ${fields.phone || '—'}`,
    '',
    fields.message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || firm.email],
        reply_to: fields.email,
        subject: `Consulta web: ${fields.name}`.slice(0, 150),
        text,
      }),
    });
    if (!response.ok) return { status: 'error', message: fallback, fields };
  } catch {
    return { status: 'error', message: fallback, fields };
  }

  return { status: 'sent', message: 'Gracias. Hemos recibido su mensaje y le responderemos lo antes posible.' };
}
