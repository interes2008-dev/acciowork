import { useState } from "react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { BlogShell } from "@/components/blog/BlogShell";
import { Button } from "@/components/ui/button";
import { localizedPath } from "@/lib/i18n";
import type { Lang } from "@/lib/translations";
import { ogImg } from "@/lib/sourcing-i18n";
import { DEC_UPDATES_SLUG, DEC_UPDATES_SOURCE, decUpdatesNews } from "@/lib/news-dec-updates";
import { PHOTO_PATH, photoNews } from "@/lib/news-photo-sourcing";
import { NOV_UPDATES_PATH, novUpdatesNews } from "@/lib/news-nov-updates";

export function DecUpdatesArticle({ lang }: { lang: Lang }) {
  const n = decUpdatesNews(lang);
  const [copyState, setCopyState] = useState<"idle" | "done" | "error">("idle");
  const go = `/api/public/go?src=${DEC_UPDATES_SLUG}&lang=${lang}`;

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(n.prompt);
      setCopyState("done");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <BlogShell>
      <article className="mx-auto max-w-3xl break-words text-lg leading-relaxed text-foreground/85" dir={lang === "ar" ? "rtl" : "ltr"}>
        <p className="flex items-center gap-2 text-sm font-semibold text-primary"><Sparkles className="size-4 shrink-0" />{n.badge}</p>
        <h1 className="mt-4 text-[32px] font-bold leading-tight text-foreground md:text-[44px]">{n.title}</h1>
        <p className="mt-5 text-xl text-foreground/70">{n.lede}</p>
        <p className="mt-6 border-s-2 border-primary ps-4 text-sm text-foreground/65">{n.note}</p>
        <img src={ogImg(lang)} alt="Accio Work" width={1200} height={630} className="mt-8 aspect-[1200/630] w-full rounded-lg object-cover" />

        <h2 className="mb-6 mt-12 text-3xl font-bold text-foreground">{n.featuresTitle}</h2>
        <ol className="space-y-8">
          {n.items.map(([title, body], i) => (
            <li key={title} className="border-b border-border pb-8">
              <p className="text-xs font-semibold text-primary" dir="ltr">0.40.0 · 25.11.2026</p>
              <h3 className="mt-2 text-2xl font-semibold leading-snug text-foreground">{i + 1}. {title}</h3>
              <p className="mt-3">{body}</p>
            </li>
          ))}
        </ol>

        <h2 className="mb-6 mt-12 text-3xl font-bold text-foreground">{n.workflowTitle}</h2>
        <ol className="list-decimal space-y-4 ps-6">{n.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        <div className="mt-6 overflow-hidden rounded-lg border border-border bg-muted/40">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
            <span className="text-sm font-semibold text-foreground">{n.promptLabel}</span>
            <Button variant="ghost" size="sm" onClick={copyBrief} className="h-auto whitespace-normal text-start">
              {copyState === "done" ? <Check /> : <Copy />}{copyState === "done" ? n.copied : n.copy}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed"><code>{n.prompt}</code></pre>
        </div>
        <p className="mt-2 text-sm text-foreground/70" role="status" aria-live="polite">{copyState === "error" ? n.copyError : copyState === "done" ? n.copied : ""}</p>

        <h2 className="mb-6 mt-12 text-3xl font-bold text-foreground">{n.limitsTitle}</h2>
        <ul className="list-disc space-y-4 ps-6">{n.limits.map((limit) => <li key={limit}>{limit}</li>)}</ul>
        <h2 className="mb-6 mt-12 text-3xl font-bold text-foreground">{n.faqTitle}</h2>
        {n.faq.map((f) => (
          <details key={f.q} className="border-b border-border py-5">
            <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
            <p className="mt-3">{f.a}</p>
          </details>
        ))}
        <section className="my-12 border-y border-border py-8">
          <h2 className="text-3xl font-bold leading-tight text-foreground">{n.ctaTitle}</h2>
          <p className="mt-3">{n.ctaText}</p>
          <Button asChild className="mt-5 h-auto max-w-full whitespace-normal px-6 py-3 text-start">
            <a href={go} target="_blank" rel="noopener noreferrer">{n.ctaBtn}<ArrowRight className="rtl:rotate-180" /></a>
          </Button>
        </section>
        <a href={DEC_UPDATES_SOURCE} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">{n.sourceLabel}</a>
        <h2 className="mb-5 mt-12 text-3xl font-bold text-foreground">{n.moreTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { path: PHOTO_PATH, title: photoNews(lang).title },
            { path: NOV_UPDATES_PATH, title: novUpdatesNews(lang).title },
          ].map((item) => (
            <a key={item.path} href={localizedPath(item.path, lang)} className="rounded-lg border border-border p-5 font-semibold text-foreground transition-colors hover:border-primary">{item.title}<ArrowRight className="mt-3 size-4 text-primary rtl:rotate-180" /></a>
          ))}
        </div>
      </article>
    </BlogShell>
  );
}