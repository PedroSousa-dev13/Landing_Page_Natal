import { Instagram, LogoMark, Mail, Snowflake, Tiktok, Youtube } from "./Icons";

const COLS = [
  {
    title: "Evento",
    links: [
      { label: "Lineup", href: "#lineup" },
      { label: "História", href: "#historia" },
      { label: "Galeria", href: "#galeria" },
      { label: "Lista VIP", href: "#lista" },
    ],
  },
  {
    title: "Info",
    links: [
      { label: "24 · 12 · 2026 · 20h00", href: "#countdown" },
      { label: "Zona Portuária · Porto", href: "#countdown" },
      { label: "Entrada +18", href: "#lista" },
      { label: "Imprensa", href: "#lista" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", Icon: Instagram },
  { label: "YouTube", Icon: Youtube },
  { label: "TikTok", Icon: Tiktok },
  { label: "Email", Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[60%] -translate-x-1/2 rounded-[50%] bg-neon-pink/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#hero" className="flex items-center gap-3">
              <LogoMark id="nv-logo-footer" className="h-10 w-10" />
              <span className="font-display text-2xl leading-none tracking-wide">
                NATAL <span className="text-neon-pink">NA</span> VICE
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-500">
              O evento que transforma a noite de 24 de Dezembro na melhor missão do ano.
              Feito com neon, neve e muito mau feitio.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#hero"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-neon-pink hover:text-neon-pink hover:shadow-[0_0_16px_rgba(255,46,136,.35)]"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm uppercase tracking-[0.3em] text-zinc-300">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-block py-1 text-sm text-zinc-500 transition hover:text-neon-cyan">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.3em] text-zinc-300">Newsletter</h3>
            <p className="mt-5 text-sm text-zinc-500">Junta-te à lista VIP e entra antes de toda a gente.</p>
            <a href="#lista" className="mt-4 inline-flex items-center gap-2 rounded-full border border-neon-pink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-neon-pink transition hover:bg-neon-pink hover:text-black">
              <Snowflake className="h-4 w-4" />
              Quero entrar
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center md:flex-row md:text-left">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            © 2026 Natal na Vice — projeto de demonstração. Não afiliado à Rockstar Games nem a terceiros.
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            Fotografias: Unsplash · Feito com Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}