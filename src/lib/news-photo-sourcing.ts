import { articleSeo } from "./article-seo";
import en from "./news-photo-sourcing/en.json";
import ru from "./news-photo-sourcing/ru.json";
import de from "./news-photo-sourcing/de.json";
import it from "./news-photo-sourcing/it.json";
import es from "./news-photo-sourcing/es.json";
import zh from "./news-photo-sourcing/zh.json";
import pt from "./news-photo-sourcing/pt.json";
import hi from "./news-photo-sourcing/hi.json";
import fr from "./news-photo-sourcing/fr.json";
import ar from "./news-photo-sourcing/ar.json";
import type { Lang } from "./translations";
import { newsHead } from "./news-head";
export const PHOTO_SLUG = "find-products-by-photo-china-compare-suppliers-accio";
export const PHOTO_PATH = `/blog/${PHOTO_SLUG}`;
export const PHOTO_SOURCE = "https://www.accio.com/work/documents/en/changelog.html";
const DATA: Record<Lang, typeof en> = { en, ru, de, it, es, zh, pt, hi, fr, ar };
export const photoNews = (lang: Lang) => articleSeo(DATA[lang], lang);
export const photoHead = (lang: Lang) => {
  const head = newsHead(lang, PHOTO_PATH, "2026-12-02", photoNews(lang), PHOTO_SOURCE);
  return { ...head,
    meta: head.meta.filter((meta) => !("property" in meta && meta.property === "og:image") && !("name" in meta && meta.name === "twitter:image")),
    scripts: head.scripts.map((script, i) => i === 0 ? {
    ...script, children: JSON.stringify({ ...JSON.parse(script.children), "@type": "Article", image: undefined }),
  } : script) };
};
