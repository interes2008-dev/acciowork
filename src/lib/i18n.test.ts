import { describe, expect, it } from "vitest";
import { localizedPath } from "./i18n";
import type { Lang } from "./translations";

describe("localized article addresses", () => {
  const cases: Array<[Lang, string]> = [
    ["en", "/blog/supplier-check"],
    ["ru", "/ru/blog/supplier-check"],
    ["de", "/de/blog/supplier-check"],
    ["it", "/it/blog/supplier-check"],
    ["es", "/es/blog/supplier-check"],
    ["zh", "/zh/blog/supplier-check"],
    ["pt", "/pt/blog/supplier-check"],
    ["hi", "/hi/blog/supplier-check"],
    ["fr", "/fr/blog/supplier-check"],
    ["ar", "/ar/blog/supplier-check"],
  ];
  it.each(cases)("keeps %s articles in their own language", (lang, expected) => {
    expect(localizedPath("/blog/supplier-check", lang)).toBe(expected);
  });
});