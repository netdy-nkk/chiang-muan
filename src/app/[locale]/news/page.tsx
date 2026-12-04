import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NewsCatalogSection } from "@/components/sections/news/NewsCatalogSection";
import { NewsHeroSection } from "@/components/sections/news/NewsHeroSection";
import { NewsletterBand } from "@/components/sections/news/NewsletterBand";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface NewsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: NewsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dict = getDictionary(locale);
  return {
    title: dict.newsPage.meta.title,
    description: dict.newsPage.meta.description,
    alternates: {
      languages: {
        th: "/th/news",
        en: "/en/news",
      },
    },
  };
}

export default async function NewsPage({ params }: NewsPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar locale={locale} content={dict.nav} />

      <main className="flex-1">
        <NewsHeroSection content={dict.newsPage.hero} />
        <NewsCatalogSection content={dict.newsPage} />
        <NewsletterBand content={dict.newsPage.newsletter} />
      </main>

      <Footer content={dict.footer} />
    </div>
  );
}
