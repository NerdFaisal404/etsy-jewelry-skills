---
name: etsy-jewelry-listing
description: Write complete, Etsy-ready listings for personalized jewelry (name, initial, birthstone, engraved, handwriting or fingerprint pieces) - title, 13 tags, attributes, variations and price ladder, personalization box, structured description, alt text, SKU and a compliance check - in a warm minimalist gift-shop voice. Use when asked to create, rewrite, audit or bulk-produce Etsy jewelry listings, or to plan shop sections, announcement, About and FAQ.
---

# Etsy personalized jewelry listing

This skill turns product facts into a finished Etsy listing modelled on the patterns of top personalized-jewelry shops (see `references/` and, if present, `../../research/caitlynminimalist-analysis.md`). Write everything in the seller's own voice. Never paste or lightly reword another shop's text, and never put another brand's name in a title or tag.

## 0. Load context first

1. Read `shop-profile.md` at the repo root if it exists (brand, fonts, materials, processing, shipping, SKU scheme). If it does not exist, use `shop-profile.template.md` to ask only for the missing facts that change the listing.
2. Per product, you need: product type, finishes, dimensions (letter/charm height in mm, chain type, band width), what the buyer personalizes (names, initials, stones, image), max characters, options (count of names/bars, lengths, sizes), price or cost, processing time.
3. If a fact is unknown, write `[CONFIRM: …]` in place rather than inventing it. Material, plating, hypoallergenic, waterproof and "handmade" claims must never be guessed.

## 1. Output format

Return one Markdown block per listing with these headings in order:

1. **Title**
2. **Tags (13)** - one per line with character count
3. **Attributes & highlights** - every Etsy attribute that applies
4. **Variations & prices** - table
5. **Personalization box** - label, instructions text, character limit
6. **Description** - ready to paste
7. **Photo plan hand-off** - 3 to 5 lines for the `jewelry-product-photography` skill (names to show, finishes, comparison shot idea)
8. **Alt text** - one line per photo slot
9. **SKU**
10. **Compliance check** - pass/fix list

## 2. Title (max 140 characters)

Formula: `{Main search phrase} by {Brand} • {2nd phrase} • {style/material phrase} • {gift or recipient phrase} • {SKU}`

- First ~40 characters must read as a clear product name and contain the main phrase buyers type ("Dainty Name Necklace", "Initial Birthstone Ring"). Search results cut off after that.
- Each " • " segment is a different real search phrase. Do not stack synonyms of the same phrase.
- Exactly one recipient/occasion segment (Gift for Mom, Grandma Gift, Bridesmaid Gift, Best Friend Gift, Birthday Gift for Her, Memorial Gift, Anniversary Gift).
- Aim for 12 to 18 words. Etsy itself recommends under 15 words, so drop the weakest segment before dropping the SKU.
- Title Case, no ALL CAPS, no emoji, no repeated words unless part of different phrases.
- Keyword banks and examples: `references/title-and-tags.md`.

## 3. Tags (13, each max 20 characters)

- Use all 13. Multi-word phrases beat single words.
- Mix: 4 product phrases, 3 style/material, 4 occasion/recipient, 2 long-tail niche (e.g. "nana necklace", "mama name ring").
- Do not waste tags on things already selected as attributes (colour, material) unless it is a phrase buyers search ("gold name necklace").
- Show the character count next to each tag and fix any over 20.

## 4. Variations and price ladder

Use at most 2 variation dropdowns plus personalization (Etsy allows 2 variation types):

- **Finish**: e.g. 18K Gold, Sterling Silver, Rose Gold.
- **Quantity or size** (pick the one that changes price):
  - number of names / bars / stones / engraved sides, each step adding roughly 8-10% of the base price;
  - necklace length 14, 16, 18, 20 in (state that length = chain + charm);
  - bracelet 5 to 9 in in half-inch steps; ring US 3.5 to 9.5 in half sizes.
- Birthstone can be a third choice inside personalization if two variations are already used.
- Price from cost: `price ≥ (product cost + packaging + shipping subsidy) ÷ (1 − Etsy fees − ad spend − target margin)`. Show the math when cost is given. Details: `references/variations-pricing-personalization.md`.
- Sales must be real and time-limited. Do not set an inflated "original" price to show a permanent discount; that can break consumer-protection rules (for example in the EU) and Etsy policy.

## 5. Personalization box

- Label states exactly what to type: "Your Name", "Names (top / bottom)", "Initial + birthstone month".
- Instructions pre-fill a template the buyer can copy, e.g. `Name 1: / Name 2: / Name 3:` or `Bar 1: / Bar 2:`.
- Always state the default: "If you don't choose a font we use Font {N}, shown in the photos."
- Set a sensible character limit per name (e.g. 10-12) in the instructions; mention capital/lowercase handling.
- For image products (handwriting, fingerprint, drawing) use the photo upload option and explain front/back.

## 6. Description

Follow the skeleton in `references/description-template.md`:

1. Branded header line in the shop's own header style.
2. Hook (2-3 sentences): what it is, who it is for, the feeling. Put the main phrase in the first sentence; the first ~160 characters can appear as the search snippet.
3. Details bullets: base metal, finish, dimensions in mm, chain/closure, what is included.
4. How to order: numbered steps that match the dropdowns and personalization box exactly.
5. Sizing & fit.
6. Gift-ready packaging and gift note.
7. Production & shipping times from Bangladesh, with honest transit estimates and holiday cut-off line.
8. Care.
9. Production partner disclosure (when someone else makes it).
10. Sign-off with brand signature and pointer to related pieces/sections.

Keep paragraphs short, bullets scannable, one signature symbol at most once per section.

## 7. Attributes, alt text, SKU

- Fill every applicable attribute (materials, primary/secondary colour, chain style, closure, style, personalization, made to order, occasion, holiday, recipient). Attributes count as search matches.
- Alt text: describe what is actually in each photo slot, e.g. "Gold script name necklace reading Maya on a woman's collarbone, cream linen top". No keyword stuffing.
- SKU from the shop-profile scheme. Use the same SKU at the end of the title, in the SKU field and in photo file names.

## 8. Compliance check (Etsy rules as of Dec 2026, see `references/etsy-rules.md`)

- Creativity Standards category matches reality (Made by / Designed by / Sourced by), and any production partner is disclosed.
- Every material/plating/hypoallergenic/water-resistant claim is confirmed by the seller.
- No other brand names, celebrity names or trademarked terms in title/tags/description.
- Processing + shipping times are realistic for shipping from Bangladesh.
- Photo plan includes at least one unaltered photo of the real item on a real background.
- Returns: custom pieces final sale is stated; ready-to-ship return window matches shop policy.

## 9. Bulk mode

When given a product spreadsheet or list, produce one listing per row and a final CSV-style table (title, tags joined with commas, price per variation, SKU) for easy copying. Vary hooks and recipient phrases between listings so they do not read as duplicates.

## Other shop pages

For the announcement, About, FAQ and section names, use `references/shop-pages.md`.
