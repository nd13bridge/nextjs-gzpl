import type { Metadata } from 'next';
import Link from 'next/link';
import { firm } from '@/lib/content';
import SiteFooter from '@/app/components/site-footer';

export const metadata: Metadata = {
  title: `Política de privacidad | ${firm.name}`,
  description: `Información sobre el tratamiento de datos personales en la web de ${firm.name}: responsable, finalidades, conservación y derechos.`,
};

export default function PrivacyPolicy() {
  return (
    <>
      <main className="legal-page">
        <Link href="/">← Volver a {firm.name}</Link>
        <h1>Política de privacidad</h1>
        <p className="legal-draft">Borrador pendiente de validar por el despacho. Faltan el titular y el NIF. Última actualización: 18 de diciembre de 2026.</p>

        <section aria-labelledby="responsable">
          <h2 id="responsable">1. Responsable del tratamiento</h2>
          <dl>
            <dt>Responsable</dt><dd>{firm.name} (titular y NIF pendientes de confirmar)</dd>
            <dt>Domicilio</dt><dd>{firm.address.streetAddress}, {firm.address.postalCode} {firm.address.locality} ({firm.address.region})</dd>
            <dt>Correo electrónico</dt><dd>{firm.email}</dd>
            <dt>Teléfono</dt><dd>(+34) {firm.phone}</dd>
          </dl>
        </section>

        <section aria-labelledby="datos">
          <h2 id="datos">2. Qué datos tratamos</h2>
          <ul>
            <li>Los que nos facilita en el formulario de contacto, por correo o por teléfono: nombre, correo electrónico, teléfono y el contenido de su consulta.</li>
            <li>Si acepta las cookies opcionales, datos de navegación como identificadores de cookies, dirección IP, tipo de dispositivo y navegador y páginas visitadas. Más detalle en la <Link href="/politica-de-cookies">política de cookies</Link>.</li>
          </ul>
          <p>Le rogamos que en el primer contacto no incluya más datos de los necesarios para describir su asunto.</p>
        </section>

        <section aria-labelledby="finalidades">
          <h2 id="finalidades">3. Finalidades y base jurídica</h2>
          <ul>
            <li><strong>Atender su consulta</strong> y, en su caso, preparar un presupuesto o encargo profesional. Base jurídica: su consentimiento y la aplicación de medidas precontractuales a petición suya.</li>
            <li><strong>Prestar los servicios jurídicos</strong> que contrate y cumplir las obligaciones legales, fiscales y deontológicas del despacho. Base jurídica: la ejecución del contrato y el cumplimiento de obligaciones legales.</li>
            <li><strong>Medir el uso de la web y la eficacia de la publicidad</strong>, solo si acepta las cookies correspondientes. Base jurídica: su consentimiento.</li>
          </ul>
          <p>No tomamos decisiones automatizadas ni elaboramos perfiles con los datos de las consultas.</p>
        </section>

        <section aria-labelledby="conservacion">
          <h2 id="conservacion">4. Conservación</h2>
          <p>Los datos de una consulta que no da lugar a un encargo se conservan el tiempo necesario para atenderla y, después, durante un máximo de un año. Si se formaliza un encargo, se conservan mientras dure la relación profesional y, después, durante los plazos de prescripción de las responsabilidades legales que correspondan. Los datos de cookies se conservan durante los plazos indicados en la política de cookies.</p>
        </section>

        <section aria-labelledby="destinatarios">
          <h2 id="destinatarios">5. Destinatarios</h2>
          <p>No cedemos datos a terceros salvo obligación legal o cuando sea necesario para la defensa de sus intereses en el encargo (por ejemplo, ante juzgados, registros, notarías o el Catastro). Contamos con proveedores que tratan datos por cuenta del despacho como encargados del tratamiento:</p>
          <ul>
            <li>Vercel Inc.: alojamiento de la web.</li>
            <li>Resend: envío por correo electrónico de los mensajes del formulario de contacto.</li>
            <li>Google: Google Tag Manager y, si las acepta, herramientas de analítica y publicidad.</li>
          </ul>
          <p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, incluidos Estados Unidos. En esos casos las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión Europea.</p>
        </section>

        <section aria-labelledby="derechos">
          <h2 id="derechos">6. Sus derechos</h2>
          <p>Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar su consentimiento en cualquier momento, escribiendo a <a href={`mailto:${firm.email}`}>{firm.email}</a> o por correo postal a la dirección indicada. Si lo considera necesario, puede presentar una reclamación ante la <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>.</p>
        </section>

        <section aria-labelledby="seguridad">
          <h2 id="seguridad">7. Seguridad y secreto profesional</h2>
          <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger sus datos frente a pérdida, alteración o acceso no autorizado. La información que nos confíe está además protegida por el secreto profesional de la abogacía.</p>
        </section>

        <section aria-labelledby="cambios">
          <h2 id="cambios">8. Cambios en esta política</h2>
          <p>Podemos actualizar esta política para adaptarla a cambios normativos o en los servicios de la web. La versión vigente es siempre la publicada en esta página.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
