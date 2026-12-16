import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { ZhSellerArticle } from "@/components/news/ZhSellerArticle";
import { ZH_SELLER_ASSISTANT_MODIFIED, zhSellerHead } from "@/lib/news-zh-sellers";

export const Route = createFileRoute("/zh/blog/alibaba-business-assistant-accio-work-5-scenarios")({
  head: () => zhSellerHead("alibaba-business-assistant-accio-work-5-scenarios", ZH_SELLER_ASSISTANT_MODIFIED),
  component: () => (
    <I18nProvider>
      <ZhSellerArticle slug="alibaba-business-assistant-accio-work-5-scenarios" />
    </I18nProvider>
  ),
});
