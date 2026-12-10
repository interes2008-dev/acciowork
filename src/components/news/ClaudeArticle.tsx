import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { BlogShell } from "@/components/blog/BlogShell";
import { Button } from "@/components/ui/button";
import { localizedPath } from "@/lib/i18n";
import { ogImg } from "@/lib/sourcing-i18n";
import { CLAUDE_SLUG, CLAUDE_SOURCES, claudeNews } from "@/lib/news-claude";
import { PHOTO_PATH, photoNews } from "@/lib/news-photo-sourcing";

export function ClaudeArticle() {
  const n = claudeNews;
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copyPrompt() {
    try { await navigator.clipboard.writeText(n.prompt); setCopied(true); setError(false); }
    catch { setError(true); }
  }
  return <BlogShell><article className="mx-auto max-w-3xl break-words text-lg leading-relaxed text-foreground/85">
    <p className="text-sm font-semibold text-primary">{n.badge}</p>
    <h1 className="mt-4 text-3xl font-bold leading-tight text-foreground md:text-5xl">{n.title}</h1>
    <p className="mt-5 text-xl text-foreground/70">{n.lede}</p>
    <p className="mt-6 border-s-2 border-primary ps-4 text-sm text-foreground/65">{n.note}</p>
    <img src={ogImg("ru")} alt="Accio Work — рабочая платформа ИИ-агентов" width={1200} height={630} className="mt-8 aspect-[1200/630] w-full rounded-lg object-cover" />
    <nav aria-label="Содержание статьи" className="my-10 border-y border-border py-6">
      <h2 className="mb-3 text-xl font-semibold text-foreground">В этой статье</h2>
      <ul className="space-y-2 text-base">{n.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-primary underline underline-offset-4">{s.title}</a></li>)}</ul>
    </nav>
    {n.sections.map((s) => <section key={s.id} id={s.id} className="mt-10 scroll-mt-24">
      <h2 className="mb-5 text-2xl font-bold text-foreground md:text-3xl">{s.title}</h2>
      {s.paragraphs.map((p) => <p key={p} className="mt-4">{p}</p>)}
    </section>)}
    <h2 className="mb-5 mt-12 text-3xl font-bold text-foreground">Готовый запрос: сравнение предложений</h2>
    <div className="overflow-hidden rounded-lg border border-border bg-muted/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <span className="text-sm font-semibold">{n.promptLabel}</span>
        <Button variant="ghost" size="sm" onClick={copyPrompt}>{copied ? <Check /> : <Copy />}{copied ? "Скопировано" : "Копировать"}</Button>
      </div>
      <pre className="whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed"><code>{n.prompt}</code></pre>
    </div>
    <p role="status" aria-live="polite" className="mt-2 text-sm">{error ? "Не удалось скопировать. Выделите текст запроса вручную." : copied ? "Запрос скопирован." : ""}</p>
    <h2 className="mb-5 mt-12 text-3xl font-bold text-foreground">Частые вопросы</h2>
    {n.faq.map((f) => <details key={f.q} className="border-b border-border py-5"><summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary><p className="mt-3">{f.a}</p></details>)}
    <section className="my-12 border-y border-border py-8">
      <h2 className="text-3xl font-bold leading-tight text-foreground">Попробуйте на своей задаче закупок</h2>
      <p className="mt-3">Откройте Accio Work, выберите доступного агента и сравните несколько предложений по готовому запросу. Перед запуском проверьте условия доступа и квоту аккаунта.</p>
      <Button asChild className="mt-5 h-auto max-w-full whitespace-normal px-6 py-3 text-start"><a href={`/api/public/go?src=${CLAUDE_SLUG}&lang=ru`} target="_blank" rel="noopener noreferrer">Попробовать Accio Work<ArrowRight /></a></Button>
    </section>
    <h2 className="mb-4 text-2xl font-bold text-foreground">Официальные источники</h2>
    <ul className="space-y-3 text-base">{CLAUDE_SOURCES.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{s.title}</a></li>)}</ul>
    <h2 className="mb-5 mt-12 text-2xl font-bold text-foreground">Продолжить чтение</h2>
    <div className="grid gap-4 sm:grid-cols-2">{[
      { path: PHOTO_PATH, title: photoNews("ru").title },
      { path: "/blog/china-sourcing", title: "Закупки в Китае: проверка фабрик и расчёт себестоимости" },
    ].map((a) => <a key={a.path} href={localizedPath(a.path, "ru")} className="rounded-lg border border-border p-5 text-base font-semibold text-foreground hover:border-primary">{a.title}<ArrowRight className="mt-3 size-4 text-primary" /></a>)}</div>
  </article></BlogShell>;
}
