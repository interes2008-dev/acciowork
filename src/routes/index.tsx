import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/landing/LandingPage";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Accio Work — Free AI Agent for Sourcing & Suppliers (2026)" },
      {
        name: "description",
        content:
          "Try Accio Work free: an AI agent that finds verified suppliers, compares prices and MOQs and automates business tasks. Start in 2 minutes.",
      },
      {
        name: "keywords",
        content:
          "Accio Work, AI sourcing, supplier search, market research, AI workflows, product discovery, business automation",
      },
      { property: "og:title", content: "Accio Work — Free AI Agent for Sourcing & Suppliers (2026)" },
      {
        property: "og:description",
        content:
          "Try Accio Work free: an AI agent that finds verified suppliers, compares prices and MOQs and automates business tasks. Start in 2 minutes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Accio Work" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "ru_RU" },
      { property: "og:locale:alternate", content: "de_DE" },
      { property: "og:locale:alternate", content: "it_IT" },
      { property: "og:locale:alternate", content: "es_ES" },
      { property: "og:locale:alternate", content: "zh_CN" },
      { property: "og:locale:alternate", content: "pt_BR" },
      { property: "og:locale:alternate", content: "hi_IN" },
      { property: "og:locale:alternate", content: "fr_FR" },
      { property: "og:url", content: "https://acciowork.pro/" },
      { property: "og:image", content: "https://acciowork.pro/og/og-en.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      {
        property: "og:image:alt",
        content: "Accio Work AI workspace for sourcing, research and automation",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://acciowork.pro/og/og-en.png" },
      {
        name: "twitter:image:alt",
        content: "Accio Work AI workspace for sourcing, research and automation",
      },
      { name: "twitter:title", content: "Accio Work — Free AI Agent for Sourcing & Suppliers (2026)" },
      {
        name: "twitter:description",
        content:
          "Try Accio Work free: an AI agent that finds verified suppliers, compares prices and MOQs and automates business tasks. Start in 2 minutes.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://acciowork.pro/" },
      { rel: "alternate", hrefLang: "en", href: "https://acciowork.pro/" },
      { rel: "alternate", hrefLang: "ru", href: "https://acciowork.pro/ru" },
      { rel: "alternate", hrefLang: "de", href: "https://acciowork.pro/de" },
      { rel: "alternate", hrefLang: "it", href: "https://acciowork.pro/it" },
      { rel: "alternate", hrefLang: "es", href: "https://acciowork.pro/es" },
      { rel: "alternate", hrefLang: "zh", href: "https://acciowork.pro/zh" },
      { rel: "alternate", hrefLang: "pt", href: "https://acciowork.pro/pt" },
      { rel: "alternate", hrefLang: "hi", href: "https://acciowork.pro/hi" },
      { rel: "alternate", hrefLang: "fr", href: "https://acciowork.pro/fr" },
      { rel: "alternate", hrefLang: "ar", href: "https://acciowork.pro/ar" },
      { rel: "alternate", hrefLang: "x-default", href: "https://acciowork.pro/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Accio Work",
          url: "https://acciowork.pro/",
          description:
            "Research markets, compare suppliers, generate content and automate workflows with Accio Work, your AI workspace for smarter business work.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Accio Work",
          url: "https://acciowork.pro/",
          logo: "https://acciowork.pro/favicon.svg",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Accio Work",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, macOS, Windows",
          inLanguage: "en-US",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
});

function Index() {
  return <LandingPage />;
}
