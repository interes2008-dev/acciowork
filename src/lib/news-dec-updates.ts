import { articleSeo } from "./article-seo";
import en from "./news-dec-updates/en.json";
import ru from "./news-dec-updates/ru.json";
import de from "./news-dec-updates/de.json";
import it from "./news-dec-updates/it.json";
import es from "./news-dec-updates/es.json";
import zh from "./news-dec-updates/zh.json";
import pt from "./news-dec-updates/pt.json";
import hi from "./news-dec-updates/hi.json";
import fr from "./news-dec-updates/fr.json";
import ar from "./news-dec-updates/ar.json";
import type { Lang } from "./translations";
import { newsHead } from "./news-head";

export const DEC_UPDATES_SLUG = "accio-work-december-2026-updates";
export const DEC_UPDATES_PATH = `/blog/${DEC_UPDATES_SLUG}`;
export const DEC_UPDATES_SOURCE = "https://www.accio.com/work/documents/en/changelog.html";
const DATA: Record<Lang, typeof en> = { en, ru, de, it, es, zh, pt, hi, fr, ar };
export const decUpdatesNews = (lang: Lang) => articleSeo(DATA[lang], lang);
export const decUpdatesHead = (lang: Lang) =>
  newsHead(lang, DEC_UPDATES_PATH, "2026-12-03", decUpdatesNews(lang), DEC_UPDATES_SOURCE);