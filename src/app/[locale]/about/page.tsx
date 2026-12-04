import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { AboutMilestonesSection } from "@/components/sections/about/AboutMilestonesSection";
import { AboutMissionSection } from "@/components/sections/about/AboutMissionSection";
import { AboutPeopleSection } from "@/components/sections/about/AboutPeopleSection";
import { AboutStorySection } from "@/components/sections/about/AboutStorySection";
import { VisitCtaSection } from "@/components/sections/VisitCtaSection";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dict = getDictionary(locale);
  return {
    title: dict.about.meta.title,
    description: dict.about.meta.description,
    alternates: {
      languages: {
        th: "/th/about",
        en: "/en/about",
      },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar locale={locale} content={dict.nav} />

      <main className="flex-1">
        <AboutHeroSection content={dict.about.hero} />
        <AboutStorySection content={dict.about.story} />
        <AboutMilestonesSection content={dict.about.milestones} />
        <AboutMissionSection content={dict.about.mission} />
        <AboutPeopleSection content={dict.about.people} />
        <VisitCtaSection locale={locale} content={dict.visit} />
      </main>

      <Footer content={dict.footer} />
    </div>
  );
}
