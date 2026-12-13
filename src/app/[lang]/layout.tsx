import type { Metadata } from "next";
import { DM_Serif_Display, Literata, Manrope, Work_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import "../globals.css";

const workSans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-cyr-sans",
  subsets: ["cyrillic", "latin"],
});

const literata = Literata({
  variable: "--font-cyr-heading",
  subsets: ["cyrillic", "latin"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: { default: dict.meta.title, template: `%s` },
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: dict.meta.ogLocale,
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${workSans.variable} ${dmSerif.variable} ${manrope.variable} ${literata.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <SiteHeader lang={lang as Locale} copy={dict.header} />
        {children}
        <SiteFooter lang={lang as Locale} copy={dict.footer} />
      </body>
    </html>
  );
}
