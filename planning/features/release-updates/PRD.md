# Release updates email signup: product requirements

DATE: 2026-12-10
STATUS: Scoped
AUTHOR: Ed May, BLDGTYP
ISSUE: https://github.com/ph-composer/ph-composer.github.io/issues/12

## Goal and principles

Inform interested users about PH-Composer releases and major development
milestones using strict default-out consent, minimal PII, zero client-side
tracking, and zero new third-party subprocessors beyond Cloudflare and Resend
(already disclosed in `/privacy/`).

Principles:
1. **Default-out & explicit consent:** No pre-checked boxes, no email-gated
   downloads, and no newsletter opt-in bundled into SketchUp's `Send Feedback`
   dialog.
2. **Zero PII held before confirmation:** Unconfirmed and bot-submitted
   addresses are never persisted to any database, KV store, or log.
3. **Zero tracking:** `ph-composer.com` stays free of analytics, tracking
   scripts, and cookies; Resend open and click tracking stay off.
4. **Zero-PII alternatives first-class:** Always surface GitHub's Atom feed and
   Watch -> Releases right beside the email form.

## User journeys

### 1. Subscribe
1. User enters an email address on `ph-composer.com` and submits a plain HTML
   `<form method="post">` targeting the updates Worker (`POST /v1/subscribe`).
2. The Worker validates the request, enforces rate limits, signs a short-lived
   HMAC token containing `{ v: 1, email, exp }`, and sends a single confirmation
   email via Resend's transactional API.
3. The Worker responds with `303 See Other` redirecting to
   `https://ph-composer.com/updates/check-email/`.
4. The response and redirect target are identical regardless of whether the
   address is already subscribed (prevents list-membership enumeration).

### 2. Confirm (scanner-safe two-step)
Email security scanners (e.g., O365 Safe Links, Proofpoint, Mimecast) prefetch
`GET` links inside incoming emails. Mutating subscriber state on `GET` would
confirm bots/scanners automatically and break user expectations.
1. Clicking the confirmation link opens `GET /v1/confirm?token=...`.
2. The Worker verifies the HMAC-SHA256 signature and expiration window without
   writing to Resend, and renders a minimal no-JS HTML page containing a single
   `Confirm subscription` button inside a `<form method="post">` with the
   token in a hidden input.
3. Clicking `Confirm subscription` sends `POST /v1/confirm`. The Worker
   re-verifies the token and same-origin headers, creates or updates the
   contact in Resend Contacts with `unsubscribed: false`, and redirects (`303`)
   to `https://ph-composer.com/updates/confirmed/`.
4. Invalid, tampered, or expired tokens redirect (`303`) to
   `https://ph-composer.com/updates/invalid-link/`.

### 3. Unsubscribe & erasure
1. Every broadcast sent through Resend Broadcasts includes a visible
   unsubscribe link in the email footer plus RFC 8058 `List-Unsubscribe` and
   `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers.
2. One-click or link-based unsubscribe immediately suppresses the contact in
   Resend without requiring login or confirmation.
3. Erasure requests sent to `phtools@bldgtyp.com` are fulfilled by deleting the
   contact record in Resend.

### 4. Zero-PII alternatives
Beside the email signup form, link:
- GitHub Releases Atom feed:
  `https://github.com/ph-composer/ph-composer-skp/releases.atom`
- GitHub repository notifications: **Watch -> Custom -> Releases** on
  `https://github.com/ph-composer/ph-composer-skp`

## UI / UX contract

- **Fields:** Single email input (`type="email"`, `required`,
  `autocomplete="email"`) plus a hidden honeypot field (`aria-hidden="true"`,
  `tabindex="-1"`, `autocomplete="off"`). No name, company, or role fields.
