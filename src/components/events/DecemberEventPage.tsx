import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { BlogShell } from "@/components/blog/BlogShell";
import { localizedPath } from "@/lib/i18n";
import type { Lang } from "@/lib/translations";
import { DECEMBER_SLUG, decemberEvent } from "@/lib/events-december";
import { WEBINARS_PATH, webinarsEvent } from "@/lib/events-webinars";
import { COPY_UI, H2, PromptBlock } from "@/components/news/NovUpdatesArticle";

export function DecemberEventPage({ lang }: { lang: Lang }) {
  const n = decemberEvent(lang);
  const web = webinarsEvent(lang);
  const [copy, copied] = COPY_UI[lang] ?? COPY_UI.en;
  const go = `/api/public/go?src=${DECEMBER_SLUG}&lang=${lang}`;
  return (
    <BlogShell>
      <article className="mx-auto max-w-3xl text-[18px] leading-relaxed text-foreground/85">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" /> {n.badge}
        </span>
        <h1 className="mt-4 text-[32px] font-bold leading-tight tracking-tight text-foreground md:text-[44px]">{n.title}</h1>
        <p className="mt-4 text-xl text-foreground/70">{n.lede}</p>
        <p className="mt-3 text-sm text-foreground/50">{n.dateLabel}</p>

        <section className="mt-8 rounded-2xl border border-primary/40 bg-primary/5 p-5 md:p-7">
          <h2 className="text-[26px] font-bold leading-tight text-foreground">{n.latestTitle}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {n.latestFeatures.map((f) => (
              <li key={f.t} className="min-w-0">
                <h3 className="font-semibold text-foreground">{f.t}</h3>
                <p className="mt-1 text-[16px] text-foreground/70">{f.b}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 font-semibold text-foreground">{n.latestTryTitle}</h3>
          <p className="mt-2 text-[16px]">{n.latestTryText}</p>
          <p className="mt-4 text-sm text-foreground/70">{n.latestLimits}</p>
          <a href="https://www.accio.com/work/documents/en/changelog.html" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[16px] font-semibold text-primary underline underline-offset-4">{n.latestSource}</a>
        </section>

        <H2>{n.statsTitle}</H2>
        <ul className="grid grid-cols-2 gap-3">
          {n.stats.map((s) => (
            <li key={s.l} className="min-w-0 rounded-2xl border border-border/70 bg-card p-5">
              <p className="text-[28px] font-bold text-primary" dir="ltr">{s.v}</p>
              <p className="mt-1 text-[15px] text-foreground/70">{s.l}</p>
            </li>
          ))}
        </ul>

        <H2>{n.releaseTitle}</H2>
        <p>{n.releaseText}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {n.features.map((f) => (
            <li key={f.t} className="rounded-2xl border border-border/70 bg-card p-5">
              <p className="font-semibold text-foreground">{f.t}</p>
              <p className="mt-1 text-[16px] text-foreground/70">{f.b}</p>
            </li>
          ))}
        </ul>

        <H2>{n.programTitle}</H2>
        <p>{n.programText}</p>
        <ul className="mt-5 space-y-3">
          {n.programPoints.map((p) => (
            <li key={p} className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span className="text-[16px]">{p}</span>
            </li>
          ))}
        </ul>

        <H2>{n.tryTitle}</H2>
        <ol className="space-y-4">
          {n.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{s.title}</p>
                <p className="mt-1 text-[16px] text-foreground/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <PromptBlock label={n.promptLabel} text={n.prompt} copy={copy} copied={copied} />
        </div>

        <section className="my-12 overflow-hidden rounded-[32px] bg-foreground p-8 text-background md:p-10">
          <h2 className="text-[26px] font-bold leading-tight md:text-[32px]">{n.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg opacity-80">{n.ctaText}</p>
          <a href={go} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground hover:opacity-90">
            {n.ctaBtn} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </a>
        </section>

        <h2 className="mb-5 mt-14 text-[28px] font-bold text-foreground">FAQ</h2>
        <div className="space-y-3">
          {n.faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-border/70 bg-card p-5">
              <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
              <p className="mt-2 text-[16px] text-foreground/70">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-foreground/55">{n.sourceNote}</p>

        <h2 className="mb-5 mt-14 text-[28px] font-bold text-foreground">{n.moreTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={localizedPath(WEBINARS_PATH, lang)} className="rounded-2xl border border-primary/40 bg-primary/5 p-5 transition hover:border-primary">
            <p className="text-xs font-semibold text-primary">{web.badge}</p>
            <p className="mt-1 font-semibold leading-snug text-foreground">{web.title}</p>
          </a>
          <a href={localizedPath("/events/free-forever", lang)} className="rounded-2xl border border-border/70 bg-card p-5 transition hover:border-primary">
            <p className="text-xs font-semibold text-primary">{n.badge}</p>
            <p className="mt-1 font-semibold leading-snug text-foreground">Accio Work - Free Forever</p>
          </a>
        </div>
      </article>
    </BlogShell>
  );
}
