import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { DecemberEventPage } from "@/components/events/DecemberEventPage";
import { decemberHead } from "@/lib/events-december";

export const Route = createFileRoute("/de/events/accio-december-2026")({
  head: () => decemberHead("de"),
  component: () => (
    <I18nProvider>
      <DecemberEventPage lang="de" />
    </I18nProvider>
  ),
});
