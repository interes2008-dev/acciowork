import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { DecemberEventPage } from "@/components/events/DecemberEventPage";
import { decemberHead } from "@/lib/events-december";

export const Route = createFileRoute("/ru/events/accio-december-2026")({
  head: () => decemberHead("ru"),
  component: () => (
    <I18nProvider>
      <DecemberEventPage lang="ru" />
    </I18nProvider>
  ),
});
