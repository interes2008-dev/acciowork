import type { ArticleListItem } from "@/lib/blog.functions";
import { BlogShell } from "./BlogShell";
import { CLAUDE_PATH, claudeNews } from "@/lib/news-claude";
import { localizedPath } from "@/lib/i18n";
import { FREE_SOURCING_PATH, freeSourcingNews } from "@/lib/news-free-sourcing";
import { NOV_UPDATES_PATH, novUpdatesNews } from "@/lib/news-nov-updates";
import { EUROPE_PACK_PATH, europePackNews } from "@/lib/news-europe-pack";
import { DECEMBER_PATH, decemberEvent } from "@/lib/events-december";
import { CNY_PATH, cnyNews } from "@/lib/news-cny-2027";
import { SELL_PATH, sellNews } from "@/lib/news-sell-2027";
import { PHOTO_PATH, photoNews } from "@/lib/news-photo-sourcing";
import { DEC_UPDATES_PATH, decUpdatesNews } from "@/lib/news-dec-updates";
import { ZH_SELLER_ARTICLES, ZH_SELLER_SERIES, zhSellerPath } from "@/lib/news-zh-sellers";

const COPY: Record<
  "en" | "ru" | "de" | "it" | "es" | "zh" | "pt" | "hi" | "fr" | "ar",
  { title: string; lede: string; empty: string; read: string; minutes: string }
> = {
  en: {
    title: "The Accio Work journal",
    lede: "Field notes on running a modern business with an AI team you can actually direct.",
    empty: "New writing lands here every day. Come back tomorrow.",
    read: "Read",
    minutes: "min read",
  },
  ru: {
    title: "Журнал Accio Work",
    lede: "Полевые заметки о том, как вести современный бизнес с командой ИИ, которой можно управлять.",
    empty: "Новые материалы появляются здесь каждый день. Загляните завтра.",
    read: "Читать",
    minutes: "мин чтения",
  },
  de: {
    title: "Das Accio Work Journal",
    lede: "Feldnotizen über modernes Unternehmertum mit einem KI-Team, das du wirklich lenken kannst.",
    empty: "Jeden Tag erscheint hier ein neuer Beitrag. Schau morgen wieder vorbei.",
    read: "Lesen",
    minutes: "Min. Lesezeit",
  },
  it: {
    title: "Il journal di Accio Work",
    lede: "Appunti dal campo su come si conduce un business moderno con un team di AI che puoi davvero dirigere.",
    empty: "Ogni giorno atterra qui un nuovo articolo. Torna domani.",
    read: "Leggi",
    minutes: "min di lettura",
  },
  es: {
    title: "El journal de Accio Work",
    lede: "Apuntes de campo sobre cómo llevar un negocio moderno con un equipo de IA al que de verdad puedes dirigir.",
    empty: "Cada día aterriza aquí un nuevo artículo. Vuelve mañana.",
    read: "Leer",
    minutes: "min de lectura",
  },
  zh: {
    title: "Accio Work 博客",
    lede: "关于如何用一个真正听你指挥的 AI 团队经营现代生意的一线笔记。",
    empty: "每天都会有新文章上线，明天再来看看。",
    read: "阅读",
    minutes: "分钟阅读",
  },
  pt: {
    title: "O journal da Accio Work",
    lede: "Notas de campo sobre como tocar um negócio moderno com um time de IA que você realmente dirige.",
    empty: "Todo dia entra um novo artigo por aqui. Volte amanhã.",
    read: "Ler",
    minutes: "min de leitura",
  },
  hi: {
    title: "Accio Work जर्नल",
    lede: "एक ऐसी AI टीम के साथ आधुनिक बिज़नेस चलाने के फ़ील्ड नोट्स जिसे आप सच में निर्देश दे सकते हैं।",
    empty: "यहाँ रोज़ नई सामग्री आती है। कल फिर आइए।",
    read: "पढ़ें",
    minutes: "मिनट पढ़ाई",
  },
  fr: {
    title: "Le journal Accio Work",
    lede: "Notes de terrain sur la conduite d'un business moderne avec une équipe d'IA que vous dirigez vraiment.",
    empty: "Un nouvel article arrive ici chaque jour. Revenez demain.",
    read: "Lire",
    minutes: "min de lecture",
  },
  ar: {
    title: "مدوّنة Accio Work",
    lede: "ملاحظات ميدانية عن إدارة عمل حديث بفريق ذكاء اصطناعي يمكنك توجيهه فعلاً.",
    empty: "مقال جديد يصل هنا كل يوم. عُد غداً.",
    read: "اقرأ",
    minutes: "دقيقة قراءة",
  },
};

