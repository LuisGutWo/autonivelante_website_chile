import Link from "next/link";
import { Image } from "react-bootstrap";

export default function Footer(): React.ReactElement | null {
  const currentYear = new Intl.DateTimeFormat("es-CL", {
    year: "numeric",
    timeZone: "America/Santiago",
  }).format(new Date());

  return (
    <footer className="main-footer">
      <div className="footer-bottom">
        <div className="container">
          <div className="copyright text-center">
            <figure className="footer-logo">
              <Image
                src="/assets/images/logo_horizontal.webp"
                className="img-fluid"
                width={200}
                height={50}
                alt="Autonivelante footer logo"
                loading="lazy"
              />
            </figure>
            <div style={{ marginTop: "1rem", fontSize: "0.95rem" }}>
              &copy; {currentYear} Guwo Studio - Todos los derechos reservados.
            </div>
            <Link
              href="/privacidad"
              style={{
                display: "inline-block",
                padding: "0.625rem 0",
                color: "var(--color-gray-200)",
                fontSize: "0.95rem",
                textDecoration: "underline",
              }}
            >
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