- **Consent copy:** Plain-language notice immediately beside the submit button
  stating cadence ("Occasional release announcements and major PH-Composer
  updates — a few emails a year"), linking `/privacy/`, and noting one-click
  unsubscribe.
- **No third-party JS/cookies/iframes:** Pure HTML form submission with static
  Astro confirmation/status pages (`/updates/check-email/`,
  `/updates/confirmed/`, `/updates/invalid-link/`, `/updates/error/`).
- **Visual alignment:** Match `src/styles/tokens.css` and site layout rules
  (never combine CSS `border` and `border-radius` on the same box/card).
- **No download gating:** `.rbz` downloads remain one-click without signup.

## Worker architecture & wire contract (`services/updates/`)

Mirrors `ph-composer-skp/services/feedback/`:
- Zero runtime npm dependencies; ESM `.mjs` modules.
- `workers_dev: false`, `preview_urls: false`, `observability: { enabled: false }`.
- Kill switch: `UPDATES_ENABLED` (`"false"` by default, returning `503` /
  redirecting to `/updates/error/` when disabled).
- No subscriber PII stored in Cloudflare KV, D1, Durable Objects, or logs.

### Endpoints
- **`POST /v1/subscribe`**
  - Accepts `application/x-www-form-urlencoded`; rejects oversized bodies
    (`> 2 KiB`) and disallowed `Origin` headers (allowed: `https://ph-composer.com`,
    plus `https://www.ph-composer.com` if applicable).
  - Non-empty honeypot silently redirects `303` to `/updates/check-email/`
    without calling Resend.
  - Validates bare ASCII email address and rejects CR/LF characters.
  - Enforces SQLite-backed Durable Object rate limits with opaque keys and
    alarm cleanup:
    - Per-IP limit (opaque ID derived from `CF-Connecting-IP`)
    - Per-email-hash cooldown (opaque ID derived from normalized email SHA-256
      hash, preventing inbox bombing across rotated IPs)
    - Relay-wide daily cap (bounds shared Resend transactional quota)
  - Signs stateless token and calls Resend `POST /emails` (8s timeout) to send
    the confirmation link, then returns `303` to `/updates/check-email/`.
- **`GET /v1/confirm?token=...`**
  - Sets `Cache-Control: no-store` and `Referrer-Policy: no-referrer`.
  - Verifies HMAC-SHA256 signature and TTL (24–48h).
  - On valid token: renders minimal no-JS HTML page with `<form method="post" action="/v1/confirm">`
    carrying the token.
  - On missing/invalid/expired token: `303` redirect to `/updates/invalid-link/`.
- **`POST /v1/confirm`**
  - Validates `application/x-www-form-urlencoded`, body cap, same-origin check,
    HMAC-SHA256 signature, and TTL.
  - Upserts contact in Resend Contacts (`unsubscribed: false`) with 8s timeout.
  - Redirects `303` to `/updates/confirmed/` on success, `/updates/invalid-link/`
    on bad/expired token, or `/updates/error/` on upstream failure.

### Stateless token format
- `base64url(JSON.stringify({ v: 1, email, exp })) + "." + base64url(HMAC_SHA256(secret, payload))`
- Signed with Worker secret `UPDATES_TOKEN_SECRET` (rotatable).
- Expires after configured TTL (24–48 hours).

## PII storage, deliverability & legal compliance

- **Single source of truth:** Confirmed contacts live strictly in Resend
  Contacts (email, subscription status, consent timestamp). Never mirror
  subscriber lists into Airtable, Google Sheets, Dropbox CSVs, or GitHub.
- **Tier hygiene:** Resend's free marketing tier allows up to 1,000 stored
  contacts, including unsubscribed records unless deleted. Operator runbook
  covers periodic cleanup of unsubscribed contacts without re-importing old lists.
- **Tracking disabled:** Open tracking and click tracking disabled in Resend.
- **DNS & sender identity:** Configure SPF, DKIM, and DMARC in DreamHost DNS for
  the chosen sender domain/subdomain; set `Reply-To: phtools@bldgtyp.com`.
- **CAN-SPAM / GDPR / CASL:** Mandatory double opt-in, visible unsubscribe link
  + RFC 8058 one-click headers on every broadcast, BLDGTYP physical mailing
  address in every broadcast footer, and updated `/privacy/` disclosure before
  enabling `UPDATES_ENABLED=true`.
