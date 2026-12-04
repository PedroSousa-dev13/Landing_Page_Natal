"use client";

import { useState } from "react";
import { Mail, Snowflake, Star, Ticket } from "./Icons";
import Reveal from "./Reveal";

/* validação real, em vez de um `includes("@")` que aceita "@" */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Introduz um endereço de email válido.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <section id="lista" aria-labelledby="lista-titulo" className="section relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(255,46,136,.16),transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl px-5">
        <Reveal y={36}>
          {/* bilhete */}
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-ink-3 to-ink p-8 shadow-2xl sm:p-12">
            <div className="hazard absolute inset-x-0 top-0 h-2 rounded-t-2xl" />

            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-neon-pink/50 px-4 py-1 text-[10px] uppercase tracking-[0.35em] text-neon-pink">
                <Ticket className="h-3.5 w-3.5" /> Lista VIP
              </span>
              <h2 id="lista-titulo" className="mt-5 font-display text-4xl leading-tight tracking-wide sm:text-5xl">
                ENTRA NA LISTA, <span className="text-neon-gold glow-gold">SAI DO FRIO</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400">
                Deixa o teu email. Avisamos quando os bilhetes saírem — e quem está na lista entra
                <span className="text-white"> antes de toda a gente</span>.
              </p>
            </div>

            {sent ? (
              <div className="fx-in mx-auto mt-8 max-w-md rounded-xl border border-neon-green/40 bg-neon-green/10 p-6 text-center" role="status" style={{ animationDelay: "0s" }}>
                <Star className="mx-auto h-8 w-8 text-neon-green" />
                <p className="mt-3 font-display text-xl tracking-wide text-neon-green">ESTÁS DENTRO</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Confirmamos por email assim que os bilhetes para 24.12 estiverem disponíveis.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <label htmlFor="lista-email" className="sr-only">
                    Endereço de email
                  </label>
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="lista-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="o.teu@email.com"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "lista-erro" : "lista-aviso"}
                    className={`w-full rounded-full border bg-black/40 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:shadow-[0_0_20px_rgba(255,46,136,.25)] ${
                      error ? "border-neon-pink" : "border-white/15 focus:border-neon-pink"
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2 rounded-full bg-neon-pink px-7 py-3.5 font-display text-sm tracking-wider text-black box-glow transition hover:scale-105 hover:bg-neon-gold"
                >
                  SUBSCREVER
                  <Snowflake className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>
              </form>
            )}

            {/* anunciado por leitores de ecrã quando muda */}
            <p aria-live="polite" className="sr-only">
              {sent ? "Subscrição confirmada." : error}
            </p>

            {error && (
              <p id="lista-erro" className="mx-auto mt-3 max-w-md text-center text-xs text-neon-pink">
                {error}
              </p>
            )}

            {!sent && !error && (
              <p id="lista-aviso" className="mt-5 text-center text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                Zero spam. Avisamos-te quando os bilhetes saírem e nada mais.
              </p>
            )}

            {/* perfurações de bilhete */}
            <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-ink-2" />
            <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-ink-2" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}