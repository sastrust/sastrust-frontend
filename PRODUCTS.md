# Products guide

- Data and labels: `content/catalog.json` (group > category > product), for both languages.
  Values are written as in the Excel matrix `PRODUCTS DETAY.xlsx`; `terms` holds their Turkish and English forms.
- Pages: `/products` (categories), `/products/<category>`, `/products/<product>`; same addresses under `/en`.
- Drawings, feature icons and fabric photos: `public/components/catalog/{uses,features,fabrics}`.
  Fabric photo of a category: `photo`. Give a replaced picture a new file name, otherwise the old one stays cached.
- `uses`: the first one is the large drawing on the product page, the others are the small ones.
- An empty value (`""`) shows as a dash.

## Waiting for Ömer (2026-12-30)

- Weight of FUSE 62 PA, 55 PA, 79Y W, 101Y W, 137BMX W, 171Y W: the Excel says 242 to 247 gr/m2 in a row
  (looks like a drag-fill), so `weight` is empty until confirmed.
- Weight range for Water-Soluble and Trouser Waistband (`weightRange`).
- Drawing for "kadın giysi" (women's wear); those products show only the polo collar.
- Full-size originals of the four Top Fuse fabric photos. The current ones are cut from page 4 of "Sastrust Web Design
  MA V1 Taslak.pdf" (404x161 px each, the largest copies in his folders). Trouser Waistband: a photo from BEYAZ TELA GORSEL.

## Sources (Ömer's folder `atalay-bilgiler`)

- `uses`: "About Us sayfasi- GÖRSEL/TELA ICONLARI" (large and small drawings), cropped without their caption; captions are typed text.
  The mock-up's version with a black inner collar exists only at about 347x233 px inside "PRODUCT SAYFALARI FİNAL.pptx".
- `features`: "icon yeni/BEHIND THE SEEN ICON-2/BEHIND THE SEEN ICON.png", cut into six.
