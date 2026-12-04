# NATAL NA VICE 🎄❄️

Landing page cinematográfica com estética **GTA 6 × Natal**: camadas animadas de fotografias, skyline vetorial com outdoors de neon, neve em canvas, parallax de scroll e de rato, countdown ao evento e lineup de personagens.

## Como arrancar

```bash
npm run dev      # desenvolvimento (hot reload) → http://localhost:3000
npm run build    # build de produção
npm run start    # servir o build de produção
```

O projeto está instalado e o build passa sem erros — não é preciso instalar nada.

## O que está feito

| Secção | O que tem |
| --- | --- |
| **Hero** | 6+ camadas de profundidade (fotos + SVG): céu, lua, cidade ao fundo, skyline vetorial com janelas acesas e outdoors de neon a piscar, rua nocturna, props (candeeiro, prendas), banco de neve. Parallax com scroll **e** com o rato. Neve em canvas a reagir ao cursor. |
| **Faixa** | Dois marquees em rotação invertida, inclinados. |
| **Countdown** | Contagem ao vivo até 24 · 12 · 2026 · 20h00, com cartões em ângulo. |
| **Lineup** | 4 personagens com cartões 3D (tilt ao rato), barras de estatísticas estilo jogo. |
| **História** | Colagem de 3 fotos em camadas com parallax individual. |
| **Galeria** | Grelha bento com 9 fotografias e efeitos de hover. |
| **Lista VIP** | Cartão em forma de bilhete com formulário funcional (estado de sucesso). |
| **Extra** | Cursor personalizado (com o cursor nativo escondido enquanto activo), barra de progresso do scroll, grain de filme, vignette, menu mobile com focus trap e fecho por Escape, skip link, secções com nome acessível, respeito por `prefers-reduced-motion` — incluindo o parallax. |

## Onde estão as coisas

- `src/app/page.jsx` — composição da página
- `src/components/` — componentes (Hero, Scenery, Lineup, Gallery, Newsletter…)
- `src/components/Scenery.jsx` — todo o cenário SVG (skylines, palmeiras, props, neve)
- `public/img/` — fotografias (todas do Unsplash, 100% livres de uso)

## Notas

- **Desenvolvimento:** usa sempre `http://localhost:3000`. O `next.config.mjs` deriva os IPs
  locais da máquina para também poderes pré-visualizar noutro aparelho na mesma rede; se
  precisares de outro host, acrescenta-o a `allowedDevOrigins`. Um host fora dessa lista é
  bloqueado pelo Next 16 e a página **não hidrata** (o HTML aparece mas fica sem
  interactividade nenhuma).
- Tipografia: **Anton** (display) + **Inter** (texto).
- Paleta: `#04050a` (fundo), `#ff2e88` (rosa neon), `#29e7ff` (ciano), `#48ff9a`, `#ffd166` — tudo em `src/app/globals.css`.
- As fotografias são do Unsplash; troca `public/img/` por fotos tuas se quiseres.
- Projeto de demonstração, não afiliado a terceiros.