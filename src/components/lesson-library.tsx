"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { lessonMediaBase, lessons } from "@/lib/lessons";
import { cn } from "@/lib/utils";

function mediaUrl(slug: string, ext: "webm" | "webp") {
  return `${lessonMediaBase.replace(/\/$/, "")}/${slug}.${ext}`;
}

function releaseVideo(video: HTMLVideoElement | null) {
  if (!video) return;
  video.pause();
  video.querySelectorAll("source").forEach((source) => {
    source.removeAttribute("src");
  });
  video.removeAttribute("src");
  video.load();
}

export function LessonLibrary() {
  const [activeSlug, setActiveSlug] = useState<string>(lessons[0].slug);
  const playerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = lessons.find((lesson) => lesson.slug === activeSlug) ?? lessons[0];

  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const source = video.querySelector("source");
    const src = mediaUrl(active.slug, "webm");
    if (source && source.getAttribute("src") !== src) {
      source.setAttribute("src", src);
      video.load();
    }
    return () => {
      releaseVideo(video);
    };
  }, [active.slug]);

  function selectLesson(slug: string) {
    if (slug !== active.slug) {
      releaseVideo(videoRef.current);
    }
    setActiveSlug(slug);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <figure
        ref={playerRef}
        className="scroll-mt-28 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm"
      >
        <video
          key={active.slug}
          ref={videoRef}
          controls
          playsInline
          preload="none"
          poster={mediaUrl(active.slug, "webp")}
          className="aspect-video w-full bg-[#3a2430]"
        >
          <source src={mediaUrl(active.slug, "webm")} type="video/webm" />
        </video>
        <figcaption className="px-5 py-4">
          <p className="font-heading text-2xl text-foreground">{active.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{active.author}</p>
        </figcaption>
      </figure>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const selected = lesson.slug === active.slug;
          return (
            <li key={lesson.slug}>
              <button
                type="button"
                onClick={() => selectLesson(lesson.slug)}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  "w-full overflow-hidden rounded-2xl border bg-card text-left shadow-sm transition-colors",
                  selected
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border/70 hover:border-primary/40",
                )}
              >
                <span className="relative block aspect-video bg-gradient-to-br from-[#f7cbe6] to-[#c96a94]">
                  {/* Posters are static files, outside the Next image optimizer. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mediaUrl(lesson.slug, "webp")}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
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
