import type { Metadata } from 'next';
import Link from 'next/link';
import { firm } from '@/lib/content';
import SiteFooter from '@/app/components/site-footer';
import CookieSettingsButton from '@/app/components/consent/settings-button';

export const metadata: Metadata = {
  title: `Política de cookies | ${firm.name}`,
  description: `Información sobre las cookies que utiliza la web de ${firm.name}, sus finalidades y cómo gestionarlas o retirar el consentimiento.`,
};

export default function CookiesPolicy() {
  return (
    <>
      <main className="legal-page">
        <Link href="/">← Volver a {firm.name}</Link>
        <h1>Política de cookies</h1>
        <p className="legal-draft">Borrador pendiente de validar por el despacho. Última actualización: 18 de diciembre de 2026.</p>

        <section aria-labelledby="que-son">
          <h2 id="que-son">1. Qué son las cookies</h2>
          <p>Las cookies son pequeños archivos que una web guarda en el dispositivo de quien la visita (ordenador, móvil o tableta). Tecnologías parecidas, como el almacenamiento local del navegador, cumplen funciones similares. Esta política explica cuáles utiliza esta web, para qué y cómo puede gestionarlas, conforme al artículo 22.2 de la <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a22">Ley 34/2002 (LSSI)</a>.</p>
        </section>

        <section aria-labelledby="tipos">
          <h2 id="tipos">2. Cookies que utilizamos</h2>
          <p><strong>Necesarias.</strong> Sirven para que la web funcione y para recordar su decisión sobre cookies. No requieren consentimiento.</p>
          <p><strong>Analítica (opcional).</strong> Permiten medir de forma estadística las visitas y el uso de la web para mejorarla.</p>
          <p><strong>Publicidad (opcional).</strong> Permiten medir la eficacia de campañas publicitarias de Google y, en su caso, mostrar publicidad personalizada.</p>
          <p>Las herramientas de analítica y publicidad se gestionan mediante Google Tag Manager (contenedor {`GTM-W28JVHRJ`}), que solo se carga si acepta alguna de esas finalidades. Google Tag Manager no instala cookies por sí mismo; las instalan las etiquetas que se activen dentro de él según su elección.</p>
          <div className="legal-table">
            <table>
              <thead>
                <tr><th>Nombre</th><th>Titular</th><th>Finalidad</th><th>Duración</th></tr>
              </thead>
              <tbody>
                <tr><td>portillolaguna.consent (almacenamiento local)</td><td>Propia</td><td>Necesaria: guarda las finalidades aceptadas o rechazadas y la fecha, sin identificar a la persona</td><td>6 meses</td></tr>
                <tr><td>_ga, _ga_*</td><td>Google</td><td>Analítica: distinguir visitas y medir el uso de la web (Google Analytics)</td><td>Hasta 2 años</td></tr>
                <tr><td>_gcl_*</td><td>Google</td><td>Publicidad: atribuir conversiones a campañas (Google Ads)</td><td>90 días</td></tr>
              </tbody>
            </table>
          </div>
          <p>Las cookies concretas dependen de las etiquetas activas en cada momento. Antes de activar nuevos proveedores se actualizará esta tabla.</p>
        </section>

        <section aria-labelledby="base">
          <h2 id="base">3. Base legal</h2>
          <p>Las cookies necesarias se utilizan por ser imprescindibles para prestar el servicio. Las de analítica y publicidad solo se utilizan con su consentimiento, que puede dar, rechazar o elegir por finalidad en el aviso que aparece al entrar en la web. Rechazarlas no impide navegar ni enviar una consulta.</p>
        </section>

        <section aria-labelledby="gestion">
          <h2 id="gestion">4. Cómo gestionar o retirar el consentimiento</h2>
          <p>Puede cambiar su elección en cualquier momento desde <CookieSettingsButton className="legal-inline-button" />, también disponible al pie de cada página. Al retirar el consentimiento, la página se recarga y se eliminan las cookies de esos proveedores a las que la web tiene acceso; no es posible borrar desde aquí cookies de otros dominios ni datos ya enviados.</p>
          <p>También puede bloquear o borrar las cookies desde la configuración de su navegador: <a href="https://support.google.com/chrome/answer/95647">Google Chrome</a>, <a href="https://support.mozilla.org/es/kb/Borrar%20cookies">Mozilla Firefox</a>, <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac">Safari</a> y <a href="https://support.microsoft.com/es-es/microsoft-edge">Microsoft Edge</a>.</p>
        </section>

        <section aria-labelledby="terceros">
          <h2 id="terceros">5. Terceros y transferencias internacionales</h2>
          <p>Si acepta las cookies opcionales, Google recibe los datos de navegación correspondientes (identificadores de cookies, dirección IP e información del navegador). Su tratamiento puede implicar transferencias fuera del Espacio Económico Europeo, incluidos Estados Unidos, con las garantías que publica Google. Más información en la <a href="https://policies.google.com/privacy?hl=es">política de privacidad de Google</a> y en <a href="https://policies.google.com/technologies/cookies?hl=es">cómo utiliza Google las cookies</a>.</p>
        </section>

        <section aria-labelledby="cambios">
          <h2 id="cambios">6. Cambios en esta política</h2>
          <p>Esta política puede actualizarse cuando cambien las herramientas utilizadas o la normativa. Si los cambios afectan a las finalidades, se le volverá a pedir el consentimiento. Para más información sobre el tratamiento de sus datos, consulte la <Link href="/politica-de-privacidad">política de privacidad</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
