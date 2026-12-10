import ru from "./news-claude/ru.json";
import { articleSeo } from "./article-seo";
import { ogImg } from "./sourcing-i18n";

export const CLAUDE_PATH = "/blog/claude-accio-work-models-agents-guide";
export const CLAUDE_SLUG = "claude-accio-work-models-agents-guide";
export const claudeNews = articleSeo(ru, "ru");
export const CLAUDE_SOURCES = [
  { title: "Accio Work: агенты и выбор модели", url: "https://www.accio.com/work/documents/en/help-agents.html" },
  { title: "Accio Work: кредиты, модели и ограничения", url: "https://www.accio.com/work/documents/en/help-credits.html" },
  { title: "Accio Work: устройство агента", url: "https://www.accio.com/work/documents/en/agent-core-design.html" },
];
export function claudeHead() {
  const n = claudeNews;
  const url = `https://acciowork.pro/ru${CLAUDE_PATH}`;
  const image = ogImg("ru");
  return {
    meta: [
      { title: n.seoTitle },
      { name: "description", content: n.description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: n.title },
      { property: "og:description", content: n.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "Article", headline: n.title,
      description: n.description, inLanguage: "ru", image, datePublished: "2026-12-10",
      dateModified: "2026-12-10", mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Accio Work", url: "https://acciowork.pro" },
      citation: CLAUDE_SOURCES.map((s) => s.url),
    }) }],
  };
}
