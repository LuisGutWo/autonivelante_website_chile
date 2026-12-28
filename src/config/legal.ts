/*
 * Datos que la página /privacidad afirma, en un solo lugar.
 *
 * Los `null` son datos que el cliente todavía no confirma. La página los omite
 * en vez de inventarlos. Al completarlos, cambia también PRIVACIDAD_REVISADA.
 */
export const LEGAL = {
  nombre: "Autonivelante Chile",
  razonSocial: null as string | null,
  rut: null as string | null,
  representante: null as string | null,
  correo: null as string | null,
  /** Meses que se guardan los mensajes desde el último contacto. */
  retencionMeses: null as number | null,
  direccion: "Av. La Dehesa 1822, oficina 430, Lo Barnechea, Región Metropolitana",
  telefonos: [
    { texto: "+56 9 7528 0836", href: "tel:+56975280836" },
    { texto: "+56 9 7144 7333", href: "tel:+56971447333" },
  ],
};

/** Se mueve cada vez que cambia lo que el sitio hace con los datos. */
export const PRIVACIDAD_REVISADA = "2026-12-28";
export const PRIVACIDAD_VERSION = "1.0";
