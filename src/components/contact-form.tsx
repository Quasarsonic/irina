"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

type FormState = "idle" | "success" | "error";

export function ContactForm() {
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

    const subject = encodeURIComponent(`Richiesta lezione — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\nMessaggio:\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setState("success");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nome e cognome</Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Come posso chiamarti?"
            className="h-11 bg-background px-3"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="tua@email.it"
            autoComplete="email"
            className="h-11 bg-background px-3"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Messaggio</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Età, livello, obiettivi e giorni preferiti per le lezioni..."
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
              Grazie! Si aprirà il client email con il messaggio pronto da inviare.
            </p>
          ) : null}
          {state === "error" ? (
            <p className="text-destructive" role="alert">
              Compila tutti i campi prima di inviare.
            </p>
          ) : null}
        </div>
        <Button type="submit" size="lg" className="h-11 w-full px-5 sm:w-auto">
          Invia richiesta
        </Button>
      </div>
    </form>
  );
}
