# Release updates email signup

DATE: 2026-12-10
STATUS: Scoped
AUTHOR: Ed May, BLDGTYP
ISSUE: https://github.com/ph-composer/ph-composer.github.io/issues/12

Give PH-Composer users a privacy-first, default-out email newsletter signup on
`ph-composer.com` so they can receive occasional release and development
announcements without adding new third-party subprocessors or tracking scripts.

## Read order

1. [PRD.md](PRD.md): goal, user journeys, UI/UX contract, Worker wire contract and stateless double opt-in flow, PII storage, deliverability, and legal compliance.
2. [DECISIONS.md](DECISIONS.md): confirmed decisions (`RU-D01`–`RU-D07`), open decisions to confirm (`RU-O1`–`RU-O6`), technical gates (`RU-G1`, `RU-G2`), and ruled-out directions.
3. [PLAN.md](PLAN.md): staged implementation sequence (`RU-01`–`RU-04`) gated on open decisions.
4. [STATUS.md](STATUS.md): packet ledger, stage statuses, and open-decision checklist.

## Scope

In:
- Plain HTML email-only signup on `ph-composer.com` with zero third-party JS or cookies.
- Stateless double-opt-in Cloudflare Worker (`services/updates/`) reusing BLDGTYP's existing Cloudflare account and Resend Contacts & Broadcasts.
- Scanner-safe two-step confirmation (`GET /v1/confirm` renders POST button; `POST /v1/confirm` records consent in Resend).
- Zero-PII alternatives (GitHub Releases Atom feed and Watch -> Releases) linked beside the signup form.
- `/privacy/` disclosure updates and operator runbook for broadcasts, unsubscribes, and erasure.

Out:
- Rolling a custom subscriber database (D1, KV, Airtable, or Google Sheets).
- Email-gating `.rbz` downloads.
- Bundling newsletter opt-in into SketchUp's `Send Feedback` dialog.
- Open/click tracking pixels.
- Multi-topic preference centers or marketing drip automation in v1.
- Adding new third-party SaaS subprocessors.
