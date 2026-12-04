/* ─────────────────────────────────────────────────────────────
   Cenário vetorial: camadas de profundidade do hero
   ───────────────────────────────────────────────────────────── */

function prng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Stars({ className = "" }) {
  const r = prng(1337);
  /* estáticas de propósito: 120 círculos a animar opacidade individualmente
     eram dos maiores custos de pintura da página */
  const stars = Array.from({ length: 60 }, () => ({
    x: r() * 100,
    y: r() * 60,
    s: r() * 0.35 + 0.12,
    o: r() * 0.7 + 0.15,
  }));
  return (
    <svg className={className} viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {stars.map((st, i) => (
        <circle
          key={i}
          cx={st.x}
          cy={st.y}
          r={st.s}
          fill="#ffffff"
          opacity={st.o}
        />
      ))}
    </svg>
  );
}

export function Moon({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,246,224,0.9)" />
          <stop offset="30%" stopColor="rgba(255,238,196,0.4)" />
          <stop offset="100%" stopColor="rgba(255,238,196,0)" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill="url(#moonGlow)" />
      <circle cx="50" cy="50" r="20" fill="#fff7e4" />
      <circle cx="43" cy="45" r="3.6" fill="#e6dcc2" opacity="0.55" />
      <circle cx="56" cy="55" r="2.8" fill="#e6dcc2" opacity="0.5" />
      <circle cx="57" cy="42" r="2" fill="#e6dcc2" opacity="0.6" />
    </svg>
  );
}

/* ── skyline distante ───────────────────────── */
const FAR = [
  [0, 130, 150],
  [120, 90, 235, 46],
  [205, 70, 165],
  [265, 145, 275, 28],
  [400, 85, 180],
  [475, 125, 245],
  [590, 100, 140],
  [680, 160, 300, 38],
  [830, 90, 200],
  [910, 135, 260],
  [1035, 75, 170],
  [1100, 115, 235],
  [1205, 90, 160],
  [1285, 155, 280, 42],
];
const WINDOW_COLORS = ["#ffd166", "#ffe9a8", "#29e7ff", "#ff9db8"];

export function SkylineFar({ className = "" }) {
  const H = 420;
  return (
    <svg className={className} viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="farGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121a3c" />
          <stop offset="100%" stopColor="#080b1c" />
        </linearGradient>
      </defs>
      {FAR.map((b, i) => {
        const [x, w, h, ant = 0] = b;
        const y = H - h;
        const r = prng(i * 131 + 7);
        const cols = Math.max(2, Math.floor(w / 15));
        const rows = Math.max(3, Math.floor(h / 19));
        const cw = w / cols;
        const ch = h / rows;
        const wins = [];
        for (let cx = 0; cx < cols; cx++) {
          for (let cy = 0; cy < rows; cy++) {
            if (r() < 0.32) {
              const c = WINDOW_COLORS[Math.floor(r() * WINDOW_COLORS.length)];
              wins.push(
                <rect
                  key={`${cx}-${cy}`}
                  x={x + cx * cw + cw * 0.27}
                  y={y + cy * ch + ch * 0.22}
                  width={cw * 0.4}
                  height={ch * 0.38}
                  fill={c}
                  opacity={0.8}
                />
              );
            }
          }
        }
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill="url(#farGrad)" />
            {wins}
            {ant > 0 && <rect x={x + w / 2 - 1.5} y={y - ant} width={3} height={ant} fill="#0b0f22" />}
            {ant > 0 && (
              <circle cx={x + w / 2} cy={y - ant} r={3} fill="#ff2e88" className="animate-flicker" />
            )}
            <rect x={x - 1} y={y - 3} width={w + 2} height={4} rx={2} fill="rgba(226,238,255,0.45)" />
          </g>
        );
      })}
    </svg>
  );
}

