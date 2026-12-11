import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/landing/LandingPage";

export const Route = createFileRoute("/it/")({
  component: IndexIt,
  head: () => ({
    meta: [
      { title: "Accio Work gratis — agente AI per trovare fornitori (2026)" },
      {
        name: "description",
        content:
          "Prova Accio Work gratis: l'agente AI trova fornitori verificati, confronta prezzi e MOQ e automatizza il lavoro ripetitivo. Inizia in 2 minuti, in italiano.",
      },
      {
        name: "keywords",
        content:
          "Accio Work, AI sourcing, ricerca fornitori, analisi mercato, automazione business, assistente AI, e-commerce, analisi concorrenti, contenuti AI",
      },
      { property: "og:locale", content: "it_IT" },
      { property: "og:locale:alternate", content: "en_US" },
      {
        property: "og:title",
        content: "Accio Work gratis — agente AI per trovare fornitori (2026)",
      },
      {
        property: "og:description",
        content:
          "Prova Accio Work gratis: l'agente AI trova fornitori verificati, confronta prezzi e MOQ e automatizza il lavoro ripetitivo. Inizia in 2 minuti, in italiano.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Accio Work" },
      { property: "og:url", content: "https://acciowork.pro/it" },
      { property: "og:image", content: "https://acciowork.pro/og/og-it.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      {
        property: "og:image:alt",
        content: "Accio Work, spazio di lavoro AI per sourcing, analisi e automazione",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Accio Work | Piattaforma AI per il sourcing" },
      {
        name: "twitter:description",
        content: "Prova Accio Work gratis: l'agente AI trova fornitori verificati, confronta prezzi e MOQ e automatizza il lavoro ripetitivo. Inizia in 2 minuti, in italiano.",
      },
      { name: "twitter:image", content: "https://acciowork.pro/og/og-it.png" },
      { name: "twitter:image:alt", content: "Accio Work, piattaforma AI per il business" },
    ],
    links: [
      { rel: "canonical", href: "https://acciowork.pro/it" },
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
          url: "https://acciowork.pro/it",
          inLanguage: "it-IT",
          description:
            "Spazio di lavoro AI: analisi di mercato, confronto fornitori, creazione contenuti e automazione processi.",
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
          inLanguage: "it-IT",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
});

function IndexIt() {
  return <LandingPage />;
}
