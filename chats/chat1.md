# Cadence Choice Sheet Email

_Started 2026-05-24 18:20 UTC_

---

## User

Design an HTML email template for Cadence (cadence.work). This is the user's choice sheet — sent after completing 25 questions. Visual identity: Cormorant Garamond for headings (or Georgia fallback), Arial for body, background #F8F6F1, accent colour #243D16 (forest green). Structure: (1) Header — wordmark "Cadence" + date + user email. (2) Five chapters, one per test. Each chapter has a heading (test name) and five entries. Each entry shows: question type in small caps / question text in small muted serif / chosen answer in larger serif / implication in italic with a 2px left border in #243D16. (3) Footer: "No score. No grade. No advice. Only your choices and what they observe about you." + "Return to cadence.work to retake — your portrait grows over time." Use inline styles throughout. Must render correctly in Gmail, Apple Mail, and Outlook. Provide complete HTML.

## Assistant

_[tool: write_file]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Choice Sheet email is ready in `Choice Sheet.html`. It uses table-based layout with inline styles, web-safe font stacks (Cormorant Garamond → Georgia fallback, Arial body), and the requested palette — #F8F6F1 background, #243D16 forest green accent for the wordmark, chapter eyebrows, and 2px left-border implications.

Structure:
- **Header**: Cadence wordmark, "Choice Sheet" tag, hairline divider, date + email row
- **Display**: italic serif intro
- **5 chapters** (Tempo · Threshold · Mirror · Compass · Cadence), each with 5 entries varying question type (Forced Choice, Scale 1–7, Open Field, Either/Or, Ranked Triplet, Multiple Choice)
- **Footer**: the exact two lines you specified, with a CTA back to cadence.work

A few caveats:
- The five test names and 25 Q/A pairs are invented placeholders — swap them for real data when wiring this up to a template engine.
- Email-client coverage: MSO conditional CSS forces Outlook to fall back to Georgia/Arial (since Outlook won't load Google Fonts). Gmail/Apple Mail will load Cormorant Garamond via the `@import`. Note Gmail strips `<style>` blocks under some conditions — the inline styles ensure the layout holds even if `@import` is dropped (Georgia takes over).
- The "View in browser" / "Unsubscribe" links are placeholders.

