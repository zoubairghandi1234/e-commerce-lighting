# Product image mapping — real photos

Source: `photo coralbaylighting products/` (read only, never modified).
Imported by `scripts/import-product-images.sh` into `public/images/products/real/`
as WebP copies: `<slug>-studio.webp` (transparent cutout) and
`<slug>-ambiance-N.webp` (room photos).

The folder holds 58 product sets. The catalog has 23 products, so the closest
real photo was assigned to each product. **Check the "Review" rows**: the photo
does not show the same shape or finish as the product text.

| Product | Source set | Status |
|---|---|---|
| Lustre Linéaire Anfa | `Lustres/036` | OK (linear, brass) |
| Suspension Sculpturale Laiton | `Suspension/048` | OK (brass + opal globe) |
| Applique Murale Albâtre | `Appliques/016` | Review: opal bar, not alabaster stone |
| Lampe à Poser Travertin | `Suspension/033` | Review: pendant photo, not a table lamp |
| Suspension Trio Verre Ambré | `Suspension/032` | Review: one amber globe, not three |
| Lampadaire Arc Bronze | `table LED/041` | Review: table lamp, not a floor lamp |
| Suspension Dôme Noir & Or | `Suspension/047` | Review: black loop, not a dome |
| Applique Extérieure IP65 | `Appliques/028` | Review: indoor wall light, not IP65 |
| Lustre Géométrique Stella | `Lustres/02` | OK (black rings) |
| Lustre Architectural Racine | `Lustres/052` | OK (brass + globes) |
| Chandelier Élan Doré | `Lustres/057` | OK (gold crystal) |
| Suspension Aura | `Suspension/049` | OK (brass ring + globe) |
| Suspension Multi-Globe | `Lustres/030` | Review: crossed rings, not 6 globes |
| Suspension Linéaire Wood | `Suspension/042` | Review: no wood |
| Suspension Rotin Bohème | `Suspension/039` | Review: brass leaf, not rattan |
| Suspension Cône Noir Mat | `Suspension/037` | Review: black ring, not a cone |
| Suspension Opale Cascade | `Suspension/043` | Review: crystal drop |
| Applique Murale Orb | `Appliques/020` | OK |
| Applique Murale Dual | `Appliques/015` | OK |
| Applique Extérieure Architectural | `Appliques/029` | Review: indoor sconce |
| Lampe à Poser Terrazzo | `table LED/045` | Review: black lantern, not terrazzo |
| Lampe de Table Laiton & Opale | `table LED/046` | OK (brass dome) |
| Lampadaire Trépied Architecte | `table LED/040` | Review: table lamp, not a floor lamp |

## Not used yet

35 real sets have no product record: all `Beldi/` (05, 053, 055, 056), all
`Enfants/` (04, 07, 09, 035), most `Appliques/` (010–014, 017–019, 021–027, 031),
8 `Lustres/` (01, 03, 06, 08, 050, 051, 054, 058) and 3 `Suspension/` (034, 038, 044).
All 4 `table LED/` sets are used.
They are ready to become new products when names and prices are known.

## Notes

- `Appliques/031` and `Lustres/051` cutouts have baked-in dimension text. Do not
  use them as card images without a crop.
- `__MACOSX/` contains 128 macOS junk files and is ignored.
- Two files use the `.jpf` extension (typo of `.jpeg`).
