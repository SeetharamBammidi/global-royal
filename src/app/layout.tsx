import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { config } from "@/data/config";
import { defaultSeo } from "@/data/seo";

const font = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(config.url),
  title: { default: config.name, template: defaultSeo.titleTemplate },
  description: defaultSeo.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.name,
    url: config.url,
    // telephone: config.phone,
    // email: config.email,
    address: { "@type": "PostalAddress", streetAddress: config.address },
  };
  return (
    <html lang="en">
      <body className={font.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}