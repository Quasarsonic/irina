import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonLibrary } from "@/components/lesson-library";
import { SectionHeading } from "@/components/section-heading";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/lezioni">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.videoTitle,
    description: dict.meta.videoDescription,
    openGraph: {
      title: dict.meta.videoTitle,
      description: dict.meta.videoOg,
      locale: dict.meta.ogLocale,
      type: "website",
    },
    alternates: {
      canonical: `/${lang}/lezioni`,
      languages: {
        it: "/it/lezioni",
        ru: "/ru/lezioni",
        de: "/de/lezioni",
        "x-default": "/it/lezioni",
      },
    },
  };
}

export default async function VideoPage({ params }: PageProps<"/[lang]/lezioni">) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();
  const lang = locale as Locale;
  const video = getDictionary(lang).video;

  return (
    <main>
      <section className="border-b border-border/60 bg-muted/15 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={video.eyebrow}
            title={video.title}
            description={video.description}
          />
          <div className="mt-10">
            <LessonLibrary />
          </div>
          <p className="mt-10">
            <Link
              href={`/${lang}`}
              className="text-sm font-semibold text-foreground/80 hover:text-foreground"
            >
              ← {video.back}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
