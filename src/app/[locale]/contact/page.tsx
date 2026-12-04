import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFaqSection } from "@/components/sections/contact/ContactFaqSection";
import { ContactHeroFormSection } from "@/components/sections/contact/ContactHeroFormSection";
import { ContactInfoMapSection } from "@/components/sections/contact/ContactInfoMapSection";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dict = getDictionary(locale);
  return {
    title: dict.contactPage.meta.title,
    description: dict.contactPage.meta.description,
    alternates: {
      languages: {
        th: "/th/contact",
        en: "/en/contact",
      },
    },
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar locale={locale} content={dict.nav} />

      <main className="flex-1">
        <ContactHeroFormSection
          hero={dict.contactPage.hero}
          form={dict.contactPage.form}
        />
        <ContactInfoMapSection
          infoStrip={dict.contactPage.infoStrip}
          map={dict.contactPage.map}
        />
        <ContactFaqSection content={dict.contactPage.faq} />
      </main>

      <Footer content={dict.footer} />
    </div>
  );
}
