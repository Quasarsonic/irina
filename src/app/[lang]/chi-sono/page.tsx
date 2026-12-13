import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isLocale, locales, withLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/chi-sono">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    openGraph: {
      title: dict.meta.aboutTitle,
      description: dict.meta.aboutOg,
      locale: dict.meta.ogLocale,
      type: "website",
      images: [{ url: site.aboutPhoto, alt: dict.about.photoAlt }],
    },
    alternates: {
      canonical: `/${lang}/chi-sono`,
      languages: {
        it: "/it/chi-sono",
        ru: "/ru/chi-sono",
        de: "/de/chi-sono",
        "x-default": "/it/chi-sono",
      },
    },
  };
}

export default async function ChiSonoPage({ params }: PageProps<"/[lang]/chi-sono">) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();
  const lang = locale as Locale;
  const dict = getDictionary(lang);
  const about = dict.about;

  return (
    <main>
      <article className="border-b border-border/60 bg-muted/15 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(16rem,22rem)_1fr] lg:items-start lg:gap-14">
          <figure className="lg:sticky lg:top-28">
            <div className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md lg:max-w-none">
              <Image
                src={site.aboutPhoto}
                alt={about.photoAlt}
                fill
                className="photo-vibrant object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 22rem"
                priority
              />
            </div>
          </figure>

          <div className="min-w-0">
            <SectionHeading eyebrow={about.eyebrow} title={site.name} />
            <h2 className="mt-8 font-heading text-3xl leading-tight text-foreground sm:text-4xl">
              {about.headline}
            </h2>
            <p className="mt-3 text-lg font-medium text-muted-foreground">{about.subheadline}</p>

            <div className="mt-10 space-y-5 text-base leading-relaxed text-muted-foreground">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-10 rounded-2xl border border-border/80 bg-muted/30 p-6">
              <p className="font-heading text-xl leading-snug text-foreground">
                &ldquo;{about.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              <p className="font-heading text-xl text-foreground">{about.closingQuestion}</p>
              <p className="mt-2 text-muted-foreground">{about.closingCta}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "border border-primary/20 bg-primary/15 text-foreground hover:bg-primary/25",
                  )}
                >
                  {about.instagram} {site.instagramHandle}
                </Link>
                <Link
                  href={withLocale(lang, "#contatti")}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-primary/20 bg-white/80 text-foreground hover:bg-muted",
                  )}
                >
                  {about.book}
                </Link>
              </div>
            </div>

            <p className="mt-8">
              <Link
                href={`/${lang}`}
                className="text-sm font-semibold text-foreground/80 hover:text-foreground"
              >
                ← {about.back}
              </Link>
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
