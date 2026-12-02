import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { PhotoSourcingArticle } from "@/components/news/PhotoSourcingArticle";
import { photoHead } from "@/lib/news-photo-sourcing";
export const Route = createFileRoute("/ar/blog/find-products-by-photo-china-compare-suppliers-accio")({
  head: () => photoHead("ar"),
  component: () => <I18nProvider><PhotoSourcingArticle lang="ar" /></I18nProvider>,
});
