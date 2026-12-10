# planning/

Working plans for `ph-composer.github.io`. See [`.instructions.md`](.instructions.md)
for the rules and folder contract (canon lives in the `planning-conventions` skill).

**Read order:** [`STATUS.md`](STATUS.md) first — it indexes all active work
and points to the right folder.

## Layout

```text
planning/
  README.md          # this file
  STATUS.md          # master index of active work
  features/          # new-capability packets     (features/<slug>/)
  refactor/          # cross-cutting refactors    (refactor/<slug>.md or <slug>/)
  bugs/              # reproduced defects         (bugs/<slug>.md + README index)
  archive/           # completed/superseded work  (archive/<slug>/ + README index)
```

Folders are created on first need — an absent folder just means no work of
that kind yet.
