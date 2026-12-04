import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ExploreBentoSection } from "@/components/sections/ExploreBentoSection";
import { FieldNotesSection } from "@/components/sections/FieldNotesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { NewsSection } from "@/components/sections/NewsSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { VisitCtaSection } from "@/components/sections/VisitCtaSection";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface LocaleHomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocaleHomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar locale={locale} content={dict.nav} />

      <main className="flex-1">
        <HeroSection locale={locale} content={dict.hero} />
        <StatsStrip content={dict.stats} />
        <MarqueeStrip items={dict.marquee} />
        <TimelineSection content={dict.timeline} />
        <ExploreBentoSection locale={locale} content={dict.explore} />
        <FieldNotesSection content={dict.fieldNotes} />
        <NewsSection locale={locale} content={dict.news} />
        <VisitCtaSection locale={locale} content={dict.visit} />
      </main>

      <Footer content={dict.footer} />
    </div>
  );
}
