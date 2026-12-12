"use client";

import { useState } from "react";
import { Check, Tag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/format";

export function PromoForm({ className }: { className?: string }) {
  const { promo, applyPromo, clearPromo } = useCart();
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = applyPromo(input);
    setFeedback(result);
    if (result.ok) setInput("");
  }

  return (
    <form onSubmit={submit} className={cn("flex flex-col gap-gutter-sm", className)}>
      <div className="flex items-center gap-gutter-sm">
        <div className="relative flex-1">
          <Tag
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant"
            aria-hidden="true"
          />
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Code promo (ex: CORAL10)"
            aria-label="Code promo"
            className="w-full rounded-full border border-outline bg-surface-container py-gutter-sm pl-9 pr-gutter-md font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary px-gutter-md py-gutter-sm font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
        >
          Appliquer
        </button>
      </div>

      {feedback && (
        <p
          className={cn(
            "font-body text-body-sm",
            feedback.ok ? "flex items-center gap-1 text-primary" : "text-error",
          )}
          role="status"
        >
          {feedback.ok && <Check className="size-3.5" />}
          {feedback.message}
        </p>
      )}

      {promo && !feedback && (
        <p className="flex items-center justify-between gap-2 font-body text-body-sm text-primary">
          <span className="flex items-center gap-1">
            <Check className="size-3.5" />
            Code {promo} appliqué (-10 %)
          </span>
          <button
            type="button"
            className="underline underline-offset-2 hover:text-primary-hover"
            onClick={() => {
              clearPromo();
              setFeedback(null);
              setInput("");
            }}
          >
            Retirer
          </button>
        </p>
      )}
    </form>
  );
}
