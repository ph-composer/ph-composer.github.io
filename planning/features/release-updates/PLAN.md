# Release updates email signup: implementation plan

DATE: 2026-12-10
STATUS: Scoped
AUTHOR: Ed May, BLDGTYP
ISSUE: https://github.com/ph-composer/ph-composer.github.io/issues/12

This plan is provisional and gated on confirming open decisions `RU-O1`–`RU-O6`
in [DECISIONS.md](DECISIONS.md).

## Provisional stages

| Stage | Delivers | Depends on | Done when |
| --- | --- | --- | --- |
| `RU-01` | **Resend & DNS setup (`RU-G1` prereqs)**: configure sender domain/subdomain SPF, DKIM, and DMARC in DreamHost (if subdomain chosen); verify open/click tracking disabled; create dedicated Resend API key (`RU-O4`) and target segment/audience; record CAN-SPAM footer address (`RU-O5`). | `RU-O2`, `RU-O4`, `RU-O5` | Resend domain verified; tracking disabled; API key stored securely (never committed). |
| `RU-02` | **Updates Cloudflare Worker (`services/updates/`)**: `updates.mjs`, `schema.mjs`, `token.mjs`, `rate_limit.mjs`, `updates_test.mjs`, `wrangler.jsonc`, `README.md`; stateless HMAC double opt-in, scanner-safe `GET` -> `POST` `/v1/confirm`, honeypot, per-IP + per-email-hash + global DO rate limiting, `UPDATES_ENABLED: "false"` kill switch; deploy to `updates.bldgtyp.com` (or chosen host) with secrets set. | `RU-01`, `RU-O1` | `node --test services/updates/updates_test.mjs` passes (`RU-G2` offline checks); Worker deployed with `UPDATES_ENABLED=false` initially. |
| `RU-03` | **Website signup UI & status pages**: add plain HTML signup form (`src/pages/updates.astro` and/or inline `#updates` block in `src/pages/index.astro` per `RU-O3`) with zero-PII Atom/Watch links and static status pages (`/updates/check-email/`, `/updates/confirmed/`, `/updates/invalid-link/`, `/updates/error/`). | `RU-02`, `RU-O3` | `pnpm build` succeeds; zero third-party scripts/cookies added; HTML/CSS matches `tokens.css` and card rules. |
| `RU-04` | **Privacy disclosure, runbook & go-live verification (`RU-G1`, `RU-G2`)**: update `src/pages/privacy.astro` (and coordinate follow-up in `ph-composer-skp/docs/PRIVACY.md` per `RU-O6`), add operator runbook for Resend Broadcasts and deletion/purge hygiene, enable `UPDATES_ENABLED=true`, and run live subscribe -> confirm -> test broadcast -> one-click unsubscribe -> contact deletion smoke test. | `RU-03`, `RU-O6` | `RU-G1` and `RU-G2` live checks verified; PR merged; issue `#12` closed. |
