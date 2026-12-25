import type { Metadata } from "next";
import "./globals.css";
import { practice, siteUrl } from "@/lib/site";

const title = "Sania Asif | Clinical Psychologist in Karachi & Online Therapy";
const description =
  "Clinical psychologist with 18+ years' experience. Counselling in Urdu and English for anxiety, depression, OCD, addiction, relationships and family, in Karachi or online worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Sania Asif" },
  description,
  applicationName: practice.brand,
  authors: [{ name: practice.name }],
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
  openGraph: {
    title,
    description,
    siteName: `${practice.name} · ${practice.brand}`,
    locale: "en_PK",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Sania Asif, Clinical Psychologist" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
