# Changelog

## Unreleased

### Added
- Added docgen output files to `.prettierignore` so generated documentation is excluded from formatting checks

### Changed
- Updated `deploy.yml` workflow to ignore changes to docgen files, avoiding unnecessary deployments
- Refreshed `CHANGELOG.md` and module documentation, including new docgen state tracking (`docs/.docgen-state`)


### Added
- New Dutch-language routes: `/boeken` (catalogue with search and pagination), `/boeken/[slug]`, `/leeslijst`, `/leesprofiel`, `/advies`, `/leerlingen` and `/leerlingen/[id]`, `/docenten`, `/beheer`, `/inloggen`, `/registreren`, and `/uitloggen`
- Rich component library: `BookCard`, `BookCover`, `BookTags`, `BookCardSkeleton`, `AuthForm`, `ChoiceGroup`, `ReadingStatusPicker`, `ReadingProfileSummary`, `Pagination`, `SearchForm`, `FormField`, `ErrorState`, `EmptyState`, `PageHeader`, `CallToAction`, `Badge`, `Avatar`, and `Heart`
- General styling, error handling, custom error page (`error.html`), and mobile-friendly layout updates
- Playwright E2E suite (`e2e/`) covering auth, catalogue, home, reading list, reading profile, and role-based access, with a mock backend and shared fixtures
- Unit tests for the new components plus `readingList` helpers, along with ESLint flat config and Prettier configuration
- GitHub Actions workflows for CI, deployment, and doc generation; Dependabot configuration
- `scripts/docgen.py` with `docgen.json` for generated documentation
- `MIGRATION_TASKS.md` (252 lines of remaining manual review steps) and `REQUIREMENTS_STATUS.md` tracking FR1–FR6 progress
- Generated API typings (`src/lib/api.d.ts`) and shared types, env, and notice helpers

### Changed
- Migrated `package.json`, `tsconfig`, Svelte config, and Vite config to updated SvelteKit tooling; upgraded dependencies
- Restructured app around new route tree and layout, with reworked `+layout.server.ts`, `+page.server.ts` load logic, and server-side API/auth helpers
- Rewrote README with expanded documentation
- Docker image updated as part of CI/CD deployment preparation
- Adjusted checks/tests to accommodate SvelteKit update (behaviour verified manually)

### Fixed
- Patched a severe security vulnerability in negated/excluded packages
- Fixed a Node vulnerability in the Docker build
- Corrected a test that no longer detected visible text after the SvelteKit upgrade

### Removed
- Legacy English routes (`/books`, `/books/[slug]`, `/login`) and their loaders/pages
- Casing-duplicated `/Leeslijst` route in favour of `/leeslijst`
- Obsolete `GeneralState.svelte.ts` module and stale general/ignore config entries
