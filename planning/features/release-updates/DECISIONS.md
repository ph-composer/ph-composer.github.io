# Release updates email signup: decisions and technical gates

DATE: 2026-12-10
STATUS: Scoped
AUTHOR: Ed May, BLDGTYP
ISSUE: https://github.com/ph-composer/ph-composer.github.io/issues/12

## Confirmed decisions

| ID | Kind | Decision | Reason |
| --- | --- | --- | --- |
| `RU-D01` | Architecture / Infra | **Option B: Cloudflare Worker (`services/updates/`) on BLDGTYP's existing Cloudflare account + Resend Contacts & Broadcasts.** | Zero new subprocessors beyond Cloudflare and Resend (already disclosed in `/privacy/`); $0/mo on existing Cloudflare account and free up to 1,000 Resend contacts. Chosen by Ed, 2026-12-10. |
| `RU-D02` | Consent / Privacy | **Email-only collection, default-out, mandatory stateless double opt-in.** | Minimal PII; unconfirmed or bot-submitted emails are never persisted anywhere. |
| `RU-D03` | Security / UX | **Scanner-safe two-step confirmation (`GET /v1/confirm` renders POST button; only `POST /v1/confirm` writes to Resend).** | Prevents corporate email security link scanners from auto-confirming unrequested addresses. |
| `RU-D04` | Frontend / Scope | **Plain HTML `<form>` on `ph-composer.com` with zero third-party JS/cookies; never gate downloads or bundle into SketchUp `Send Feedback`.** | Preserves `/privacy/` zero-tracking guarantees and keeps the extension's network boundary untouched. |
| `RU-D05` | PII / Analytics | **Open and click tracking disabled; Resend Contacts is the single PII store.** | No behavioral tracking pixels or wrapped links; avoids copying subscriber PII into Airtable, Sheets, or Dropbox. |
| `RU-D06` | Accessibility / Choice | **Surface zero-PII alternatives (GitHub Releases Atom feed and Watch -> Releases) beside the form.** | Lets privacy-strict users follow releases without providing an email address. |
| `RU-D07` | Code / Ops | **Worker code lives in `services/updates/` in `ph-composer.github.io`, mirroring `ph-composer-skp/services/feedback/`.** | Reuses proven conventions: zero runtime npm deps, `observability.enabled = false`, opaque DO rate limiter, kill switch, and offline `node --test` suite. |

## Open decisions (confirm before implementation)

| ID | Topic | Options & recommendation |
| --- | --- | --- |
| `RU-O1` | **Worker hostname** | **Recommend `updates.bldgtyp.com`** on BLDGTYP's existing Cloudflare zone (mirrors `feedback.bldgtyp.com` and keeps `ph-composer.com` DNS untouched at DreamHost). |
| `RU-O2` | **Sending address / subdomain** | `updates@ph-composer.com` (reuses already-verified Resend domain) vs **`updates@mail.ph-composer.com`** *(recommended if isolating broadcast reputation from `feedback@ph-composer.com`; requires adding SPF/DKIM/DMARC records for `mail.ph-composer.com` in DreamHost)*. |
| `RU-O3` | **Signup placement** | **Inline block in `#testing` on `/` plus standalone `/updates/` page** *(recommended — gives a clean canonical URL for GitHub README and future SketchUp link)* vs `/updates/` only. |
| `RU-O4` | **Resend API key scoping** | **Dedicated Resend API key for `ph-composer-updates`** with Send + Contacts permissions *(recommended — keeps `ph-composer-feedback`'s key send-only)*. |
| `RU-O5` | **CAN-SPAM physical address** | Confirm exact BLDGTYP mailing address / PO box string to include in broadcast footers. |
| `RU-O6` | **SketchUp extension link** | Optional follow-up issue/PR in `ph-composer-skp` to link `https://ph-composer.com/updates/` in docs/UI and mirror the `/privacy/` section in `ph-composer-skp/docs/PRIVACY.md`. |

## Technical gates (evidence required before go-live)

| Gate | Question to prove | Passing evidence | If it fails |
| --- | --- | --- | --- |
| `RU-G1` | Does Resend Contacts + Broadcasts cleanly support upsert/re-subscribe (`unsubscribed: false`), segment assignment, RFC 8058 one-click unsubscribe headers, disabled open/click tracking, and SPF/DKIM/DMARC alignment on the chosen sender address? | Live smoke test completes subscribe -> confirm -> test broadcast -> one-click unsubscribe -> contact deletion, with tracking pixels/wrapped links absent and auth passing in raw headers. | Adjust Resend domain/broadcast settings or DreamHost DNS records before enabling `UPDATES_ENABLED=true`. |
| `RU-G2` | Does the Worker enforce stateless HMAC signing/verification, two-step confirmation, honeypot handling, per-IP + per-email-hash + global DO rate limiting, `no-store` / `no-referrer` headers, and `UPDATES_ENABLED=false` kill switch? | Offline `node --test services/updates/updates_test.mjs` suite green plus live smoke test on deployed Worker before enabling public traffic. | Fix Worker implementation and re-verify offline and live smoke checks before exposing the form. |

## Ruled-out directions

- **Buttondown:** Adds a new third-party subprocessor and caps free tier at 100 subscribers; Option B selected instead (`RU-D01`).
- **Mailchimp / Substack / ConvertKit:** Tracking pixels, client-side JS bloat, and list-growth dark patterns conflict with `/privacy/`.
- **Custom subscriber DB (D1, KV, Airtable, Google Sheets):** Unnecessary PII duplication and custom suppression/bounce risk.
- **Single opt-in:** Vulnerable to typos, third-party signups, and spam traps.
- **Email-gated downloads or newsletter checkbox in SketchUp `Send Feedback`:** Violates default-out and strict boundary principles.
- **Turnstile / CAPTCHA in v1:** Loads third-party script on `ph-composer.com`; reconsider only if bot abuse bypasses honeypot + rate limiting.

## Ledger

| Date | Event |
| --- | --- |
| 2026-12-10 | Ed selected Option B (existing Cloudflare account + Resend) and requested a feature packet with a GitHub issue. Opened [#12](https://github.com/ph-composer/ph-composer.github.io/issues/12) and scoped packet with open decisions `RU-O1`–`RU-O6`. |
