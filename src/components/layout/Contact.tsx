"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Button, Col, Container, Image, Row, Form } from "react-bootstrap";
import { useAppSelector } from "../../hooks/useRedux";
import { buildWhatsAppUrl } from "../elements/WhatsAppButton";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { formatPrice } from "../../config/formatPrice";
import { logger, LogCategory } from "../../lib/logger";
import { trackContactClick } from "../../lib/analytics";
import AvisoPrivacidad from "../common/AvisoPrivacidad/AvisoPrivacidad";
import {
  arrowRightSvg,
  clockSvg,
  addressSvg,
  phoneSvg,
  facebookSvg,
  instagramSvg,
} from "../../lib/icons";

/*
 * `titulo` existe porque este componente vive en dos sitios con jerarquías
 * distintas: en la portada es una sección más —y ahí el h1 ya lo tiene el
 * banner— mientras que en /contact-page es el título de la página. Una página
 * con dos h1 confunde a un lector de pantalla tanto como una sin ninguno.
 */
interface ContactProps {
  titulo?: "h1" | "h2";
}

const armarRespaldo = (formulario: HTMLFormElement): string => {
  const datos = new FormData(formulario);
  const campo = (nombre: string) => String(datos.get(nombre) ?? "").trim();

  return buildWhatsAppUrl(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    [
      `Hola, soy ${campo("user_name")}.`,
      campo("user_message"),
      `Productos: ${campo("message")}`,
      `Teléfono: ${campo("user_phone")}`,
      `Correo: ${campo("user_email")}`,
    ].join("\n"),
  );
};

