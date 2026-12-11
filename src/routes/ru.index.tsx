import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/landing/LandingPage";

export const Route = createFileRoute("/ru/")({
  component: IndexRu,
  head: () => ({
    meta: [
      { title: "Accio Work — бесплатный ИИ-агент для поиска поставщиков (2026)" },
      {
        name: "description",
        content:
          "Попробуйте Accio Work бесплатно: ИИ-агент найдёт проверенных поставщиков в Китае, сравнит цены и MOQ и автоматизирует рутину. Старт за 2 минуты.",
      },
      {
        name: "keywords",
        content:
          "Accio Work, AI поиск поставщиков, анализ рынка, автоматизация бизнеса, ИИ ассистент, сорсинг, оптовые поставщики, аналитика конкурентов, генерация контента",
      },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:locale:alternate", content: "en_US" },
      {
        property: "og:title",
        content: "Accio Work — бесплатный ИИ-агент для поиска поставщиков (2026)",
      },
      {
        property: "og:description",
        content:
          "Попробуйте Accio Work бесплатно: ИИ-агент найдёт проверенных поставщиков в Китае, сравнит цены и MOQ и автоматизирует рутину. Старт за 2 минуты.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Accio Work" },
      { property: "og:url", content: "https://acciowork.pro/ru" },
      { property: "og:image", content: "https://acciowork.pro/og/og-ru.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      {
        property: "og:image:alt",
        content: "Accio Work, AI-рабочее пространство для сорсинга, аналитики и автоматизации",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Accio Work | AI-платформа для поиска поставщиков" },
      {
        name: "twitter:description",
        content:
          "Попробуйте Accio Work бесплатно: ИИ-агент найдёт проверенных поставщиков в Китае, сравнит цены и MOQ и автоматизирует рутину. Старт за 2 минуты.",
      },
      { name: "twitter:image", content: "https://acciowork.pro/og/og-ru.png" },
      { name: "twitter:image:alt", content: "Accio Work, AI-платформа для бизнеса" },
    ],
    links: [
      { rel: "canonical", href: "https://acciowork.pro/ru" },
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
          alternateName: "Аксио Ворк",
          url: "https://acciowork.pro/ru",
          inLanguage: "ru-RU",
          description:
            "AI-рабочее пространство: анализ рынков, сравнение поставщиков, генерация контента и автоматизация бизнес-процессов.",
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
          inLanguage: "ru-RU",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
});

function IndexRu() {
  return <LandingPage />;
}
