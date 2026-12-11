# Přenos obchodu ChytřeDoma do Shopify

Tento náhled je statický web (bez košíku). Všechna data jsou připravena pro Shopify. Účet Shopify musí být na osobu s právem podnikat (viz bod 0).

## 0. Co je nutné mít před spuštěním prodeje
1. Shopify účet na dospělou osobu (18+) s živnostenským oprávněním / IČO. Shopify Payments vyžaduje ověření totožnosti a bankovní účet majitele.
2. Doplnit údaje provozovatele do stránek (žlutá pole [DOPLNIT ...]) a nechat zkontrolovat obchodní podmínky.
3. Ověřit dodavatele a zkušební kus každého produktu (CE, baterie, originalita, návod česky).
4. Vlastní fotografie nebo písemné povolení dodavatele k použití jeho fotografií. Ilustrační grafiky v tomto repozitáři slouží jen jako zástupné obrázky.

## 1. Založení obchodu
- Shopify > Nastavení > Obecné: název ChytřeDoma, měna CZK, jazyk čeština, časové pásmo Praha.
- Nastavení > Trhy: Česko (případně Slovensko).

## 2. Produkty
- Produkty > Importovat > nahrát `shopify/products.csv` (všechny produkty jsou ve stavu *Koncept*, takže nejsou veřejné).
- Zkontrolovat: cenu, DPH (Nastavení > Daně a cla), SKU, hmotnost (sloupec není vyplněn, doplnit podle dodavatele).
- Obrázky v CSV odkazují na ilustrační grafiky z GitHub Pages. Před spuštěním je nahradit skutečnými fotografiemi.
- Popisy jsou v `shopify/products.json` (stejná data jako CSV).

## 3. Kolekce
- Vytvořit dvě automatické kolekce podle štítku: **Pro teenagery** (štítek `teenageri`) a **Pro domov a dárky** (štítek `pro-domov`).

## 4. Stránky a zásady
- Online obchod > Stránky: vytvořit stránky z HTML v `shopify/pages/` (doprava, vraceni, kontakt, obchodni-podminky, ochrana-osobnich-udaju) a vložit obsah do editoru v režimu HTML.
- Nastavení > Zásady: vložit obchodní podmínky, ochranu osobních údajů a zásady vrácení.
- Menu: Teenageři, Domov a dárky, Doprava, Vrácení, Kontakt.

## 5. Šablona (téma)
- Použít bezplatné téma (např. Dawn) a nastavit barvy podle `css/style.css`: tmavě modrozelená #0f4c5c, jantarová #f2a541, krémová #fbf7f0, korálová #f0623c.
- Logo: `img/favicon.svg`. Obrázek pro sdílení: `img/og.png`.

## 6. Doprava, platby, dodavatelé
- Doprava: nastavit sazby podle skutečných cen dopravců. Dodací lhůty u produktů z EU skladu a z Číny se liší, viz stránka Doprava.
- Platby: Shopify Payments (poplatek ověřit v aktuálním ceníku).
- Dropshipping: pro produkty z Syncee je nutné placené propojení (Syncee Basic, 39,99 USD/měsíc v době průzkumu). Objednávky z DHgate se zadávají ručně.

## 7. Před zapnutím prodeje
- Cookie lišta a souhlas před zapnutím jakéhokoli sledování (Meta pixel, TikTok pixel).
- Testovací objednávka a zrušení.
- Zrušit "noindex" – ve Shopify stačí odstranit heslo obchodu.
- Zveřejnit produkty (Koncept > Aktivní).
