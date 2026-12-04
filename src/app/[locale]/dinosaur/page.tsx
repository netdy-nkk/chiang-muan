import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BoneArchiveSection } from "@/components/sections/dinosaur/BoneArchiveSection";
import { DigToMuseumSection } from "@/components/sections/dinosaur/DigToMuseumSection";
import { DinosaurHeroSection } from "@/components/sections/dinosaur/DinosaurHeroSection";
import { ReferencesSection } from "@/components/sections/dinosaur/ReferencesSection";
import { ScientificDataSection } from "@/components/sections/dinosaur/ScientificDataSection";
import { SkeletonExplorerSection } from "@/components/sections/dinosaur/SkeletonExplorerSection";
import { VisitCtaSection } from "@/components/sections/VisitCtaSection";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface DinosaurPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: DinosaurPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dict = getDictionary(locale);
  return {
    title: dict.dinosaurPage.meta.title,
    description: dict.dinosaurPage.meta.description,
    alternates: {
      languages: {
        th: "/th/dinosaur",
        en: "/en/dinosaur",
      },
    },
  };
}

export default async function DinosaurPage({ params }: DinosaurPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar locale={locale} content={dict.nav} />

      <main className="flex-1">
        <DinosaurHeroSection locale={locale} content={dict.dinosaurPage.hero} />
        <SkeletonExplorerSection content={dict.dinosaurPage.skeleton} />
        <ScientificDataSection content={dict.dinosaurPage.science} />
        <BoneArchiveSection
          header={dict.dinosaurPage.archive}
          bones={dict.dinosaurPage.skeleton.bones}
        />
        <DigToMuseumSection content={dict.dinosaurPage.digProcess} />
        <ReferencesSection content={dict.dinosaurPage.references} />
        <VisitCtaSection locale={locale} content={dict.visit} />
      </main>

      <Footer content={dict.footer} />
    </div>
  );
}
