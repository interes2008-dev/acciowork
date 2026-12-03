import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { DecUpdatesArticle } from "@/components/news/DecUpdatesArticle";
import { decUpdatesHead } from "@/lib/news-dec-updates";

export const Route = createFileRoute("/ar/blog/accio-work-december-2026-updates")({
  head: () => decUpdatesHead("ar"),
  component: () => <I18nProvider><DecUpdatesArticle lang="ar" /></I18nProvider>,
});
