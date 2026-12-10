import type { Metadata } from "next";
import { config } from "./config";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
};

export const seo: Record<string, PageSeo> = {
  home: {
    title: `${config.name} | Global Trade & Logistics`,
    description: "Write a unique 150-160 character summary of your business and what makes it different.",
    path: "/",
  },
  about: {
    title: "About Us",
    description: "Learn about our company, our mission and vision, and the team behind our services.",
    path: "/about",
  },
  services: {
    title: "Our Services",
    description: "Explore our core services and see how we can help your business grow.",
    path: "/services",
  },
  contact: {
    title: "Contact Us",
    description: "Get in touch for quotes, questions and support. We reply within one business day.",
    path: "/contact",
  },
  privacy: {
    title: "Privacy Policy",
    description: `How ${config.name} collects, uses and protects your personal information.`,
    path: "/privacy-policy",
  },
  terms: {
    title: "Terms of Service",
    description: `Terms and conditions for using the ${config.name} website and services.`,
    path: "/terms",
  },
};

export const defaultSeo = {
  siteName: config.name,
  titleTemplate: `%s | ${config.name}`,
  description: seo.home.description,
  ogImage: "/images/og.jpg", // 1200x630
  twitterHandle: "@yourhandle",
};

export function buildMetadata(key: keyof typeof seo): Metadata {
  const page = seo[key];
  const image = page.image ?? defaultSeo.ogImage;
  return {
    title: page.path === "/" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: page.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: page.path,
      title: page.title,
      description: page.description,
      siteName: defaultSeo.siteName,
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
      creator: defaultSeo.twitterHandle,
    },
  };
}

export const sitemapPaths = Object.values(seo)
  .filter((p) => !p.noindex)
  .map((p) => p.path);