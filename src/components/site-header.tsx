"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  localeLabels,
  locales,
  swapLocale,
  withLocale,
  type Locale,
} from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/it";

type SiteHeaderProps = {
  lang: Locale;
  copy: Dictionary["header"];
};

export function SiteHeader({ lang, copy }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  function changeLanguage(next: string) {
    if (next !== "it" && next !== "ru" && next !== "de") return;
    setOpen(false);
    router.push(swapLocale(pathname, next));
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        solid
          ? "border-primary/10 bg-background/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <SiteLogo
          href={`/${lang}`}
          priority
          sizes="(min-width: 640px) 80px, 64px"
          className="h-16 w-16 sm:h-20 sm:w-20"
        />

        <nav className="hidden items-center gap-6 md:flex" aria-label={copy.navLabel}>
          {copy.nav.map((item) => (
            <Link
              key={item.href}
              href={withLocale(lang, item.href)}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSelect
            lang={lang}
            label={copy.language}
            onChange={changeLanguage}
          />
          <Link
            href={withLocale(lang, "#contatti")}
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "border-primary/25 bg-primary/15 text-foreground hover:bg-primary/25",
            )}
          >
            {copy.enroll}
          </Link>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-label={open ? copy.closeMenu : copy.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label={copy.mobileLabel}>
            {copy.nav.map((item) => (
              <Link
                key={item.href}
                href={withLocale(lang, item.href)}
                className="rounded-md px-2 py-2 text-sm font-medium text-foreground hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <LanguageSelect
              lang={lang}
              label={copy.language}
              onChange={changeLanguage}
              className="mt-1"
            />
            <Link
              href={withLocale(lang, "#contatti")}
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-2 w-full border-primary/25 bg-primary/15 text-foreground hover:bg-primary/25",
              )}
            >
              {copy.enroll}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSelect({
  lang,
  label,
  onChange,
  className,
}: {
  lang: Locale;
  label: string;
  onChange: (next: string) => void;
  className?: string;
}) {
  return (
    <label className={cn("inline-flex items-center gap-2 text-xs font-semibold", className)}>
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        value={lang}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 rounded-lg border border-primary/25 bg-white/80 px-2 text-xs font-semibold text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {locales.map((code) => (
          <option key={code} value={code}>
            {localeLabels[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
