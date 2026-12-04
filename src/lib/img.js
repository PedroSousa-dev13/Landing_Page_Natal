/* Imagens em publicação: o GitHub Pages (Project Page) serve o site sob um
   subpath /<repo>/, e o next/image em exportação estática passa o src tal
   como lhe é dado — sem lhe aplicar o basePath. Sem este prefixo, todas as
   fotos davam 404 no site publicado (e só lá: em dev o base é vazio).

   O valor é injetado no build pelo workflow (NEXT_PUBLIC_BASE_PATH); em dev
   fica vazio e os caminhos continuam absolutos a partir da raiz. */
export function withBase(p) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return p.startsWith(base) ? p : base + p;
}