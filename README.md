# ORDER POS — tanıtım sitesi

`pos.cabukrandevu.com` için tek sayfalık Astro sitesi. Statik çıktı, SSR yok.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # dist/ — Cloudflare Pages'e hazır
pnpm og       # public/og.png kapak görselini yeniden üretir
```

## Mimari

| Yol | Ne yapar |
| --- | --- |
| `src/site.ts` | **Tek doğru kaynak.** Tüm metin, iletişim, bölüm içeriği. Bileşenlerde hard-coded kopya yok. |
| `src/styles/global.css` | Tasarım token'ları (`@theme`) + özel sınıflar. Marka kırmızısı tek yerde: `--color-brand-red`. |
| `src/components/*` | Bölümler. Hepsi `site.ts`'ten okur. |
| `src/pages/index.astro` | Tek sayfa: hero → özellikler → nasıl çalışır → sektörler → CTA → iletişim. |
| `src/pages/gizlilik.astro` | KVKK iskeleti, `noindex`, sitemap dışı. |
| `public/_headers` | Cloudflare Pages güvenlik başlıkları + CSP. |

Özel CSS sınıfları `@layer base` / `@layer components` içinde yazılır. Katman dışında yazılırsa
Tailwind utility'lerini ezerler (ör. `.shell`'in `max-width`'i `max-w-3xl`'i geçersiz kılar).

## Hareket (motion)

Tüm animasyonlar **yalnızca** `@media (prefers-reduced-motion: no-preference)` bloğunun içinde
tanımlıdır. Hareket kapalıyken hiçbir kural uygulanmaz; sayfa doğrudan nihai haliyle çizilir.
Sonradan yama değil — baştan böyle kurgulandı. **Gerçek cihazda doğrulanmalı** (emülasyon yakalamaz).

## Cloudflare Pages dağıtımı

1. Yeni **ayrı** bir Pages projesi oluştur (cabukrandevu.com projesiyle karıştırma).
2. Build komutu `pnpm build`, çıktı dizini `dist`, Node 20+.
3. Custom domain olarak `pos.cabukrandevu.com` ekle.

### DNS tuzağı — önce bunu kontrol et

`pos` alt alanını yakalayan bir **wildcard (`*`) veya `pos` A kaydı** var mı, cabukrandevu.com
DNS bölgesinde doğrula. Daha önce Hetzner VPS'teki wildcard A kaydı subdomain trafiğini kesmişti
(Cafe Leo). Pages CNAME'inin gerçekten Pages hedefine gittiğini yayından sonra da doğrula:

```bash
nslookup pos.cabukrandevu.com
```

## TEYİT listesi (açık kalanlar)

- [ ] Ürün ekran görselleri — hero'daki adisyon temsilî; gerçek arayüz görseli eklenecek.
- [ ] ÖKC entegrasyon ifadesinin son hali (entegratör süreci ilerledikçe).
- [ ] KVKK/Gizlilik metninin gerçek içeriği — sayfa şu an iskelet.
- [ ] Kurumsal e-posta adresi (şu an gmail; B2B başvuruda kurumsal adres daha güvenilir okunur).
- [ ] `cabukrandevu.com` marka kırmızısı `#E30A17`'den farklıysa `--color-brand-red` güncellenecek.
