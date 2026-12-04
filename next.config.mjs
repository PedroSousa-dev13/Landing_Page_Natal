import os from "node:os";

/** Origens autorizadas a pedir recursos de desenvolvimento.
 *
 *  Um host que não esteja nesta lista (por exemplo o IP da rede local, que
 *  muda de rede para rede) é bloqueado pelo Next 16 — e o sintoma é traiçoeiro:
 *  o HTML chega normalmente mas a página nunca hidrata, ou seja, fica sem
 *  contagem decrescente, sem parallax, sem menu e sem formulário.
 *
 *  Em vez de uma lista fixa de IPs, derivamos os IPs actuais da máquina:
 *  assim dá para pré-visualizar noutro aparelho em qualquer rede. */
const localIPs = Object.values(os.networkInterfaces())
  .flat()
  .filter((iface) => iface && iface.family === "IPv4" && !iface.internal)
  .map((iface) => iface.address);

/** O site é publicado no GitHub Pages (Project Page), que o serve a partir de
 *  um subpath /<repo>/ e sem servidor Node — daí a exportação estática.
 *  Em produção o basePath/assetPrefix apontam para esse subpath; em dev a
 *  página continua disponível na raiz para não estragar o fluxo local. */
const repoBase = "/Landing_Page_Natal";
const isExport = process.env.NODE_ENV === "production";

const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["localhost", "127.0.0.1", ...localIPs],
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isExport ? repoBase : "",
  assetPrefix: isExport ? repoBase : "",
};

export default nextConfig;