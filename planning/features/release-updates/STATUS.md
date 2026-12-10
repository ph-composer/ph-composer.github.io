# Release updates email signup: status

DATE: 2026-12-10
STATUS: Scoped
AUTHOR: Ed May, BLDGTYP
ISSUE: https://github.com/ph-composer/ph-composer.github.io/issues/12

## Current state

`Scoped` — feature packet written and linked to issue `#12`. Implementation is
not yet started; awaiting Ed's confirmation on open decisions `RU-O1`–`RU-O6`.

Next step: review and confirm `RU-O1`–`RU-O6`, then begin `RU-01`.

## Stages

| Stage | Title | Status | Notes |
| --- | --- | --- | --- |
| `RU-01` | Resend & DNS setup | Pending | Blocked on `RU-O2`, `RU-O4`, `RU-O5`. |
| `RU-02` | Updates Cloudflare Worker (`services/updates/`) | Pending | Blocked on `RU-01`, `RU-O1`. |
| `RU-03` | Website signup UI & status pages | Pending | Blocked on `RU-02`, `RU-O3`. |
| `RU-04` | Privacy disclosure, runbook & live verification | Pending | Blocked on `RU-03`, `RU-O6`. |

## Open decisions checklist

| ID | Decision | Status |
| --- | --- | --- |
| `RU-O1` | Worker hostname (`updates.bldgtyp.com` recommended) | Open |
| `RU-O2` | Sending address / subdomain (`updates@ph-composer.com` vs `updates@mail.ph-composer.com`) | Open |
| `RU-O3` | Signup placement (`#testing` inline + `/updates/` vs `/updates/` only) | Open |
| `RU-O4` | Dedicated Resend API key for updates (Send + Contacts) | Open |
| `RU-O5` | CAN-SPAM physical mailing address string for broadcast footers | Open |
| `RU-O6` | Follow-up link & `docs/PRIVACY.md` sync in `ph-composer-skp` | Open |

## Verification

- `2026-12-10` (planning packet): `pnpm build` verified exit code `0` with no `planning/` output leaked into `dist/`.
