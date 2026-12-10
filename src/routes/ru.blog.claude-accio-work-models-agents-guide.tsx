import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { ClaudeArticle } from "@/components/news/ClaudeArticle";
import { claudeHead } from "@/lib/news-claude";

export const Route = createFileRoute("/ru/blog/claude-accio-work-models-agents-guide")({
  head: claudeHead,
  component: () => <I18nProvider><ClaudeArticle /></I18nProvider>,
});
