# pokedex

Frontend app for the Pokedex — a searchable Pokemon encyclopedia. Deployed as a page on akli.dev, linked from the Apps page in personal-website.

## Agent skills

### Issue tracker

Issues and specs are tracked in this repo's GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Specs

New specs go in `docs/specs/`. Before implementing any new feature, check `docs/specs/` for a relevant spec and `docs/adr/` for decisions that touch the area. If a spec exists, read it fully and follow it. Do not add features beyond what the spec describes.

### Legacy PRDs

`docs/prds/` holds specs written before the move to `docs/specs/`. They're no longer updated, but still record the rationale behind past features (the core frontend, design polish, OIDC deploy credentials, the subdomain migration). Read the relevant one before changing those areas.

## Stack

- React 19 + TypeScript
- Vite 7
- CSS Modules
- Vitest + Testing Library
- Oxlint (`oxlint.config.ts`, extending the `base`, `typeAware`, `react` and `vitest` layers of `@akli-dev/oxlint-config`, so shared rule changes go in that package) + Oxfmt (`.oxfmtrc.json`, defaults plus `sortImports`). Scripts: `lint` (fails on warnings), `lint:fix`, `format`, `check:format`, `typecheck`. CI gates on `lint`, `check:format` and `typecheck` at zero errors and zero warnings.
- Package manager: pnpm (do not use npm or yarn)

## Conventions

- Components live in `src/components/<Name>/<Name>.tsx` with a barrel `index.ts`
- Pages live in `src/pages/<Name>/<Name>.tsx` with a barrel `index.ts`
- Each component/page has a co-located test file `<Name>.test.tsx`
- Use path aliases: `@api/`, `@components/`, `@hooks/`, `@models/`, `@pages/`, `@utils/`
- Use const arrow functions, not function declarations — enforced by Oxlint (`func-style: expression`)
- Run `pnpm format` after changes: Oxfmt formats the code and sorts imports

## Workflow

- Always run `/simplify` after completing an issue, before opening the PR.

## Related repos

- **akli-infrastructure**: API Gateway, Lambda, and DynamoDB resources for the Pokedex API
- **personal-website**: Apps page where the Pokedex card links to
