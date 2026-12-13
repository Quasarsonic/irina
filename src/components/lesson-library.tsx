"use client";

import { useMemo, useState } from "react";
import { Play } from "lucide-react";
import {
  lessonCategories,
  lessonMediaBase,
  lessons,
  type LessonCategory,
} from "@/lib/lessons";
import { cn } from "@/lib/utils";

function mediaUrl(slug: string, ext: "webm" | "webp") {
  return `${lessonMediaBase.replace(/\/$/, "")}/${slug}.${ext}`;
}

export function LessonLibrary() {
  const [category, setCategory] = useState<LessonCategory>("tutti");
  const [activeSlug, setActiveSlug] = useState<string>(lessons[0].slug);

  const visible = useMemo(
    () =>
      category === "tutti"
        ? lessons
        : lessons.filter((lesson) => lesson.category === category),
    [category],
  );

  const active = visible.find((lesson) => lesson.slug === activeSlug) ?? visible[0];

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtra le lezioni"
      >
        {lessonCategories.map((item) => {
          const count =
            item.id === "tutti"
              ? lessons.length
              : lessons.filter((lesson) => lesson.category === item.id).length;
          const selected = category === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setCategory(item.id);
                const next =
                  item.id === "tutti"
                    ? lessons
                    : lessons.filter((lesson) => lesson.category === item.id);
                if (!next.some((lesson) => lesson.slug === activeSlug)) {
                  setActiveSlug(next[0].slug);
                }
              }}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                selected
                  ? "border-primary/25 bg-primary/15 text-foreground"
                  : "border-border bg-white/80 text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <span className="ml-1.5 text-xs font-medium opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {active ? (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
          {lessonMediaBase ? (
            <video
              key={active.slug}
              controls
              playsInline
              preload="metadata"
              poster={mediaUrl(active.slug, "webp")}
              className="aspect-video w-full bg-[#3a2430]"
            >
              <source src={mediaUrl(active.slug, "webm")} type="video/webm" />
            </video>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#f7cbe6] via-[#e991b8] to-[#a85575] text-white">
              <span className="flex size-14 items-center justify-center rounded-full bg-white/25">
                <Play className="size-6 fill-white" />
              </span>
              <p className="text-sm font-medium">Video in preparazione</p>
            </div>
          )}
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
            <div>
              <p className="font-heading text-2xl text-foreground">{active.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{active.author}</p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {lessonCategories.find((item) => item.id === active.category)?.label}
            </p>
          </figcaption>
        </figure>
      ) : null}

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((lesson) => {
          const selected = lesson.slug === active?.slug;
          return (
            <li key={lesson.slug}>
              <button
                type="button"
                onClick={() => setActiveSlug(lesson.slug)}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  "w-full overflow-hidden rounded-2xl border bg-card text-left shadow-sm transition-colors",
                  selected
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border/70 hover:border-primary/40",
                )}
              >
                <span className="relative block aspect-video bg-gradient-to-br from-[#f7cbe6] to-[#c96a94]">
                  {lessonMediaBase ? (
                    // Posters live on R2, outside the Next image optimizer.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={mediaUrl(lesson.slug, "webp")}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-white/90">
                      <Play className="size-8 fill-white/80" />
                    </span>
                  )}
                </span>
                <span className="block px-4 py-3">
                  <span className="block font-medium text-foreground">{lesson.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {lesson.author}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
