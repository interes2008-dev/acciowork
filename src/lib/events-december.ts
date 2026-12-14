import en from "./events-december/en.json";
import ru from "./events-december/ru.json";
import de from "./events-december/de.json";
import it from "./events-december/it.json";
import es from "./events-december/es.json";
import zh from "./events-december/zh.json";
import pt from "./events-december/pt.json";
import hi from "./events-december/hi.json";
import fr from "./events-december/fr.json";
import ar from "./events-december/ar.json";
import { newsHead } from "./news-head";

export type DecemberEvent = typeof en;
export const DECEMBER_SLUG = "accio-december-2026";
export const DECEMBER_PATH = `/events/${DECEMBER_SLUG}`;
export const DECEMBER_PUBLISHED = "2026-12-09";
export const DECEMBER_MODIFIED = "2026-12-14";
const DATA: Record<string, DecemberEvent> = { en, ru, de, it, es, zh, pt, hi, fr, ar };
export const decemberEvent = (lang: string): DecemberEvent => DATA[lang] ?? en;
export const decemberHead = (lang: string) =>
  newsHead(lang, DECEMBER_PATH, DECEMBER_PUBLISHED, decemberEvent(lang), "https://www.accio.com/work/documents/en/changelog.html", DECEMBER_MODIFIED);
