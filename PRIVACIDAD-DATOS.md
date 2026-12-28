# Registro de datos personales: Autonivelante Chile

**Actualizado:** 28-12-2026 · **Responsable:** Autonivelante Chile (razón social y RUT pendientes) · **Encargado:** Guwo Studio, solo por el sitio web

Borrador técnico. Las bases de licitud y los plazos los confirma el cliente con su abogado. La Ley 21.719 rige desde el 15-10-2027; hasta entonces, la Ley 19.628 en su texto actual.

| Tratamiento | Datos | De quién | Para qué | Base propuesta | Quién los recibe | País | Conservación | Dónde se guarda | Cómo se borra |
|---|---|---|---|---|---|---|---|---|---|
| Formulario de contacto | Nombre, teléfono, correo, mensaje y productos del carrito | Personas que cotizan | Responder y cotizar | Consentimiento y medidas precontractuales | El cliente y EmailJS | Estados Unidos (servidores de EmailJS) | **Por acordar** | Correo del cliente; EmailJS guarda registros de cada envío | A mano en el correo; en EmailJS, desde su panel |
| WhatsApp y teléfono | Número y conversación | Personas que cotizan | Responder y coordinar | Medidas precontractuales | El cliente y Meta | Estados Unidos | **Por acordar** | Teléfonos del cliente | A mano |
| Mapa de contacto | Dirección IP y navegador | Quien abre la página de contacto | Mostrar la ubicación | Por confirmar con el abogado | Google | Estados Unidos | Según Google | No lo guarda el sitio | No aplica |
| Registros del alojamiento | Dirección IP y datos técnicos | Visitantes | Funcionamiento y seguridad | Interés legítimo | Vercel | Estados Unidos | Según Vercel | Vercel | No aplica |

El sitio no tiene base de datos en uso ni instala cookies propias. El carrito se guarda en el navegador (`localStorage`, clave `cart`), sin datos personales.

## La compra en línea no trata datos hoy

El formulario de `/checkout` pide nombre, correo, teléfono y dirección, pero nada se envía ni se guarda: el pago falla antes, porque la página no carga el proveedor de Stripe (comprobado el 28-12-2026 en el sitio publicado). La política lo dice así. **Antes de habilitarla:**

- [ ] Actualizar `/privacidad` y esta tabla con Stripe, los pedidos y su plazo.
- [ ] No guardar pedidos en Firebase con las funciones actuales de `src/lib/api.ts`: escriben y leen `orders` desde el navegador, sin autenticación.
- [ ] Definir el borrado programado de los pedidos.

## Antes de activar Google Analytics

`NEXT_PUBLIC_GA_MEASUREMENT_ID` está vacío, así que hoy no se carga. Al ponerlo, el código actual lo carga sin pedir permiso: hace falta primero un control de consentimiento y actualizar la política.

## Solicitudes de personas

| Llegó | Qué pidió | Acuse enviado | Fecha límite | Respondida | Resultado |
|---|---|---|---|---|---|

Desde el 15-10-2027: 30 días corridos, y 2 días hábiles si piden bloqueo temporal. No anotar aquí nombres ni correos: usar un identificador.

## Si hay una filtración

1. Contener y conservar los registros.
2. Avisar al cliente, que es el responsable: [nombre y teléfono, fuera del repositorio].
3. Anotar qué datos, de cuántas personas, desde cuándo y qué se hizo.
4. El cliente reporta a la Agencia, sin dilaciones indebidas, si hay riesgo razonable para las personas. También a los afectados si son datos sensibles, de menores de 14 años o de obligaciones económicas.

## Pendientes

- [ ] Razón social, RUT, representante legal y correo de contacto (`src/config/legal.ts`)
- [ ] Plazo de conservación, confirmado por el cliente (`retencionMeses`)
- [ ] Contrato de encargo firmado
- [ ] Revisión de un abogado
