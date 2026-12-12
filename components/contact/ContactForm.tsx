"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const inputClass =
  "w-full rounded-input border border-outline bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Conseil produit");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Merci d'indiquer votre nom et votre message.");
      return;
    }
    if (!email.trim() && phone.replace(/\D/g, "").length < 9) {
      setError("Merci d'indiquer un email ou un numéro de téléphone valide.");
      return;
    }
    setError("");
    setSent(true);
    setName("");
    setEmail("");
    setPhone("");
    setSubject("Conseil produit");
    setMessage("");
  }

  if (sent) {
    return (
      <div
        className="flex flex-col items-start gap-gutter-md rounded-card border border-outline bg-primary-container p-gutter-lg"
        role="status"
      >
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <div>
          <h3 className="font-headline text-headline-md text-on-primary-container">
            Message envoyé — merci !
          </h3>
          <p className="mt-1 font-body text-body-md text-on-primary-container">
            Notre équipe du showroom de Casablanca vous répond sous 24h ouvrées.
            Pour une demande urgente, appelez le{" "}
            <a
              href="tel:+212522394810"
              className="font-semibold underline underline-offset-2"
            >
              +212 522 39 48 10
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="inline-flex items-center justify-center rounded-full border border-primary bg-surface px-gutter-lg py-2 font-label text-label-md text-primary transition-colors hover:bg-primary hover:text-on-primary"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            Nom complet *
          </span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            Téléphone Maroc
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            className={`${inputClass} tabular-nums`}
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Sujet</span>
          <select
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={inputClass}
          >
            <option>Conseil produit</option>
            <option>Devis projet architecte</option>
            <option>Suivi de commande</option>
            <option>Garantie &amp; SAV</option>
            <option>Retour sous 14 jours</option>
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">
          Votre message *
        </span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          required
          placeholder="Décrivez votre projet, la pièce à éclairer ou votre demande…"
          className={`${inputClass} resize-y`}
        />
      </label>

      {error && (
        <p className="font-body text-body-sm text-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
      >
        <Send className="size-4" aria-hidden="true" />
        Envoyer le message
      </button>
    </form>
  );
}
