import type { Metadata } from "next";
import type { ReactNode } from "react";
import Layout from "../../src/components/layout/Layout";
import {
  LEGAL,
  PRIVACIDAD_REVISADA,
  PRIVACIDAD_VERSION,
} from "../../src/config/legal";
import styles from "./privacidad.module.css";

/*
 * Esta política describe lo que el sitio hace hoy, comprobado en el código.
 * Si se habilita el pago en línea, Google Analytics o se vuelve a guardar
 * pedidos en una base de datos, hay que actualizarla en el mismo cambio, junto
 * con PRIVACIDAD-DATOS.md.
 */
export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos personales recoge el sitio de Autonivelante Chile, para qué se usan, quién los recibe y cómo pedir que se corrijan o se borren.",
  alternates: { canonical: "/privacidad" },
};

const PROVEEDORES = [
  {
    nombre: "EmailJS",
    funcion: "Lleva el mensaje del formulario de contacto hasta nuestro correo.",
    lugar: "Estados Unidos",
  },
  {
    nombre: "Vercel",
    funcion:
      "Aloja el sitio. Sus registros técnicos incluyen la dirección IP de cada visita.",
    lugar: "Estados Unidos",
  },
  {
    nombre: "Google Maps",
    funcion:
      "Muestra el mapa de la página de contacto. Al cargarlo, Google recibe tu dirección IP y datos de tu navegador.",
    lugar: "Estados Unidos",
  },
  {
    nombre: "WhatsApp (Meta)",
    funcion: "Solo si decides escribirnos por ahí: recibe tu número y la conversación.",
    lugar: "Estados Unidos",
  },
];

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className={styles.seccion}>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

function Canales() {
  return (
    <>
      {LEGAL.correo && (
        <>
          al correo <a href={`mailto:${LEGAL.correo}`}>{LEGAL.correo}</a>,{" "}
        </>
      )}
      por teléfono o WhatsApp al{" "}
      <a href={LEGAL.telefonos[0].href}>{LEGAL.telefonos[0].texto}</a> o al{" "}
      <a href={LEGAL.telefonos[1].href}>{LEGAL.telefonos[1].texto}</a>, o en
      nuestra oficina
    </>
  );
}

