// Comprime as imagens do site mantendo nome e formato: PNG em paleta (libimagequant
// do sharp) e JPG com mozjpeg. Lado maior acima de 2400 px é reduzido (proporção mantida).
// O site serve as imagens sem o otimizador do Vercel (images.unoptimized), então o
// peso do arquivo é o peso que chega ao visitante.
// Uso: npm run optimize:artes [-- pasta ...]   (padrão: public/programacao)
// Rodar antes de commitar artes novas. É idempotente: só regrava quando ganha >10%.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const roots = process.argv.slice(2);
const targets = roots.length > 0 ? roots : ["public/programacao"];

const MAX_LADO = 2400;

function listImages(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return listImages(full);
    return /\.(png|jpe?g)$/i.test(entry) ? [full] : [];
  });
}

async function compress(file, original) {
  const image = sharp(original).rotate();
  const { width = 0, height = 0 } = await image.metadata();
  if (Math.max(width, height) > MAX_LADO) {
    image.resize({ width: MAX_LADO, height: MAX_LADO, fit: "inside" });
  }
  return /\.png$/i.test(file)
    ? image.png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer()
    : image.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

let before = 0;
let after = 0;
let rewritten = 0;

for (const file of targets.flatMap(listImages)) {
  const original = readFileSync(file);
  const compressed = await compress(file, original);

  before += original.length;
  if (compressed.length < original.length * 0.9) {
    writeFileSync(file, compressed);
    after += compressed.length;
    rewritten += 1;
  } else {
    after += original.length;
  }
}

const mb = (bytes) => (bytes / 1048576).toFixed(1);
console.log(`[optimize:artes] ${rewritten} arquivos regravados: ${mb(before)} MB -> ${mb(after)} MB`);
