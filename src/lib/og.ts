import sharp from 'sharp';
import type { Lang } from '../i18n/ui';

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text: string, maxChars: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s*\S*$/, '') + '…';
    return kept;
  }
  return lines;
}

/** Imagem de compartilhamento (1200x630): rótulo, título e uma linha de detalhe. Usa as cores do site; a fonte é a do sistema que monta (o sharp não carrega fontes web). */
async function ogImage(args: { kicker: string; title: string; meta: string }): Promise<Response> {
  const font = "'Schibsted Grotesk', 'DejaVu Sans', 'Noto Sans', sans-serif";
  const mono = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const lines = wrap(args.title, 27, 4);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#141413"/>
  <rect x="72" y="88" width="4" height="${60 + lines.length * 70}" fill="#a78bfa"/>
  <text x="104" y="124" font-family="${font}" font-size="26" fill="#a8a49a" letter-spacing="4">${escapeXml(args.kicker)}</text>
  ${lines
    .map((l, i) => `<text x="104" y="${204 + i * 70}" font-family="${font}" font-size="56" font-weight="600" fill="#f0eee6">${escapeXml(l)}</text>`)
    .join('\n  ')}
  <text x="104" y="548" font-family="${mono}" font-size="24" fill="#a8a49a">${escapeXml(args.meta)}</text>
  <text x="104" y="590" font-family="${mono}" font-size="24" fill="#a8a49a">gabrielmramos.dev</text>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}

/** Imagem de compartilhamento de um post: título, data e tags. */
export function postOgImage(args: { title: string; date: Date; tags: string[]; lang: Lang }): Promise<Response> {
  const when = args.date.toLocaleDateString(args.lang === 'pt' ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return ogImage({ kicker: 'BLOG · GABRIEL RAMOS', title: args.title, meta: when + (args.tags.length ? ' · ' + args.tags.join(', ') : '') });
}

/** Imagem de compartilhamento de um estudo de caso: nome do projeto e tecnologias. */
export function projectOgImage(args: { title: string; tech: string[]; lang: Lang }): Promise<Response> {
  const kicker = args.lang === 'pt' ? 'PROJETO · GABRIEL RAMOS' : 'PROJECT · GABRIEL RAMOS';
  // Até 4 tecnologias, só as que cabem na linha (cerca de 70 caracteres em 1024px).
  const tech = args.tech.slice(0, 4);
  while (tech.length > 1 && tech.join(', ').length > 70) tech.pop();
  return ogImage({ kicker, title: args.title, meta: tech.join(', ') });
}
