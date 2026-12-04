// Gera os ícones PNG a partir de public/favicon.svg.
// Uso: node scripts/generate-icons.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg');
// O iOS aplica a própria máscara arredondada: o ícone dele precisa ser um quadrado cheio.
const squareSvg = Buffer.from(svg.toString().replace('rx="6"', 'rx="0"'));
const sizes = {
  'public/assets/favicon-32x32.png': 32,
  'public/apple-touch-icon.png': 180,
  'public/icon-192.png': 192,
  'public/icon-512.png': 512,
};

for (const [file, size] of Object.entries(sizes)) {
  // density alto para o SVG não ficar serrilhado ao ser rasterizado
  await sharp(file.includes('apple') ? squareSvg : svg, { density: Math.round((72 * size) / 32) * 2 }).resize(size, size).png({ compressionLevel: 9 }).toFile(file);
  console.log(file, size);
}

// favicon.ico: contêiner ICO com PNGs de 16, 32 e 48 px (formato aceito por todos os navegadores atuais).
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(
  icoSizes.map((size) => sharp(svg, { density: Math.round((72 * size) / 32) * 2 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer()),
);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reservado
header.writeUInt16LE(1, 2); // tipo: ícone
header.writeUInt16LE(pngs.length, 4);
let offset = 6 + 16 * pngs.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(icoSizes[i] % 256, 0); // largura (0 = 256)
  e.writeUInt8(icoSizes[i] % 256, 1); // altura
  e.writeUInt16LE(1, 4); // planos
  e.writeUInt16LE(32, 6); // bits por pixel
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));
console.log('public/favicon.ico', icoSizes.join(', '));