export default function PrivacidadPage() {
  const revisada = new Date(`${PRIVACIDAD_REVISADA}T12:00:00Z`).toLocaleDateString(
    "es-CL",
    { day: "numeric", month: "long", year: "numeric", timeZone: "America/Santiago" },
  );

  return (
    <Layout headerStyle={2} footerStyle={1}>
      <article className={styles.documento}>
        <header>
          <h1>Política de privacidad</h1>
          <p className={styles.version}>
            Versión {PRIVACIDAD_VERSION}, revisada el {revisada}
          </p>
          <p className={styles.entrada}>
            Usamos tus datos para responderte y cotizar. No los vendemos ni los
            usamos para publicidad.
          </p>
        </header>

        <Seccion titulo="Quién es responsable de tus datos">
          <p>
            {LEGAL.razonSocial ?? LEGAL.nombre}
            {LEGAL.rut && <>, RUT {LEGAL.rut}</>}, con domicilio en{" "}
            {LEGAL.direccion}, Chile.
            {LEGAL.representante && (
              <> Su representante legal es {LEGAL.representante}.</>
            )}
          </p>
          <p>
            Para cualquier consulta sobre tus datos, contáctanos <Canales />.
          </p>
        </Seccion>

        <Seccion titulo="Qué datos recogemos">
          <ul>
            <li>
              <strong>Formulario de contacto:</strong> nombre, teléfono, correo,
              tu mensaje y los productos que tengas en el carrito.
            </li>
            <li>
              <strong>Formulario de compra:</strong> el pago en línea todavía no
              está habilitado. Lo que escribas ahí no se envía ni se guarda. Para
              comprar, escríbenos.
            </li>
            <li>
              <strong>WhatsApp o teléfono:</strong> tu número y lo que nos
              cuentes, si eliges contactarnos así.
            </li>
            <li>
              <strong>Registros técnicos:</strong> dirección IP, fecha y tipo de
              navegador. Los genera el servicio que aloja el sitio, para que
              funcione y para protegerlo.
            </li>
          </ul>
          <p>
            Los datos de contacto nos los entregas tú; no los compramos ni los
            sacamos de otras fuentes. No pedimos datos sensibles, como los de
            salud, y no tomamos decisiones automáticas sobre las personas.
          </p>
        </Seccion>

        <Seccion titulo="Para qué los usamos y por qué podemos hacerlo">
          <p>
            Para responder tu consulta, preparar tu cotización y coordinar el
            trabajo si lo contratas. Lo hacemos porque tú nos lo pides al
            escribirnos y porque es necesario para cotizar. No te enviaremos
            promociones por habernos escrito.
          </p>
          <p>
            Los registros técnicos se usan para mantener el sitio funcionando y
            seguro, que es un interés legítimo nuestro.
          </p>
        </Seccion>

        <Seccion titulo="Cuánto tiempo los guardamos">
          {LEGAL.retencionMeses ? (
            <p>
              Guardamos los mensajes {LEGAL.retencionMeses} meses desde nuestro
              último contacto contigo y después los borramos.
            </p>
          ) : (
            <p>
              Guardamos los mensajes mientras sirvan para responderte y hacer
              seguimiento de tu cotización. Puedes pedir que los borremos antes.
            </p>
          )}
          <p>
            Si contratas un trabajo, conservamos los datos de esa venta durante
            los plazos que exigen las normas tributarias y contables.
          </p>
        </Seccion>

        <Seccion titulo="Quién más los recibe">
          <p>
            Estos proveedores hacen funcionar el sitio. Operan fuera de Chile, así
            que al usarlo tus datos pueden salir del país.
          </p>
          <dl className={styles.proveedores}>
            {PROVEEDORES.map((p) => (
              <div key={p.nombre}>
                <dt>{p.nombre}</dt>
                <dd>
                  {p.funcion} <span>{p.lugar}.</span>
                </dd>
              </div>
            ))}
          </dl>
        </Seccion>

        <Seccion titulo="Cookies y datos en tu navegador">
          <p>
            Este sitio no instala cookies propias, ni de publicidad ni de
            medición. Los productos de tu carrito se guardan en tu navegador para
            que no los pierdas; puedes borrarlos vaciando el carrito.
          </p>
          <p>
            El mapa de la página de contacto es de Google y se rige por la{" "}
            <a
              href="https://policies.google.com/privacy?hl=es-419"
              target="_blank"
              rel="noopener noreferrer"
            >
              política de privacidad de Google
            </a>
            .
          </p>
        </Seccion>

        <Seccion titulo="Tus derechos">
          <p>Puedes pedirnos, sin costo:</p>
          <ul>
            <li>saber qué datos tuyos tenemos y recibir una copia;</li>
            <li>corregir lo que esté equivocado o incompleto;</li>
            <li>borrarlos;</li>
            <li>dejar de usarlos, por un tiempo o del todo;</li>
            <li>recibirlos en un formato que puedas llevar a otra parte;</li>
            <li>retirar tu consentimiento, sin que eso afecte lo ya hecho.</li>
          </ul>
          <p>
            Pídelo <Canales />. Te responderemos dentro del plazo que fija la
            ley. Podemos pedirte que confirmes que eres tú, sin solicitar más
            datos de los necesarios.
          </p>
          <p>
            Hoy se aplica la Ley 19.628. Desde el 15 de octubre de 2027 rige su
            reforma, la Ley 21.719, y podrás reclamar ante la Agencia de
            Protección de Datos Personales si no te respondemos como corresponde.
          </p>
        </Seccion>

        <Seccion titulo="Cómo los protegemos">
          <p>
            El sitio funciona con conexión cifrada (HTTPS) y no guarda tus
            mensajes en una base de datos propia: llegan a nuestro correo. Si una
            filtración pusiera en riesgo tus datos, avisaremos a quien corresponda
            según la ley.
          </p>
        </Seccion>

        <Seccion titulo="Cambios en esta política">
          <p>
            Si cambia lo que hacemos con tus datos, actualizaremos esta página, su
            versión y su fecha.
          </p>
        </Seccion>
      </article>
    </Layout>
  );
}
