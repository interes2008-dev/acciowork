import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { PhotoSourcingArticle } from "@/components/news/PhotoSourcingArticle";
import { photoHead } from "@/lib/news-photo-sourcing";
export const Route = createFileRoute("/ru/blog/find-products-by-photo-china-compare-suppliers-accio")({
  head: () => photoHead("ru"),
  component: () => <I18nProvider><PhotoSourcingArticle lang="ru" /></I18nProvider>,
});
