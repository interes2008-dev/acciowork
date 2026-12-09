type ArticleText = { title: string; description: string; seoTitle?: string; keywords?: string[] };

const TERMS: Record<string, { sourcing: string; suppliers: string; agent: string }> = {
  en: { sourcing: "sourcing in China", suppliers: "China suppliers", agent: "AI sourcing agent" },
  ru: { sourcing: "закупки в Китае", suppliers: "поставщики из Китая", agent: "ИИ-агент для закупок" },
  de: { sourcing: "Beschaffung in China", suppliers: "Lieferanten aus China", agent: "KI-Beschaffungsagent" },
  it: { sourcing: "approvvigionamento in Cina", suppliers: "fornitori cinesi", agent: "agente IA per acquisti" },
  es: { sourcing: "compras en China", suppliers: "proveedores de China", agent: "agente de compras con IA" },
  zh: { sourcing: "中国采购", suppliers: "中国供应商", agent: "AI采购智能体" },
  pt: { sourcing: "compras na China", suppliers: "fornecedores da China", agent: "agente de compras com IA" },
  hi: { sourcing: "चीन से सोर्सिंग", suppliers: "चीनी सप्लायर", agent: "एआई सोर्सिंग एजेंट" },
  fr: { sourcing: "approvisionnement en Chine", suppliers: "fournisseurs chinois", agent: "agent IA de sourcing" },
  ar: { sourcing: "التوريد من الصين", suppliers: "موردون من الصين", agent: "وكيل ذكاء اصطناعي للتوريد" },
};

const clean = (text: string) => text.replace(/\s+/g, " ").trim();
const brandTitle = (text: string) => {
  const title = clean(text);
  return /accio\s*work/i.test(title) ? title : `${title} | Accio Work`;
};

/** Preserve each article's subject and language; never force sourcing terms onto unrelated news. */
export function articleSeo<T extends ArticleText>(article: T, lang: string, audience: "buyer" | "seller" = "buyer"): T & { seoTitle: string; keywords: string[] } {
  const source = `${article.title} ${article.description} ${(article.keywords ?? []).join(" ")}`;
  const terms = audience === "buyer" ? TERMS[lang] : undefined;
  const sourcing = /sourc|procure|supplier|закуп|поставщик|采购|供应商|beschaffung|lieferant|approvvigion|fornitor|proveedor|compras|fornecedor|approvisionnement|fournisseur|التوريد|مورد|सोर्सिंग|सप्लायर/i.test(source);
  const china = /china|chinese|кита|中国|cinesi|cina|الصين|चीन/i.test(source);
  const ai = /\bai\b|\bia\b|\bki\b|агент|\bИИ\b|智能体|الذكاء|ذكاء|एआई|agent/i.test(source);
  const keywords = ["Accio Work", ...(article.keywords ?? []), ...(sourcing && terms ? [terms.suppliers, ...(china ? [terms.sourcing] : []), ...(ai ? [terms.agent] : [])] : [])];
  const seen = new Set<string>();
  let description = clean(article.description);
  if (!/accio\s*work/i.test(description)) description = `Accio Work: ${description}`;
  // Keep complete sentences when an authored description is unnecessarily long.
  if (description.length > 180) {
    const sentences = description.match(/[^.!?。！？]+[.!?。！？]+(?:\s|$)|[^.!?。！？]+$/gu) ?? [description];
    let summary = "";
    for (const sentence of sentences) {
      if ((summary + sentence).trim().length > 180) break;
      summary += sentence;
    }
    if (summary.trim()) description = summary.trim();
  }
  return {
    ...article,
    title: brandTitle(article.title),
    seoTitle: brandTitle(article.seoTitle ?? article.title),
    description,
    keywords: keywords.filter((term) => {
      const key = clean(term).toLocaleLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  };
}