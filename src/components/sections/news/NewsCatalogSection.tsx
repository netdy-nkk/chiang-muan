"use client";

import { useState } from "react";
import type { NewsPageDictionary } from "@/i18n/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

interface NewsCatalogSectionProps {
  content: NewsPageDictionary;
}

const PAGES = ["01", "02", "03"];

export function NewsCatalogSection({ content }: NewsCatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [activePage, setActivePage] = useState("01");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredArticles = content.articles.filter((article) => {
    const matchesCategory =
      activeCategory === "all" || article.categoryKey === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.categoryLabel.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="bg-cm-bg pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Filter Pills + Search Bar */}
        <div className="flex flex-col gap-4 border-b border-cm-border/70 pb-6 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="News categories"
            className="flex flex-wrap items-center gap-2"
          >
            {content.categories.map((cat) => {
              const isActive = cat.key === activeCategory;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-cm-dark text-white"
                      : "border border-cm-border bg-white text-cm-text-muted hover:border-cm-accent hover:text-cm-text"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={content.searchPlaceholder}
              aria-label={content.searchPlaceholder}
              className="w-full rounded-full border border-cm-border bg-white px-4 py-2 text-xs text-cm-text placeholder:text-cm-text-muted/70 focus:border-cm-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Featured Article (shown when browsing All without search query) */}
        {activeCategory === "all" && !normalizedQuery ? (
          <article className="mt-8 grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MediaPlaceholder
                aspectClass="aspect-[16/10]"
                caption={content.featured.imageCaption}
              />
            </div>

            <div className="flex flex-col items-start gap-3.5 lg:col-span-5">
              <div className="flex items-center gap-3">
                <Badge variant="solid">{content.featured.badge}</Badge>
                <span className="font-mono text-xs text-cm-text-muted">
                  {content.featured.date}
                </span>
              </div>

              <h2 className="text-2xl leading-snug font-extrabold tracking-tight text-cm-text sm:text-3xl">
                {content.featured.title}
              </h2>

              <p className="text-sm leading-7 text-cm-text-muted">
                {content.featured.excerpt}
              </p>

              <Button href="#news-list" variant="outline" size="sm" className="mt-1">
                {content.featured.cta}
              </Button>
            </div>
          </article>
        ) : null}

        {/* Editorial News List */}
        <div id="news-list" className="mt-10 sm:mt-12">
          {filteredArticles.length === 0 ? (
            <div className="rounded-xl border border-cm-border bg-cm-surface/60 px-6 py-12 text-center text-sm text-cm-text-muted">
              {content.emptyState}
            </div>
          ) : (
            <ul className="divide-y divide-cm-border border-y border-cm-border">
              {filteredArticles.map((article) => (
                <li key={article.id}>
                  <a
                    href="#news-list"
                    className="group flex flex-col gap-3 py-5 transition-colors hover:bg-cm-surface/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-[11px] font-medium text-cm-text-muted/75">
                        {article.index}
                      </span>
                      <h3 className="text-sm leading-snug font-bold text-cm-text transition-colors group-hover:text-cm-accent sm:text-base">
                        {article.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-4 pl-7 sm:justify-end sm:gap-5 sm:pl-0">
                      {article.hasPreview ? (
                        <MediaPlaceholder
                          aspectClass="aspect-[16/10]"
                          className="hidden w-24 shrink-0 md:flex"
                        />
                      ) : null}
                      <span className="text-xs text-cm-text-muted">
                        {article.categoryLabel}
                      </span>
                      <span className="font-mono text-xs whitespace-nowrap text-cm-text-muted/85">
                        {article.date}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-sm text-cm-text-muted transition-transform group-hover:translate-x-1 group-hover:text-cm-accent"
                      >
                        →
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pagination Bar */}
        <nav
          aria-label="Pagination"
          className="mt-8 flex items-center justify-center gap-3 font-mono text-xs text-cm-text-muted"
        >
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => setActivePage("01")}
            className="px-2 py-1 transition-colors hover:text-cm-accent cursor-pointer"
          >
            ←
          </button>
          {PAGES.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setActivePage(page)}
              aria-current={activePage === page ? "page" : undefined}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                activePage === page
                  ? "bg-cm-surface-alt font-bold text-cm-text"
                  : "hover:text-cm-accent"
              }`}
            >
              {page}
            </button>
          ))}
          <span aria-hidden="true">…</span>
          <button
            type="button"
            onClick={() => setActivePage("08")}
            aria-current={activePage === "08" ? "page" : undefined}
            className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
              activePage === "08"
                ? "bg-cm-surface-alt font-bold text-cm-text"
                : "hover:text-cm-accent"
            }`}
          >
            08
          </button>
          <button
            type="button"
            aria-label="Next page"
            onClick={() => setActivePage("02")}
            className="px-2 py-1 transition-colors hover:text-cm-accent cursor-pointer"
          >
            →
          </button>
        </nav>
      </div>
    </section>
  );
}
