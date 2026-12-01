# Etsy Jewelry Skills

Private AI skills for running a personalized-jewelry Etsy shop: **listing writing** and **product photography**. Built from a teardown of a top Etsy personalized-jewelry shop (patterns only, no copied text or images) and Etsy's rules as of December 2026.

Works with **Claude** (Claude Code, Claude app, Cowork) and **OpenAI Codex**. Both read the same `SKILL.md` format.

## What's inside

```
etsy-jewelry-skills/
├── shop-profile.template.md        ← fill once → save as shop-profile.md
├── research/
│   └── caitlynminimalist-analysis.md   ← what top shops do and why
├── skills/
│   ├── etsy-jewelry-listing/
│   │   ├── SKILL.md                ← titles, 13 tags, variations, personalization, description, SKU, compliance
│   │   ├── references/             ← keyword banks, description template, pricing, shop pages, Etsy rules
│   │   └── examples/               ← full worked listing
│   └── jewelry-product-photography/
│       ├── SKILL.md                ← 10-slot photo system, phone studio, AI-edit workflow, QA
│       ├── references/             ← shot lists, styling & lighting, AI prompts, video
│       ├── templates/              ← font chart, birthstone chart, how-to-order (HTML)
│       └── scripts/render.mjs      ← renders templates to 3000×3000 PNG
├── AGENTS.md                       ← Codex entry point
├── CLAUDE.md                       ← Claude Code entry point
└── install.sh                      ← links skills into ~/.claude/skills and ~/.agents/skills
```

## Setup

1. Clone: `git clone https://github.com/<you>/etsy-jewelry-skills.git && cd etsy-jewelry-skills`
2. Fill in your shop facts: `cp shop-profile.template.md shop-profile.md` and edit it.
3. Install the skills for both tools: `bash install.sh`
   - Claude Code: `~/.claude/skills/<skill-name>/`
   - Codex: `~/.agents/skills/<skill-name>/` (Codex's user skills folder)
   - Or just open this repo in either tool: `CLAUDE.md` / `AGENTS.md` point to the skills.
   - In Codex, call a skill directly with `$etsy-jewelry-listing` or `$jewelry-product-photography`, or pick it from `/skills`.
4. Claude app / claude.ai: zip a skill folder (e.g. `skills/etsy-jewelry-listing`) and upload it in your Skills settings.
5. Graphics (optional): `cd skills/jewelry-product-photography && npm run setup`

## How to use (example prompts)

- "Write an Etsy listing for a 3-name script necklace, gold or silver, base price $32, 4–6 day making time."
- "Rewrite these 10 product rows into Etsy listings and give me a CSV table at the end." (attach sheet)
- "Audit my listing" + paste title, tags, description, photo order.
- "Plan a photoshoot for my initial birthstone ring — shot list, props, model direction, AI prompts."
- "Here's my real photo of the necklace. Give me AI edit prompts for slots 1, 3, 5 and check the results."
- "Make my font chart with fonts 1–4 and brand name Noor & Thread, then render it."

## Ground rules baked into the skills

- Learn patterns from competitors; never copy their text, photos, charts or packaging.
- At least **one unaltered photo of the real item** per listing (Etsy, Oct 2026). AI only restages real photos and must not change the product.
- Only claim materials, plating, hypoallergenic or water resistance your supplier can prove.
- Disclose production partners; check Etsy's Creativity Standards before selling supplier-made stock.
- Real, time-limited sales only.

## Updating

Etsy rules and fees change. Re-check `skills/etsy-jewelry-listing/references/etsy-rules.md` every few months and before Q4.
