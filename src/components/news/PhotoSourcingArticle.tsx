import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlogShell } from "@/components/blog/BlogShell";
import { COPY_UI } from "@/components/news/NovUpdatesArticle";
import { localizedPath } from "@/lib/i18n";
import type { Lang } from "@/lib/translations";
import { pillarsFor } from "@/lib/sourcing-i18n";
import { PHOTO_SLUG, PHOTO_SOURCE, photoNews } from "@/lib/news-photo-sourcing";
import enImage from "@/assets/accio-story/accio-verified-suppliers-en.png.asset.json";
import ruImage from "@/assets/accio-story/accio-verified-suppliers.webp.asset.json";
import zhImage from "@/assets/accio-story/accio-verified-suppliers-zh.png.asset.json";

export function PhotoSourcingArticle({ lang }: { lang: Lang }) {
  const n = photoNews(lang);
  const [copied, setCopied] = useState(false);
  const [copyLabel, copiedLabel] = COPY_UI[lang] ?? ["Copy", "Copied"];
  const image = lang === "ru" ? ruImage : lang === "zh" ? zhImage : enImage;
  const go = `/api/public/go?src=${PHOTO_SLUG}&lang=${lang}`;
  const h2 = "mb-4 mt-10 text-2xl font-bold leading-tight text-foreground md:text-3xl";
  return (
    <BlogShell>
      <article className="mx-auto max-w-3xl break-words text-lg leading-relaxed text-foreground" dir={lang === "ar" ? "rtl" : "ltr"}>
        <p className="text-sm font-semibold text-primary">{n.badge} · <time dateTime="2026-12-02">{new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date("2026-12-02T00:00:00Z"))}</time></p>
        <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{n.title}</h1>
        <p className="mt-5 text-xl text-muted-foreground">{n.lede}</p>
        <h2 className={h2}>{n.introTitle}</h2>
        <p>{n.intro}</p>
        <figure className="my-8">
          <img src={image.url} alt={n.imageAlt} width="1536" height="1024" className="h-auto w-full rounded-lg" loading="lazy" />
          <figcaption className="mt-2 text-sm text-muted-foreground">{n.imageAlt}</figcaption>
        </figure>
        <h2 className={h2}>{n.stepsTitle}</h2>
        <ol className="space-y-6">
          {n.steps.map((step, i) => <li key={step.title}><h3 className="font-semibold">{i + 1}. {step.title}</h3><p className="mt-1 text-muted-foreground">{step.body}</p></li>)}
        </ol>
        <h2 className={h2}>{n.compareTitle}</h2>
        <table className="w-full table-fixed border-collapse text-base">
          <thead><tr>{n.columns.map((col, i) => <th key={col} scope="col" className={`border-b border-border bg-muted p-3 text-start ${i === 0 ? "w-2/5" : "w-3/5"}`}>{col}</th>)}</tr></thead>
          <tbody>{n.rows.map((row) => <tr key={row[0]}><th scope="row" className="border-b border-border p-3 text-start align-top font-medium">{row[0]}</th><td className="border-b border-border p-3 align-top text-muted-foreground">{row[1]}</td></tr>)}</tbody>
        </table>
        <h2 className={h2}>{n.promptTitle}</h2>
        <div className="rounded-lg border border-border bg-muted p-4">
          <Button variant="outline" onClick={async () => {
            try { await navigator.clipboard.writeText(n.prompt); setCopied(true); }
            catch { setCopied(false); }
          }}><span>{copied ? copiedLabel : copyLabel}</span>{copied ? <Check /> : <Copy />}</Button>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed"><code>{n.prompt}</code></pre>
        </div>
        <h2 className={h2}>{n.safetyTitle}</h2>
        <p>{n.safety}</p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {n.faq.map((f) => <details key={f.q} className="py-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-muted-foreground">{f.a}</p></details>)}
        </div>
        <section className="my-10 border-y border-border py-8">
          <h2 className="text-2xl font-bold">{n.ctaTitle}</h2><p className="mt-3 text-muted-foreground">{n.ctaText}</p>
          <Button asChild size="lg" className="mt-5 h-auto min-h-10 max-w-full whitespace-normal text-start"><a href={go} target="_blank" rel="noopener noreferrer">{n.cta}<ArrowRight className="rtl:rotate-180" /></a></Button>
        </section>
        <a href={lang === "zh" ? "https://www.accio-ai.com/work/documents/zh/changelog.html" : PHOTO_SOURCE} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground underline">{n.sourceLabel}</a>
        <h2 className={h2}>{n.moreTitle}</h2>
        <ul className="space-y-3">{pillarsFor(lang).slice(0, 3).map((g) => <li key={g.slug}><a href={localizedPath(`/blog/${g.slug}`, lang)} className="text-primary underline underline-offset-4">{g.title}</a></li>)}</ul>
      </article>
    </BlogShell>
  );
}