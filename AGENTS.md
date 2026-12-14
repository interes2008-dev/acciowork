# Project architecture rules

- Build localized internal URLs through the shared helpers in `src/lib/i18n.tsx` so every supported language follows one prefix rule and new languages cannot silently fall back to English.
- Keep product-news articles as static localized pages (content JSON per language under `src/lib/news-*/`, one route per language) so they stay online even when the database is unavailable.
- Keep the Chinese seller/factory series (`src/lib/news-zh-sellers/`) as zh-only static pages without cross-language hreflang, because its audience (Chinese exporters) differs from the buyer-focused content in other languages.
- Use the shared article SEO formatter for static and database-backed blog articles so search and social metadata preserve the article language and subject without injecting unrelated sourcing terms.
- Render database-backed article content from the original article data, not the SEO formatter output, so metadata branding and summarization cannot alter the visible headline or introduction.

- Single-language editorial guides use static content and a dedicated localized route with only a canonical URL, not alternates for nonexistent translations, so indexing never advertises missing pages.

- Keep homepage start-action translations and the referral destination in one browser-safe module so all localized entry buttons describe the same actual destination.

- Keep the homepage sourcing task in a small localized component; explicitly distinguish task templates from verified product results and preserve the shared referral URL.

- Preserve original publication dates when updating static news; pass a separate modification date to shared metadata so search engines can distinguish updates from new publications.