export default function Contact({
  titulo: Titulo = "h2",
}: ContactProps = {}): React.ReactElement {
  const form = useRef<HTMLFormElement | null>(null);
  const cart = useAppSelector((state) => state.cart);
  const [enviando, setEnviando] = useState(false);
  // Enlace a WhatsApp con lo ya escrito. Solo existe si el envío falló: así
  // la persona no pierde su mensaje ni el cliente la cotización.
  const [respaldo, setRespaldo] = useState<string | null>(null);

  const selectedProductsMessage = useMemo(() => {
    if (!cart.length) {
      return "Sin productos seleccionados";
    }

    return cart
      .map(
        (cartItem) =>
          `${cartItem.qty} - ${cartItem.title} - (${formatPrice(cartItem.price)}) = ${formatPrice(cartItem.price * cartItem.qty)}`,
      )
      .join("\n");
  }, [cart]);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!form.current) {
      toast.error("No se pudo enviar el formulario.");
      return;
    }

    if (enviando) return;

    const formulario = form.current;
    setEnviando(true);
    setRespaldo(null);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
        process.env.NEXT_PUBLIC_EMAILJS_ORDER_TEMPLATE_ID ||
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ||
          "",
        formulario,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        },
      )
      .then(
        () => {
          trackContactClick("contact_form", "contact_page");
          toast.success("Mensaje enviado. Te responderemos pronto.");
          formulario.reset();
          logger.info(
            "Email sent successfully",
            undefined,
            LogCategory.API
          );
        },
        // EmailJS rechaza con un texto suelto cuando falta una clave, y con
        // un objeto { text } cuando el que contesta mal es su servidor.
        (error: { text?: string } | string) => {
          const motivo =
            (typeof error === "string" ? error : error?.text) ||
            "Unknown error";

          setRespaldo(armarRespaldo(formulario));
          toast.error("No se pudo enviar el mensaje.");
          logger.error(
            "Failed to send email",
            new Error(motivo),
            { errorText: motivo },
            LogCategory.API
          );
        },
      )
      .finally(() => setEnviando(false));
  };

  return (
    <section id="contact" className="contact__section p_relative">
      <Container>
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-13 image-column ml_0 contact__main-column">
            <div className="contact_block_one d-flex justify-content-center align-items-center">
              <div className="contactcard image-box p_relative d-flex flex-wrap flex-row">
                <div className="contactcard__text">
                  <div className="contactcard__text-inner">
                    <div className="logo-box">
                      <figure className="logo">
                        <Link href="/" prefetch={false}>
                          <Image
                            src="/assets/images/autonivelante_logo_contact.webp"
                            className="img-fluid"
                            alt="Autonivelante Logo"
                          />
                        </Link>
                      </figure>
                    </div>

                    <Container
                      fluid
                      className="mb-5 text-start pt-0 pe-3 pb-0 ps-3"
                    >
                      <Row>
                        <Col>
                          <div className="contactcard__content d-flex flex-row align-items-start">
                            {phoneSvg}

                            <p className="text-light">
                              <b>Numero de contacto</b>
                              <br />
                              +56 9 7528 0836
                              <br />
                              +56 9 7144 7333
                            </p>
                          </div>
                        </Col>
                      </Row>
                      <Row>
                        <Col>
                          <div className="contactcard__content d-flex flex-row align-items-start">
                            {addressSvg}

                            <p className="text-light">
                              <b>Dirección</b>
                              <br />
                              Av. La Dehesa 1822 - Of. 430,
                              <br />
                              Lo Barnechea.
                            </p>
                          </div>
                        </Col>
                      </Row>
                      <Row>
                        <Col>
                          <div className="contactcard__content-tree d-flex flex-row align-items-start">
                            {clockSvg}
                            <p className="text-light pt-3">
                              <b>Horario</b>
                              <br />
                              Lunes a Domingo.
                            </p>
                          </div>
                        </Col>
                      </Row>
                    </Container>
                  </div>
                </div>

                <div className="contactcard__text-two">
                  <section className="contact-style">
                    <div className="auto-container">
                      <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                          <div className="form__contact content-box mr_70">
                            <div className="sec-title mb_35 ms-1">
                              <Titulo className="postcard__title blue text-dark text-start fw-bold fs-2">
                                Contáctanos
                              </Titulo>
                              <div className="contactcard__bar"></div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-10 col-md-12 col-sm-12 form-column">
                          <div className="form-inner">
                            <Form
                              ref={form}
                              onSubmit={sendEmail}
                              id="contact-form"
                              aria-label="Formulario de contacto"
                            >
                              <Form.Group
                                className="mb-3"
                                controlId="formBasicName"
                              >
                                <Form.Label className="visually-hidden">
                                  Nombre y Apellido
                                </Form.Label>
                                <Form.Control
                                  name="user_name"
                                  type="text"
                                  placeholder="Nombre y Apellido"
                                  required
                                  aria-required="true"
                                />
                              </Form.Group>
                              <Form.Group
                                className="mb-3"
                                controlId="formBasicPhone"
                              >
                                <Form.Label className="visually-hidden">
                                  Teléfono
                                </Form.Label>
                                <Form.Control
                                  name="user_phone"
                                  type="tel"
                                  placeholder="Teléfono"
                                  aria-required="true"
                                  required
                                />
                              </Form.Group>
                              <Form.Group
                                className="mb-3"
                                controlId="formBasicEmail"
                              >
                                <Form.Label className="visually-hidden">
                                  Correo electrónico
                                </Form.Label>
                                <Form.Control
                                  name="user_email"
                                  type="email"
                                  placeholder="Correo electrónico"
                                  aria-required="true"
                                  required
                                />
                              </Form.Group>
                              <Form.Group
                                className="mb-3"
                                controlId="formBasicCurrentMessage"
                              >
                                <Form.Label className="visually-hidden">
                                  Motivo de contacto
                                </Form.Label>
                                <Form.Control
                                  name="user_message"
                                  as="textarea"
                                  placeholder="Motivo de contacto"
                                  rows={3}
                                  aria-required="true"
                                  required
                                />
                              </Form.Group>
                              <Form.Group
                                className="mb-3"
                                controlId="formBasicMessage"
                              >
                                <Form.Label className="visually-hidden">
                                  Productos seleccionados
                                </Form.Label>
                                <Form.Control
                                  name="message"
                                  as="textarea"
                                  placeholder="Productos seleccionados"
                                  rows={4}
                                  value={selectedProductsMessage}
                                  readOnly
                                  aria-readonly="true"
                                />
                              </Form.Group>

                              <AvisoPrivacidad uso="Usaremos estos datos solo para responderte y cotizar." />

                              <Button
                                className="theme-btn theme-btn-one"
                                style={{ width: "100%", marginTop: "1rem" }}
                                value="Send"
                                type="submit"
                                name="submit-form"
                                aria-label="Enviar formulario de contacto"
                                disabled={enviando}
                              >
                                {enviando ? "Enviando…" : "Enviar mensaje"}
                                {arrowRightSvg}
                              </Button>

                              <div role="alert">
                                {respaldo && (
                                  <p className="mt-3 mb-0 text-dark">
                                    No pudimos enviar tu mensaje, pero no lo
                                    perdiste.{" "}
                                    <a
                                      href={respaldo}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      style={{
                                        color: "var(--color-primary)",
                                        textDecoration: "underline",
                                      }}
                                    >
                                      Envíalo por WhatsApp
                                    </a>
                                    .
                                  </p>
                                )}
                              </div>
                            </Form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <section className="social__icons">
                  <Link
                    href="https://www.instagram.com/autonivelante_cl/"
                    className="contact__links mb-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <div className="social__icons-inner d-flex justify-content-center align-items-center">
                      {instagramSvg}
                    </div>
                  </Link>
                  <Link
                    href="https://web.facebook.com/profile.php?id=100088723373843"
                    className="contact__links"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook"
                    aria-label="Facebook"
                  >
                    <div className="social__icons-inner d-flex justify-content-center align-items-center">
                      {facebookSvg}
                    </div>
                  </Link>
                </section>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}