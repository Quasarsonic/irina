import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { facebookUrl, isLocale, locales, withLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

const ageTones = [
  "from-[#fef8fc] to-[#f7cbe6]",
  "from-[#fce8f4] to-[#f0d0e4]",
  "from-[#f7cbe6]/90 to-[#fce8f4]",
  "from-[#f0d0e4] to-[#f7cbe6]",
] as const;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    alternates: {
      canonical: `/${lang}`,
      languages: { it: "/it", ru: "/ru", de: "/de", "x-default": "/it" },
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();
  const lang = locale as Locale;
  const dict = getDictionary(lang);

  return (
    <main>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src={site.heroBackground}
          alt=""
          fill
          className="photo-vibrant object-cover object-center"
          sizes="100vw"
          priority
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f7cbe6]/85 via-[#fce8f4]/50 to-[#fef8fc]/20"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,transparent_0%,#f7cbe6/20_70%)]"
          aria-hidden
        />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-20 lg:min-h-[88vh] lg:grid-cols-[1fr_minmax(16rem,22rem)] lg:gap-12 lg:pt-36 lg:pb-28">
          <div className="relative max-w-2xl text-foreground">
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-8 -inset-y-7 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_22%_48%,rgba(254,248,252,0.94)_0%,rgba(252,232,244,0.72)_52%,transparent_80%)] blur-xl"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground [text-shadow:0_0_14px_rgba(254,248,252,0.95)]">
                {dict.hero.eyebrow}
              </p>
              <div className="mt-4 flex items-center gap-4 sm:gap-6 lg:block">
                <h1 className="min-w-0 flex-1 font-heading text-4xl leading-[1.05] [text-shadow:0_0_22px_rgba(254,248,252,0.95),0_1px_1px_rgba(254,248,252,0.8)] sm:text-5xl lg:text-6xl">
                  {dict.hero.title}
                </h1>
                <div className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden rounded-xl border-2 border-white/35 shadow-[0_14px_32px_-10px_rgba(74,31,48,0.55)] ring-2 ring-white/10 sm:w-44 lg:hidden">
                  <Image
                    src={site.heroPortrait}
                    alt={dict.hero.portraitAlt}
                    fill
                    className="photo-vibrant object-cover object-top"
                    sizes="(max-width: 640px) 8rem, 11rem"
                    priority
                  />
                </div>
              </div>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground [text-shadow:0_0_18px_rgba(254,248,252,1),0_0_6px_rgba(254,248,252,0.95)]">
                {dict.hero.subtitle}
              </p>
            </div>
            <p className="mt-6 inline-flex max-w-full flex-col overflow-hidden rounded-3xl border border-border bg-white/50 text-sm font-semibold text-foreground shadow-sm sm:flex-row sm:rounded-full">
              <span className="bg-white/90 px-4 py-2">{dict.trialLesson}</span>
              <span className="bg-muted/80 px-4 py-2">{dict.offer.priceTitle}</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={withLocale(lang, "#contatti")}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "border border-primary/20 bg-primary/15 text-foreground hover:bg-primary/25",
                )}
              >
                {dict.hero.book}
              </Link>
              <Link
                href={withLocale(lang, "#offerta")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-primary/20 bg-white/80 text-foreground hover:bg-muted",
                )}
              >
                {dict.hero.seeOffer}
              </Link>
            </div>
            <p className="mt-10 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {dict.hero.place}
            </p>
          </div>

          <figure className="hidden w-full lg:block lg:justify-self-end">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-white/35 shadow-[0_20px_50px_-12px_rgba(74,31,48,0.55)] ring-4 ring-white/10">
              <Image
                src={site.heroPortrait}
                alt={dict.hero.portraitAlt}
                fill
                className="photo-vibrant object-cover object-top"
                sizes="22rem"
                priority
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="border-y border-border/60 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={dict.why.eyebrow}
            title={dict.why.title}
            description={dict.why.description}
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {dict.pillars.map((pillar) => (
              <Card
                key={pillar.title}
                className="border-border/70 bg-card/80 shadow-sm transition-shadow hover:shadow-md"
              >
                <CardHeader className="space-y-3">
                  <CardTitle className="font-heading text-2xl font-normal">{pillar.title}</CardTitle>
                  <p className="text-sm font-semibold text-secondary">{pillar.lead}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                  <Link
                    href={withLocale(lang, pillar.href)}
                    className="text-sm font-semibold text-foreground/80 hover:text-foreground"
                  >
                    {pillar.cta} →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="offerta"
        className="scroll-mt-24 border-b border-border/60 bg-muted/25 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow={dict.offer.eyebrow}
            title={dict.offer.title}
            description={dict.offer.description}
          />
          <Card className="border-primary/20 shadow-md">
            <CardHeader>
              <CardTitle className="font-heading text-3xl font-normal text-foreground">
                {dict.offer.priceTitle}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{dict.offer.priceNote}</p>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <ul className="space-y-2 text-foreground">
                {dict.offer.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="percorsi" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={dict.paths.eyebrow}
            title={dict.paths.title}
            description={dict.paths.description}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.ageGroups.map((group, index) => (
              <article
                key={group.title}
                className="group overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
              >
                <div
                  className={cn(
                    "flex h-36 items-end bg-gradient-to-br p-5 text-foreground",
                    ageTones[index],
                  )}
                >
                  <h3 className="font-heading text-2xl">{group.title}</h3>
                </div>
                <p className="p-5 text-sm leading-relaxed text-muted-foreground">{group.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {dict.offerings.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-muted/40 px-4 py-1.5 text-sm font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/30 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
          {dict.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl text-foreground sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="metodo" className="scroll-mt-24 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={dict.method.eyebrow}
            title={dict.method.title}
            description={dict.method.description}
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2">
            {dict.method.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
                <span className="text-sm font-semibold text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/20 py-14 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {dict.aboutTeaser.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl text-foreground sm:text-4xl">
              {dict.aboutTeaser.title}
            </h2>
            <p className="mt-4 text-muted-foreground">{dict.aboutTeaser.text}</p>
          </div>
          <Link
            href={withLocale(lang, "/chi-sono")}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "shrink-0 border-primary/20 bg-white/80 text-foreground hover:bg-muted",
            )}
          >
            {dict.aboutTeaser.cta}
          </Link>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/35 py-14 text-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {dict.trialLesson}
            </p>
            <h2 className="mt-2 font-heading text-3xl text-foreground sm:text-4xl">{dict.trial.title}</h2>
          </div>
          <Link
            href={withLocale(lang, "#contatti")}
            className={cn(
              buttonVariants({ size: "lg" }),
              "border border-primary/20 bg-primary/15 text-foreground hover:bg-primary/25",
            )}
          >
            {dict.trial.button}
          </Link>
        </div>
      </section>

      <section
        id="contatti"
        className="scroll-mt-24 border-t border-border/60 bg-muted/20 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow={dict.contact.eyebrow}
              title={dict.contact.title}
              description={dict.contact.description}
            />
            <Separator className="my-8" />
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-medium text-foreground">{dict.contact.email}</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">{dict.contact.area}</dt>
                <dd className="text-muted-foreground">{dict.hero.place}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">{dict.contact.instagram}</dt>
                <dd>
                  <Link
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.instagramHandle}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">{dict.contact.facebook}</dt>
                <dd>
                  <Link
                    href={facebookUrl(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.facebookHandle}
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
          <Card className="border-border/80 shadow-md [--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle className="font-heading text-2xl font-normal">{dict.contact.cardTitle}</CardTitle>
              <CardDescription>{dict.contact.cardDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm copy={dict.form} />
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
