---
name: jewelry-product-photography
description: Plan, shoot, direct and AI-assist Etsy product photos and short videos for dainty personalized jewelry - the 10-slot listing sequence, warm minimalist styling, phone/window-light setup, model crops, comparison and size shots, font/birthstone/how-to-order graphics, packaging shot, and AI image-edit prompts that keep the real product accurate and Etsy-compliant. Use when making a shot list, briefing a photographer or model, generating or editing jewelry images with AI, building listing graphics, or auditing listing photos.
---

# Jewelry product photography (Etsy, personalized pieces)

Goal: every listing looks like part of one calm, warm, premium catalogue and answers the buyer's questions (what is it, how big, which finish, which font, how does it arrive) in under 10 images. Pattern source: `../../research/caitlynminimalist-analysis.md` if present. Never reuse or trace another shop's photos, charts or packaging.

## 0. Load context
- Read `shop-profile.md` at the repo root (brand colours, fonts, packaging, finishes).
- If the `etsy-jewelry-listing` skill produced a "Photo plan hand-off", use its names, finishes and comparison idea.

## 1. The look (style rules)
- **Format**: square 1:1, 3000 × 3000 px (minimum 2000). Keep the product inside the centre 70% so any crop still works.
- **Palette**: cream, oat, sand, warm beige, warm skin tones, white linen. One brand accent colour (choose one that is yours, e.g. sage, dusty rose, terracotta) used in wardrobe or props now and then.
- **Light**: soft side window light for most shots. One or two "texture" shots with hard sun plus leaf or glass shadows for sparkle. Warm but natural white balance; never blue/grey.
- **Depth**: product tack-sharp, background melting. Macro for details.
- **Props** (textural, not cute): plaster or stone blocks, a plaster arch, handmade deckle-edge paper, satin and silk, linen, cream knit, a small dried flower stem, ceramic dish. See `references/styling-and-lighting.md`.
- **Models**: anonymous crops (lips/chin to chest for necklaces; hand and wrist for rings and bracelets). Natural nude/pink nails, minimal makeup, white/cream/beige/knit clothes. Show a range of skin tones across the catalogue.
- **Names in photos**: short, popular, easy to read (4–7 letters). Always spelled correctly and legible in the hero.
- **Consistency**: the last two slots (graphic + packaging) use the same template on every listing.

## 2. The 10-slot sequence
Use `references/shot-list.md` for per-product variants (necklace, ring, bracelet, birthstone, handwriting/fingerprint).

| Slot | Shot | Job it does |
|---|---|---|
| 1 | Hero on body, tight crop, name legible | Wins the click in search |
| 2 | **Unaltered real photo** of the actual item on a real surface | Etsy compliance + trust |
| 3 | Model scale shot (wider crop) | Shows true size and how it's worn |
| 4 | Variation shot: all finishes or 1/2/3-name versions together | Upsell + answers "which options" |
| 5 | Macro detail on fabric/texture | Quality and finish |
| 6 | Second model / skin tone / other metal | Inclusivity + second finish |
| 7 | Layering or stacking with other pieces | Cross-sell |
| 8 | Size reference with mm labels or on-hand comparison | Removes size doubt |
| 9 | Font chart / birthstone chart / how-to-order graphic | Fewer messages, fewer mistakes |
| 10 | Packaging flat lay | Gift confidence |
| Video | 5–15 s loop | Sparkle, movement, scale |

Etsy allows up to 20 photos; add extra on-model shots before adding more graphics.

## 3. Shooting with a phone (budget studio)
Follow `references/styling-and-lighting.md`. Key settings: telephoto 2×/3× lens (not the wide lens), tripod, 2-second timer, tap to focus then lock focus/exposure, exposure -0.3 to -0.7 so gold doesn't blow out, RAW if available, all room lights off, white foam board to fill shadows, black card to give silver definition.

## 4. AI-assisted images (rules first)
Etsy (Oct 2026 policy) requires at least one **unaltered** photo of the real item on a real background per listing (crop/resize OK; no colour, lighting or AI edits). Other images may be AI-assisted only if they accurately show what the buyer receives.

So the workflow is: **real photo first, AI to restage, human checks every pixel of the product.**
1. Shoot a clean reference of the actual piece (and every finish) on plain cream paper, sharp and evenly lit.
2. Use an image model that edits from a reference image (for example ChatGPT image editing, Google Gemini image editing or Photoshop Generative Fill). Do not create the product from text alone.
3. Prompt with the templates in `references/ai-image-prompts.md` (on-model, fabric, plaster, hanging, variation set, lifestyle).
4. Protect the product: generate the scene, then composite the real product cut-out on top, or mask the product so only the background is regenerated.
5. Run the AI QA checklist (below). Reject any image where letters, font, chain links, clasp, stone colour or size changed.
6. Keep originals and prompts in `/shoots/{SKU}/` for traceability.

### AI QA checklist (all must pass)
- [ ] Spelling and letter shapes identical to the real piece (zoom 200%).
- [ ] Font matches the font number the listing promises.
- [ ] Chain type and thickness, jump rings and clasp unchanged.
- [ ] Stone colours and count correct; metal colour true (not more yellow/rosier).
- [ ] Scale believable (letter height in mm vs a real neck/finger).
- [ ] No extra fingers, warped skin, melted fabric, duplicated pendants.
- [ ] Nothing in the image the buyer won't get (extra chains, rings, box) unless labelled "styled with".

## 5. Graphics (font chart, birthstone chart, how-to-order, size guide)
Templates live in `templates/` (`font-chart.html`, `birthstone-chart.html`, `how-to-order.html`). Edit the `CONFIG` block (brand, fonts, sample names, stones, steps) and the colour variables, then render to a 3000 × 3000 PNG from this skill's folder:
```
npm run setup                     # once: installs Playwright + Chromium
npm run render -- templates/font-chart.html out/font-chart.png
```
Fonts load from Google Fonts, so rendering needs internet. Check the PNG: if script samples look like plain serif text, the fonts did not load. Use only fonts you may use commercially (the defaults are SIL Open Font License) and that your maker can actually cut or engrave.

## 6. Video (5–15 s, no sound needed)
See `references/video.md`. Default storyboard: hand lifts pendant into light (0–3 s) → slow push-in on the name (3–8 s) → model turns slightly (8–12 s) → piece settles back into the open box (12–15 s). Square or vertical, loop-friendly first/last frame.

## 7. Delivering a shoot plan
When asked for a plan, output:
1. Shot list table (slot, setup, props, wardrobe, names shown, lens/angle, light).
2. Prop and wardrobe shopping list.
3. AI prompts for any slots done by restaging, each with the reference photo to use.
4. Alt text per slot (hand back to the listing skill).
5. File names: `{SKU}-{slot}-{short-desc}.jpg`.

## 8. Final photo QA (before upload)
- Thumbnail test: shrink slot 1 to 300 px. Can you still read the name and tell it's a necklace?
- Colour: gold looks warm-yellow, silver looks neutral-cool, skin looks natural.
- All 10 slots answer: what, how big, which finishes, which font, how packaged.
- Slot 2 is genuinely unedited apart from crop/resize.
- Square, ≥2000 px, sRGB JPG, file size reasonable (<2 MB).
