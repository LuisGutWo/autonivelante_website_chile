import Link from "next/link";

/** La ley pide informar en el momento de recoger el dato, no solo en el pie. */
export default function AvisoPrivacidad({ uso }: { uso: string }): React.ReactElement {
  return (
    <p
      style={{
        margin: "0 0 1rem",
        color: "var(--color-gray-600)",
        fontSize: "0.9375rem",
        lineHeight: 1.5,
      }}
    >
      {uso}{" "}
      <Link
        href="/privacidad"
        style={{ color: "var(--color-primary)", textDecoration: "underline" }}
      >
        Política de privacidad
      </Link>
    </p>
  );
}
