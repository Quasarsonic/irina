import type { Metadata } from "next";
import Link from "next/link";
import { LessonLibrary } from "@/components/lesson-library";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Lezioni — ${site.name}`,
  description:
    "Video delle lezioni di pianoforte: esercizi, classici e brani del repertorio di Irina Tchermianina.",
  openGraph: {
    title: `Lezioni — ${site.name}`,
    description:
      "Ascolta gli esercizi e i brani del percorso di pianoforte, dal metodo ai classici.",
    locale: "it_IT",
    type: "website",
  },
};

export default function LezioniPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border/60 bg-muted/15 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Lezioni"
              title="I brani del percorso"
              description="Esercizi, classici e pagine di metodo. Scegli un filtro e avvia il video."
            />
            <div className="mt-10">
              <LessonLibrary />
            </div>
            <p className="mt-10">
              <Link
                href="/"
                className="text-sm font-semibold text-foreground/80 hover:text-foreground"
              >
                ← Torna alla home
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