export function BlogList({
  lang,
  articles,
}: {
  lang: "en" | "ru" | "de" | "it" | "es" | "zh" | "pt" | "hi" | "fr" | "ar";
  articles: ArticleListItem[];
}) {
  const copy = COPY[lang];
  const base =
    (lang === "en" ? "/blog" : `/${lang}/blog`);

  return (
    <BlogShell>
      <section className="mb-14 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-700/80">Accio Work</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {copy.title}
        </h1>
        <p className="mt-4 text-lg text-foreground/70">{copy.lede}</p>
      </section>

      {(() => {
        const H: Record<string, [string, string, string]> = {
          en: ["New series - 5 guides", "China Sourcing Hub: vet factories, negotiate MOQs, calculate landed cost with AI", "Read the playbook"],
          ru: ["Новая серия - 5 гайдов", "Закупки в Китае: проверка фабрик, переговоры по MOQ и расчёт себестоимости с ИИ", "Читать руководство"],
          de: ["Neue Serie - 5 Guides", "China-Sourcing-Hub: Fabriken prüfen, MOQs verhandeln, Landed Cost mit KI berechnen", "Zum Playbook"],
          it: ["Nuova serie - 5 guide", "China Sourcing Hub: verifica fabbriche, negozia MOQ, calcola il costo sbarcato con l'AI", "Leggi il playbook"],
          es: ["Nueva serie - 5 guías", "China Sourcing Hub: verifica fábricas, negocia MOQ y calcula el costo puesto en destino con IA", "Leer la guía"],
          zh: ["新系列 - 5 篇指南", "中国采购中心：用 AI 核验工厂、谈判起订量、计算到岸成本", "阅读指南"],
          pt: ["Nova série - 5 guias", "China Sourcing Hub: verifique fábricas, negocie MOQs e calcule o custo final com IA", "Ler o guia"],
          hi: ["नई सीरीज़ - 5 गाइड", "चाइना सोर्सिंग हब: AI से फ़ैक्ट्री जाँचें, MOQ पर मोलभाव करें, लैंडेड कॉस्ट निकालें", "प्लेबुक पढ़ें"],
          fr: ["Nouvelle série - 5 guides", "China Sourcing Hub : vérifier les usines, négocier les MOQ, calculer le coût rendu avec l’IA", "Lire le guide"],
          ar: ["سلسلة جديدة - 5 أدلة", "مركز التوريد من الصين: تحقق من المصانع، فاوض على الحد الأدنى للطلب، واحسب التكلفة النهائية بالذكاء الاصطناعي", "اقرأ الدليل"],
        };
        const [badge, title, cta] = H[lang] ?? H.en;
        const news = freeSourcingNews(lang);
        const nov = novUpdatesNews(lang);
        const eu = europePackNews(lang);
        const cny = cnyNews(lang);
        const sell = sellNews(lang);
        const arrow = lang === "ar" ? "←" : "→";
        return (
          <div className="mb-12 grid gap-4 md:grid-cols-2">
            {lang === "ru" && <a href={localizedPath(CLAUDE_PATH, lang)} className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8">
              <span className="text-xs font-semibold text-primary">{claudeNews.badge}</span>
              <span className="text-2xl font-bold text-foreground">{claudeNews.title}</span>
              <span className="text-base text-foreground/70">{claudeNews.description}</span>
              <span className="text-foreground/70">{copy.read} {arrow}</span>
            </a>}
            <a href={localizedPath(DEC_UPDATES_PATH, lang)} className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8">
              <span className="text-xs font-semibold text-primary">{decUpdatesNews(lang).badge}</span>
              <span className="text-2xl font-bold text-foreground">{decUpdatesNews(lang).title}</span>
              <span className="text-foreground/70">{copy.read} {arrow}</span>
            </a>
            <a href={localizedPath(PHOTO_PATH, lang)} className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8">
              <span className="text-xs font-semibold text-primary">{photoNews(lang).badge}</span>
              <span className="text-2xl font-bold text-foreground">{photoNews(lang).title}</span>
              <span className="text-foreground/70">{copy.read} {arrow}</span>
            </a>
            {lang === "zh" && (
              <div className="flex flex-col gap-4 rounded-[32px] border border-primary/30 bg-primary/5 p-6 md:col-span-2 md:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{ZH_SELLER_SERIES.badge}</span>
                <span className="text-2xl font-bold text-foreground">{ZH_SELLER_SERIES.title}</span>
                <div className="grid gap-3 md:grid-cols-3">
                  {ZH_SELLER_ARTICLES.map((z) => (
                    <a
                      key={z.slug}
                      href={zhSellerPath(z.slug)}
                      className="rounded-2xl border border-border/70 bg-card p-4 font-semibold leading-snug text-foreground transition hover:border-primary"
                    >
                      {z.cardTitle} {arrow}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <a
              href={localizedPath(CNY_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{cny.promoBadge}</span>
              <span className="text-2xl font-bold text-foreground">{cny.promoTitle}</span>
              <span className="text-foreground/70">{cny.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath(SELL_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{sell.promoBadge}</span>
              <span className="text-2xl font-bold text-foreground">{sell.promoTitle}</span>
              <span className="text-foreground/70">{sell.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath(DECEMBER_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{decemberEvent(lang).badge}</span>
              <span className="text-2xl font-bold text-foreground">{decemberEvent(lang).title}</span>
              <span className="text-foreground/70">{eu.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath(EUROPE_PACK_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{eu.promoBadge}</span>
              <span className="text-2xl font-bold text-foreground">{eu.promoTitle}</span>
              <span className="text-foreground/70">{eu.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath(NOV_UPDATES_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{nov.promoBadge}</span>
              <span className="text-2xl font-bold text-foreground">{nov.promoTitle}</span>
              <span className="text-foreground/70">{nov.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath(FREE_SOURCING_PATH, lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{news.promoBadge}</span>
              <span className="text-2xl font-bold text-foreground">{news.promoTitle}</span>
              <span className="text-foreground/70">{news.promoCta} {arrow}</span>
            </a>
            <a
              href={localizedPath("/blog/china-sourcing", lang)}
              className="flex flex-col gap-2 rounded-[32px] border border-primary/30 bg-primary/5 p-6 transition hover:border-primary md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{badge}</span>
              <span className="text-2xl font-bold text-foreground">{title}</span>
              <span className="text-foreground/70">{cta} {arrow}</span>
            </a>
          </div>
        );
      })()}
      {articles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/70 bg-muted/40 px-8 py-16 text-center text-foreground/60">
          {copy.empty}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <a
              key={a.id}
              href={`${base}/${a.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100">
                {a.cover_url ? (
                  <img
                    src={a.cover_url}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="text-xs text-foreground/50">
                  {new Date(a.published_at).toLocaleDateString(
                    lang === "en"
                      ? "en-US"
                      : lang === "ru"
                        ? "ru-RU"
                        : lang === "it"
                          ? "it-IT"
                          : lang === "es"
                            ? "es-ES"
                            : lang === "zh"
                              ? "zh-CN"
                              : lang === "pt"
                                ? "pt-BR"
                                : lang === "hi"
                                  ? "hi-IN"
                                  : lang === "fr"
                                    ? "fr-FR"
                                    : "de-DE",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    },
                  )}{" "}
                  · {a.reading_minutes} {copy.minutes}
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-emerald-800">
                  {a.title}
                </h2>
                <p className="line-clamp-3 text-sm text-foreground/70">{a.description}</p>
                <span className="mt-auto text-sm font-medium text-emerald-800">
                  {copy.read} <span className="rtl-flip">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </BlogShell>
  );
}
