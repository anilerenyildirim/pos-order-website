/**
 * Sosyal paylaşım görselini (og.png, 1200x630) üretir.
 * Çalıştır: node scripts/make-og.mjs
 *
 * Neden PNG: Facebook/X/LinkedIn OG görselinde SVG'yi render etmez.
 * TEYİT: Gerçek ürün ekran görseli geldiğinde bu kapak onunla değiştirilebilir.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RED = '#E30A17';
const INK = '#141414';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFFFFF"/>
  <rect width="1200" height="10" fill="${RED}"/>

  <text x="80" y="150" font-family="Archivo, Segoe UI, sans-serif" font-size="40" font-weight="700" letter-spacing="-1" fill="${INK}">ORDER<tspan fill="${RED}">POS</tspan></text>

  <text x="80" y="290" font-family="Archivo, Segoe UI, sans-serif" font-size="66" font-weight="700" letter-spacing="-2" fill="${INK}">Sipariş masada başlar,</text>
  <text x="80" y="366" font-family="Archivo, Segoe UI, sans-serif" font-size="66" font-weight="700" letter-spacing="-2" fill="${INK}">ödeme kasada biter.</text>
  <text x="80" y="442" font-family="Archivo, Segoe UI, sans-serif" font-size="66" font-weight="700" letter-spacing="-2" fill="${RED}">Arasını ORDER POS bağlar.</text>

  <text x="80" y="536" font-family="Inter, Segoe UI, sans-serif" font-size="27" fill="#5F5C58">Adisyon · Mutfak ekranı · Kasa · QR sipariş — tek sistemde</text>

  <rect x="80" y="574" width="120" height="4" fill="${RED}"/>
</svg>`;

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(out, png);
console.log(`og.png yazıldı: ${png.length} bayt`);
