"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Dictionary } from "@/lib/i18n/it";
import { site } from "@/lib/site";

type FormState = "idle" | "success" | "error";

export function ContactForm({ copy }: { copy: Dictionary["form"] }) {
  const [state, setState] = useState<FormState>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setState("error");
      return;
    }

    const subject = encodeURIComponent(`${copy.subject} — ${name}`);
    const body = encodeURIComponent(
      `${copy.bodyName}: ${name}\n${copy.bodyEmail}: ${email}\n\n${copy.bodyMessage}:\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setState("success");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{copy.name}</Label>
          <Input
            id="name"
            name="name"
            required
            placeholder={copy.namePlaceholder}
            className="h-11 bg-background px-3"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{copy.email}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={copy.emailPlaceholder}
            autoComplete="email"
            className="h-11 bg-background px-3"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{copy.message}</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder={copy.messagePlaceholder}
          className="min-h-36 resize-y bg-background px-3 py-3"
        />
      </div>
      <div className="flex flex-col-reverse gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          className={state === "idle" ? "hidden sm:block sm:flex-1" : "text-sm sm:flex-1"}
          aria-live="polite"
        >
          {state === "success" ? (
            <p className="text-muted-foreground" role="status">
              {copy.success}
            </p>
          ) : null}
          {state === "error" ? (
            <p className="text-destructive" role="alert">
              {copy.error}
            </p>
          ) : null}
        </div>
        <Button type="submit" size="lg" className="h-11 w-full px-5 sm:w-auto">
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}