/* ── skyline média + outdoors de neon ────────── */
function Billboard({ x, y, w, h, text, color, sub }) {
  return (
    <g>
      <rect x={x + 6} y={y + h} width={5} height={520 - (y + h)} fill="#05070f" />
      <rect x={x + w - 11} y={y + h} width={5} height={520 - (y + h)} fill="#05070f" />
      <g className="animate-flicker" style={{ filter: `drop-shadow(0 0 14px ${color})` }}>
        <rect x={x} y={y} width={w} height={h} rx={8} fill="#070a14" stroke={color} strokeWidth={3} />
        <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={5} fill="none" stroke={color} strokeWidth={1} opacity={0.45} />
        <text
          x={x + w / 2}
          y={y + h / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill={color}
          fontSize={h * 0.46}
          fontFamily="var(--font-anton), sans-serif"
          letterSpacing={h * 0.02}
        >
          {text}
        </text>
        {sub && (
          <text
            x={x + w / 2}
            y={y + h * 0.84}
            textAnchor="middle"
            fill={color}
            fontSize={h * 0.15}
            fontFamily="var(--font-inter), sans-serif"
            letterSpacing={3}
            opacity={0.75}
          >
            {sub}
          </text>
        )}
      </g>
    </g>
  );
}

export function SkylineMid({ className = "" }) {
  const H = 520;
  return (
    <svg className={className} viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="midGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1024" />
          <stop offset="100%" stopColor="#04060e" />
        </linearGradient>
      </defs>

      {/* edifícios de rua */}
      {[
        [0, 190, 210],
        [175, 120, 280],
        [285, 150, 190],
        [425, 110, 300],
        [520, 160, 240],
        [672, 130, 210],
        [790, 100, 275],
        [880, 150, 320],
        [1020, 120, 220],
        [1130, 140, 270],
        [1258, 182, 200],
      ].map((b, i) => {
        const [x, w, h] = b;
        const y = H - h;
        const r = prng(i * 311 + 91);
        const rows = Math.max(3, Math.floor(h / 26));
        const ch = h / rows;
        const wins = [];
        for (let cy = 0; cy < rows; cy++) {
          for (let cx = 0; cx < Math.max(3, Math.floor(w / 30)); cx++) {
            if (r() < 0.16) {
              wins.push(
                <rect
                  key={`${cx}-${cy}`}
                  x={x + 16 + cx * 30}
                  y={y + 12 + cy * ch}
                  width={12}
                  height={9}
                  fill={r() > 0.5 ? "#ffd166" : "#29e7ff"}
                  opacity={0.55}
                />
              );
            }
          }
        }
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill="url(#midGrad)" />
            {wins}
            <rect x={x - 2} y={y - 4} width={w + 4} height={5} rx={2} fill="rgba(226,238,255,0.32)" />
            {/* caixas de ar no telhado */}
            <rect x={x + w * 0.2} y={y - 12} width={20} height={12} fill="#080c1a" />
            <rect x={x + w * 0.5} y={y - 9} width={26} height={9} fill="#080c1a" />
          </g>
        );
      })}

      {/* torre de água */}
      <g fill="#070b18">
        <rect x={1176} y={H - 296} width={6} height={296} />
        <rect x={1242} y={H - 296} width={6} height={296} />
        <rect x={1164} y={H - 336} width={96} height={40} rx={6} />
        <path d="M1164 296 L1260 296 L1238 266 L1186 266 Z" />
      </g>

      {/* sinal vertical de neon (pequeno, à esquerda) */}
      <g className="animate-flicker" style={{ filter: "drop-shadow(0 0 10px rgba(255,46,136,.7))" }}>
        <rect x={150} y={H - 290} width={52} height={160} rx={8} fill="#070a14" stroke="#ff2e88" strokeWidth={2.5} />
        <text x={176} y={H - 262} textAnchor="middle" fill="#ff2e88" fontSize={28} fontFamily="var(--font-anton), sans-serif">
          NV
        </text>
        <text x={176} y={H - 208} textAnchor="middle" fill="#29e7ff" fontSize={12} fontFamily="var(--font-inter), sans-serif" letterSpacing={2}>
          BAR
        </text>
      </g>

      {/* sinal pequeno à direita */}
      <g className="animate-flicker" style={{ filter: "drop-shadow(0 0 10px rgba(255,209,102,.6))", animationDelay: "1.4s" }}>
        <rect x={1240} y={H - 232} width={104} height={54} rx={6} fill="#070a14" stroke="#ffd166" strokeWidth={2.5} />
        <text x={1292} y={H - 205} textAnchor="middle" fill="#ffd166" fontSize={26} fontFamily="var(--font-anton), sans-serif">
          OPEN
        </text>
      </g>
    </svg>
  );
}

/* ── props da rua ──────────────────────────── */
export function StreetProps({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* candeeiro */}
      <g>
        <rect x={206} y={150} width={10} height={370} fill="#05070f" />
        <path d="M211 154 C 211 118 250 106 272 116 L272 130 C 254 122 225 128 222 158 Z" fill="#05070f" />
        <rect x={258} y={126} width={30} height={12} rx={3} fill="#05070f" />
        <ellipse cx={273} cy={140} rx={34} ry={20} fill="#ffd166" opacity={0.45} className="animate-glow" />
        <path d="M258 132 h30 l6 18 h-42 z" fill="#0a0e1c" stroke="#ffd166" strokeWidth={1.5} opacity={0.9} />
        <rect x={196} y={512} width={30} height={10} rx={3} fill="#05070f" />
      </g>

      {/* caixas de prendas */}
      <g>
        <rect x={1040} y={436} width={86} height={76} rx={4} fill="#8f1230" stroke="#ffd166" strokeWidth={2} />
        <rect x={1069} y={436} width={14} height={76} fill="#ffd166" opacity={0.95} />
        <rect x={1040} y={462} width={86} height={14} fill="#ffd166" opacity={0.95} />
        <rect x={1120} y={396} width={64} height={116} rx={4} fill="#0e5c46" stroke="#48ff9a" strokeWidth={2} />
        <rect x={1144} y={396} width={12} height={116} fill="#48ff9a" opacity={0.95} />
        <rect x={1120} y={444} width={64} height={12} fill="#ff2e88" opacity={0.95} />
        <rect x={1180} y={460} width={70} height={52} rx={4} fill="#1e3a8a" stroke="#29e7ff" strokeWidth={2} />
        <rect x={1208} y={460} width={12} height={52} fill="#29e7ff" opacity={0.95} />
      </g>

      {/* cone */}
      <g fill="#e63329">
        <path d="M760 512 L782 452 L806 512 Z" />
        <rect x={748} y={508} width={70} height={12} rx={3} />
        <rect x={766} y={482} width={24} height={8} fill="#ffffff" opacity={0.85} />
      </g>
    </svg>
  );
}

/* ── banco de neve em primeiro plano ────────── */
export function SnowDrift({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="driftGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(236,244,255,0.85)" />
          <stop offset="100%" stopColor="rgba(236,244,255,0)" />
        </linearGradient>
      </defs>
      <path d="M0 62 C 130 22 250 92 420 60 C 570 32 700 104 880 70 C 1060 36 1240 112 1440 54 L1440 200 L0 200 Z" fill="url(#driftGrad)" />
    </svg>
  );
}