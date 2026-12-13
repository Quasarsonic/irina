import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";
import { site } from "@/lib/site";

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
      <rect
        x="3.25"
        y="3.25"
        width="17.5"
        height="17.5"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M14.2 8.4V6.9c0-.7.4-.9 1.1-.9H16.8V3.4h-2.2C12.1 3.4 11 4.7 11 6.8v1.6H9.1v2.6H11V20.6h3.2v-9.6h2.2l.3-2.6h-2.5z"
      />
    </svg>
  );
}

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="border-t border-border/80 bg-muted/25 text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <SiteLogo sizes="112px" className="h-28 w-28" />
          <p className="mt-4 text-sm text-muted-foreground">
            Musicgravity by {site.name}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Link rapidi
          </p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/90">
            <li>
              <Link href="/#offerta" className="hover:text-foreground/70">
                Offerta
              </Link>
            </li>
            <li>
              <Link href="/chi-sono" className="hover:text-foreground/70">
                Chi sono
              </Link>
            </li>
            <li>
              <Link href="/#contatti" className="hover:text-foreground/70">
                Contatti
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Contatti
          </p>
          <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-5 items-center hover:text-foreground/70"
              >
                {site.email}
              </a>
            </li>
            <li>
              <Link
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-5 items-center gap-2 hover:text-foreground/70"
              >
                <InstagramLogo />
                {site.instagramHandle}
              </Link>
            </li>
            <li>
              <Link
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-5 items-center gap-2 hover:text-foreground/70"
              >
                <FacebookLogo />
                Facebook
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {year} {site.name}. {site.region}.
      </div>
    </footer>
  );
}
