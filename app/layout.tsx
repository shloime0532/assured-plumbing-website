import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://assured-plumbing-website.vercel.app"),
  title: "Assured Plumbing Services | Licensed Plumber in Ocean & Lakewood, NJ",
  description:
    "Assured Plumbing Services provides expert residential plumbing repairs, installations, drain cleaning, and water heater services in Ocean, Lakewood, and surrounding NJ areas. Licensed, insured, and 5-star rated.",
  keywords: [
    "plumber",
    "plumbing services",
    "Ocean NJ",
    "Lakewood NJ",
    "drain cleaning",
    "water heater",
    "plumbing repair",
    "licensed plumber NJ",
    "Assured Plumbing",
  ],
  openGraph: {
    title: "Assured Plumbing Services | Licensed Plumber in Ocean & Lakewood, NJ",
    description:
      "Expert residential plumbing repairs, installations, and drain cleaning. Licensed, insured, 5-star rated. Serving Ocean, Lakewood & surrounding NJ areas.",
    url: "https://assured-plumbing-website.vercel.app",
    siteName: "Assured Plumbing Services",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Assured Plumbing Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Assured Plumbing Services | Licensed Plumber in NJ",
    description:
      "Expert residential plumbing. Licensed, insured, 5-star rated. Serving Ocean, Lakewood & surrounding NJ areas.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://assured-plumbing-website.vercel.app",
              name: "Assured Plumbing Services",
              description:
                "Expert residential plumbing repairs, installations, drain cleaning, and water heater services in Ocean, Lakewood, and surrounding NJ areas.",
              telephone: "(732) 508-0533",
              address: {
                "@type": "PostalAddress",
                streetAddress: "3 Pine Lane",
                addressLocality: "Ocean",
                addressRegion: "NJ",
                postalCode: "07712",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.244,
                longitude: -74.025,
              },
              url: "https://assured-plumbing-website.vercel.app",
              image: "https://assured-plumbing-website.vercel.app/og-image.png",
              priceRange: "$$",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
              areaServed: [
                { "@type": "City", name: "Ocean", containedInPlace: { "@type": "State", name: "NJ" } },
                { "@type": "City", name: "Lakewood", containedInPlace: { "@type": "State", name: "NJ" } },
                { "@type": "City", name: "Tinton Falls", containedInPlace: { "@type": "State", name: "NJ" } },
                { "@type": "City", name: "Asbury Park", containedInPlace: { "@type": "State", name: "NJ" } },
                { "@type": "City", name: "Long Branch", containedInPlace: { "@type": "State", name: "NJ" } },
                { "@type": "City", name: "Toms River", containedInPlace: { "@type": "State", name: "NJ" } },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "110",
                bestRating: "5",
              },
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
