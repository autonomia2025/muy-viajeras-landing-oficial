"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) {
      return;
    }

    // TODO: conectar a tabla newsletter_subscribers cuando exista en Supabase.
    console.log("Newsletter signup", { email });
    setSubmittedEmail(email);
    setEmail("");
  }

  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-lg border border-bubblegum bg-ruby-petals px-6 py-10 text-cream shadow-[0_22px_55px_rgba(46,37,48,0.18)] sm:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-pink-mist">
              Club Muy Viajeras
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Únete al club de viajeras
            </h2>
            <p className="mt-4 max-w-xl text-cream/80">
              Tips para armar tu maleta, novedades bonitas y promociones antes
              de que despeguen.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@email.com"
              className="h-14 rounded-full border border-pink-mist/40 bg-white px-5 text-sm font-medium text-ink outline-none transition placeholder:text-ink/40 focus:border-pink-mist focus:ring-2 focus:ring-pink-mist"
            />
            <button
              type="submit"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-cherry-soda px-6 text-sm font-bold text-white shadow-lg transition hover:bg-bubblegum hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-mist"
            >
              Suscribirme
              <ArrowRight aria-hidden="true" size={17} />
            </button>
            {submittedEmail ? (
              <p className="rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-pink-mist sm:col-span-2">
                Gracias, te esperamos con novedades viajeras.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
