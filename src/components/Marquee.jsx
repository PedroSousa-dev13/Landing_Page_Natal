import { Snowflake } from "./Icons";

const WORDS = [
  "NATAL NA VICE",
  "24 DEZEMBRO · 20H00",
  "NEVE GARANTIDA",
  "BILHETES LIMITADOS",
  "ZONA PORTUÁRIA",
  "APARECE E BRILHA",
];

function Row({ reverse = false, outline = false, decorative = false }) {
  return (
    <div
      className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
      aria-hidden={decorative || undefined}
    >
      {/* duas cópias para o loop ser contínuo — só a primeira é lida */}
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={k === 1 || undefined}>
          {WORDS.map((w) => (
            <span key={w} className="flex items-center gap-10">
              <span
                className={`font-display text-2xl tracking-wide sm:text-3xl ${
                  outline ? "text-outline-thin" : "text-neon-gold drop-shadow-[0_0_14px_rgba(255,209,102,.35)]"
                }`}
              >
                {w}
              </span>
              <Snowflake className="h-5 w-5 shrink-0 text-neon-cyan" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative z-20 overflow-hidden border-y border-white/10 bg-ink/95 py-5">
      <div className="-rotate-2 scale-105 overflow-hidden">
        <Row />
      </div>
      {/* a segunda fiada é puramente decorativa */}
      <div className="mt-4 -rotate-2 scale-105 overflow-hidden opacity-70">
        <Row reverse outline decorative />
      </div>
    </div>
  );
}