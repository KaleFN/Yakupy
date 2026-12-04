// Arma la carpeta "publicar/" que Netlify pone en internet.
// Solo copia lo que la página necesita: así python/.env (el token de Discord)
// y la base de datos nunca quedan publicados.
//
// Netlify lo ejecuta solo (ver netlify.toml). Para probarlo: node construir_sitio.mjs

import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("publicar", { recursive: true, force: true });
for (const carpeta of ["html", "css", "js", "img"]) {
  cpSync(carpeta, `publicar/${carpeta}`, { recursive: true });
}
mkdirSync("publicar/python", { recursive: true });
cpSync("python/busca_gotas.py", "publicar/python/busca_gotas.py");

console.log("Listo: carpeta publicar/ creada.");
