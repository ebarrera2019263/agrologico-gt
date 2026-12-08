import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const title = "Agrologico Guatemala | Riego, agricultura protegida y soluciones agrícolas";
const description =
  "Agrologico Guatemala: sistemas y equipos de riego, mangueras y cinta de goteo, válvulas, cultivos protegidos, automatización y soluciones agroindustriales en Centroamérica. Más de 18 años en el mercado.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_GT",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/img/logo.png" }],
  },
};

// Datos estructurados para que Google identifique a la empresa (nombre, dirección, contacto).
const organization = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#empresa`,
  name: site.name,
  alternateName: ["Agrologico Guatemala", "Agrológico Guatemala"],
  description,
  url: `${site.url}/`,
  logo: `${site.url}/img/logo.png`,
  image: `${site.url}/img/logo.png`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Km 27 carretera a El Salvador, Parque Industrial CAES, Bodega C14",
    addressLocality: "Fraijanes",
    addressRegion: "Guatemala",
    postalCode: "01062",
    addressCountry: "GT",
  },
  geo: { "@type": "GeoCoordinates", latitude: 14.45932674407959, longitude: -90.47369384765625 },
  areaServed: { "@type": "Country", name: "Guatemala" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${montserrat.variable} antialiased`}>
      <body className="min-h-full font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
