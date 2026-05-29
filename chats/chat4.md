# Cadence Open Graph Image

_Started 2026-05-24 19:13 UTC_

---

## User

Design an Open Graph image for Cadence (cadence.work). Dimensions: 1200x630px. The image appears when the URL is shared on messaging apps and social platforms — it is the product's first visual impression for many users. Visual identity: Cormorant Garamond or Georgia for display text, background #F8F6F1 (warm paper), accent #243D16 (forest green). Include: the wordmark "Cadence" in large serif type, the tagline "What your working life reveals about who you actually are" in a lighter weight, and a subtle visual suggestion of the product (perhaps the sheet format, or a quiet typographic treatment). The image should feel editorial and quiet — not startup-y, not wellness-y. Deliver as SVG or PNG.

## Assistant

_[tool: list_files]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: list_files]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: write_file]_

I have all the context I need — Cormorant Garamond italic for display, forest green on warm paper, a "Choice Sheet" product format with chapter markers, italic prompts, large serif answers, and 2px forest rules introducing observations. I'll design the OG image as an editorial spread: wordmark + tagline on the left, a quiet specimen of a Choice Sheet entry on the right as the "subtle visual suggestion" of what Cadence does.

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: sleep]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: str_replace_edit]_

The layout looks great. Let me tighten the small corner mark a touch (reads as a blob at current size) and export a clean 1200×630 PNG.

_[tool: save_screenshot]_

Now let me export a clean 1200×630 PNG.

_[tool: image_metadata]_

_[tool: view_image]_

_[tool: run_script]_

The capture took the full iframe (1280×720). Let me crop it to exactly 1200×630.

_[tool: image_metadata]_

_[tool: view_image]_

_[tool: register_assets]_

_[tool: done]_

Exactly 1200×630, fully opaque PNG. Let me register both deliverables and surface to the user.

_[tool: fork_verifier_agent]_

Delivered:

- **`og-image.png`** — final 1200×630 PNG, fully opaque, paper background. Ready to drop in as `<meta property="og:image">`.
- **`OG Image.html`** — source layout, in case you want to tweak copy/spacing and re-export.

**Composition:** editorial two-column spread. Left holds the wordmark (Cormorant Garamond 500, forest green) anchored by tagline in italic below. Right is a quiet specimen of an actual Choice Sheet entry — kicker, italic prompt, large serif answer, 2px forest rule introducing the observation — showing what the product *does* without saying it. Hairlines top and bottom, small-caps Helvetica meta at the corners. The favicon "C" sits in the upper-right of the specimen column as a quiet wordless signature.

If you want a variant without the specimen (wordmark + tagline only, more breathing room), or a darker forest-on-paper-reversed version for dark social previews, say the word.

