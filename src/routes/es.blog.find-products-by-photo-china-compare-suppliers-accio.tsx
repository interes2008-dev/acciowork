import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { PhotoSourcingArticle } from "@/components/news/PhotoSourcingArticle";
import { photoHead } from "@/lib/news-photo-sourcing";
export const Route = createFileRoute("/es/blog/find-products-by-photo-china-compare-suppliers-accio")({
  head: () => photoHead("es"),
  component: () => <I18nProvider><PhotoSourcingArticle lang="es" /></I18nProvider>,
});
