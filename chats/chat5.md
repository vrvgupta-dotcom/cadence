# Cadence Empty State

_Started 2026-05-24 19:19 UTC_

---

## User

Design an empty state for the Cadence (cadence.work) portrait (account) page. This appears when a user has signed in but not yet completed any tests. It should feel like the beginning of something rather than an error or gap. Include: a small typographic or abstract mark (not a generic empty-box illustration), a heading "Your portrait starts here" in Cormorant Garamond, one body sentence: "Complete Cadence to see your choice sheet. Return in a few months or a year to retake — the comparison between two sheets is where the most important self-knowledge lives.", and a green CTA button "Begin Cadence →". Colours: background #F8F6F1, container background #EEE9DF, green #243D16. Deliver as an HTML/CSS snippet that can be dropped directly into the portrait screen.

## Assistant

_[tool: list_files]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: write_file]_

Got it — Cadence's visual system is clear: paper #F8F6F1, forest #243D16, Cormorant Garamond italic for display, Helvetica caps for labels, hairline rules with dot separators, and a quiet editorial register. Building the empty state in that voice.

The mark: a hairline 5×5 grid of unfilled tick-marks — one for each of the twenty-five choices, all empty, waiting. Quietly conceptual; not an illustration.

_[tool: done]_

_[tool: fork_verifier_agent]_

Delivered as `Portrait Empty State.html`.

**The piece**
- Centered `<section class="cad-portrait-empty">` card on #F8F6F1, container #EEE9DF, with hairline corner brackets — editorial title-page feel rather than a modal.
- **Mark:** a 5×5 grid of hairline tick-marks (one per choice, all unfilled — except a single solid tick at the center, "the present moment, about to be made"). Quietly conceptual; not an illustration.
- **Heading** "Your portrait starts here." in italic Cormorant Garamond, 54px.
- **Body** in Cormorant Garamond roman with the comparison clause given quiet italic emphasis.
- **CTA** solid forest #243D16, Helvetica caps, with the arrow set in italic Cormorant for character.
- A quiet meta line below: `25 choices · ~8 minutes · No score` — calibrates expectation. Remove if you want it stricter to spec.

**Drop-in**
The actual snippet is the `<style id="cad-portrait-empty-styles">` block plus the `<section class="cad-portrait-empty">` markup. Everything else in the file (app shell header, page crumbs) is preview chrome — labelled as such with comments.

