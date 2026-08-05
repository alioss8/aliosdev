"use client";

import { useState, type FormEvent } from "react";
import { useScore } from "@/components/providers/ScoreProvider";

type Status = "idle" | "loading" | "success" | "error";

const fieldClassName =
  "focus:border-foreground/40 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { unlock } = useScore();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(result.error ?? "Bir şeyler ters gitti.");
        return;
      }

      setStatus("success");
      unlock("contact-click");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Bağlantı hatası, lütfen tekrar dene.");
    }
  }

  if (status === "success") {
    return (
      <p className="mt-8 max-w-md text-sm text-foreground/70">
        Mesajın için teşekkürler — en kısa sürede dönüş yapacağım.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex max-w-md flex-col gap-3"
    >
      <p className="text-sm font-medium text-foreground/60">
        ya da doğrudan buradan yaz
      </p>
      <input
        name="name"
        required
        placeholder="Adın"
        className={fieldClassName}
      />
      <input
        name="email"
        type="email"
        required
        placeholder="E-posta adresin"
        className={fieldClassName}
      />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Mesajın"
        className={fieldClassName}
      />
      {status === "error" && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="focus-visible:ring-foreground/40 w-fit rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none disabled:opacity-50"
      >
        {status === "loading" ? "Gönderiliyor..." : "Mesaj Gönder"}
      </button>
    </form>
  );
}
