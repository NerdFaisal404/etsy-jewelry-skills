# AI image prompts (reference-image editing)

Always attach a real photo of the actual piece as the reference. Replace `{…}`. These prompts are written for image models that accept a reference image and an instruction (ChatGPT image editing, Google Gemini image editing, Photoshop Generative Fill and similar). Results vary; generate 3–4 options and keep only those that pass the QA checklist in SKILL.md.

## Global suffix (add to every prompt)
> Keep the jewelry exactly as in the reference image: same letters "{NAME}", same script font, same chain, same clasp, same size and same {gold|silver} colour. Do not redraw, restyle or add text. Square 1:1, photorealistic, warm neutral palette, soft natural window light, shallow depth of field, no logos, no watermark.

## 1. Hero on body (slot 1)
> Place this {gold} name necklace on a woman's collarbone, tight crop from the base of the neck to the upper chest, warm {light|medium|deep} skin tone, open cream linen shirt collar at the edges, soft window light from the left, the name centred and sharp, background skin softly out of focus.

## 3. Model scale shot
> Show a woman wearing this necklace, cropped from lips to mid-chest, face not visible above the lips, wearing a {cream ribbed knit | white off-shoulder top | rust knit vest under a cream cardigan}, hair falling over one shoulder, beige plaster wall background, soft daylight. The necklace must be the same small size as the reference: letters about {5} mm tall.

## 4. Variation set
> Arrange {three} copies of this necklace in {18K gold, sterling silver and rose gold} side by side on draped champagne satin, top-down, names "{A}", "{B}", "{C}" readable, soft light, gentle fabric folds.
(For different names, shoot each real piece and composite; AI-changed names are not acceptable.)

## 5. Macro on fabric
> Extreme close-up of these script letters resting on soft cream silk, fabric folds blurred in the background, warm highlight along the letters, very shallow depth of field.

## 6. Second skin tone / alternate metal
> Same necklace in {silver}, worn by a woman with {deep|olive|fair} skin, crop from chin to chest, white off-shoulder top, fingertips of her right hand lightly touching the chain, nude-pink short nails.

## 7. Layering / stacking
> Show this necklace layered with a plain fine gold chain above and a small {pearl|heart} pendant below on a woman's neckline, cream blazer, soft daylight. Label: styled with other pieces.

## Ring on hand
> Place this ring on the {index|middle} finger of a relaxed hand resting on a white cotton shirt at chest height, fingers slightly curved, short nude nails, the name facing the camera, soft side light.

## Bracelet on plaster
> Drape this bracelet over the edge of a rough cream plaster block, names facing camera, a soft shadow behind, warm neutral background, side window light.

## Hanging pendant
> This pendant hanging from its chain off the edge of a hand-made cream plaster bowl, warm blurred beige background, gentle rim light on the stone.

## Hard-light texture shot
> This necklace lying on cream deckle-edge handmade paper in late-afternoon sun, dappled shadows of leaves and a glass of water creating light caustics, high contrast, sparkle on the metal.

## Background-only edit (safest)
> Keep the product pixels unchanged. Replace only the background with {cream linen | beige plaster | champagne satin}, matching the existing light direction and shadow.

## Model-free mockup for a new design (pre-production only)
> Photorealistic studio mockup of a {gold script name necklace} reading "{NAME}" in {font description}, on cream satin, soft light.
Use mockups only for testing ideas or social posts. Do not use them as listing photos until a real sample exists, and if a mockup is ever used, it must match the real item exactly.

## Common failures and fixes
| Problem | Fix |
|---|---|
| Letters warped or misspelled | Background-only edit, or composite real product cut-out |
| Chain thicker/thinner | Mask product; regenerate only surroundings |
| Gold too orange | Correct by eye against slot 2, or regenerate with "true 18K yellow gold, not orange" |
| Product too big on body | State real letter height in mm; scale composite manually |
| Plastic-looking skin | Add "natural skin texture, visible pores, no retouching" |
