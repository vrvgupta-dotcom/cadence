# Cadence Magic Link Email

_Started 2026-05-24 18:43 UTC_

---

## User

Design a minimal HTML email for Cadence (cadence.work) magic link sign-in. Subject line: "Sign in to Cadence". The email should feel like the product: warm paper background (#F8F6F1), "Cadence" wordmark at top in Georgia/serif at ~22px in #243D16, a single body sentence in the product voice: "Here is your sign-in link. It is valid for 30 minutes.", a CTA button in #243D16 with white text "Sign in →", and a small muted footer: "If you did not request this, you can ignore this email." No marketing copy. No social links. No unsubscribe (this is transactional). Use inline styles. Must render in Gmail, Apple Mail, Outlook. Provide complete HTML with a placeholder for the magic link URL.

## Assistant

_[tool: read_file]_

_[tool: write_file]_

_[tool: done]_

Done. The email at `Magic Link Email.html` is built with:

- **Subject:** Sign in to Cadence (preheader: "Your sign-in link for Cadence. Valid for 30 minutes.")
- **Wordmark** in Georgia 22px / `#243D16` on `#F8F6F1` paper
- Single body sentence, no marketing
- **CTA**: `#243D16` button with white "Sign in →" — VML-fallback for Outlook so it renders as a real filled button there too
- Small muted footer + a paste-the-link fallback for clients that strip buttons
- All inline styles, table layout, 520px container, mobile media query for narrow viewports

Replace `{{MAGIC_LINK_URL}}` (appears in the button `href` and the fallback paragraph) with your signed magic link at send time.

_[tool: fork_verifier_agent]_

The email is ready at `Magic Link Email.html` with the magic link placeholder in both the button and a paste-fallback line.

