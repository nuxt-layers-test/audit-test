# Audit Test

Independent consumer verification for [Audit](https://github.com/nuxt-layers/audit). AI-driven development follows the [governing protocol](https://github.com/nuxt-layers/architecture/blob/master/CONTRIBUTING.md). Consume only the root Audit CONTRACT.md and packaged public exports; no provider source checkout or private imports.

Accepted Audit master pin: 85d6bd0790b8cd874982a32280b33e92c53368f4 (squash-merged PR #2). Local PostgreSQL, HTTP and browser acceptance has not been rerun against this revision.

## Local verification

Start Docker Desktop and verify the infrastructure consumer contract. Provision the scoped `audit` database owner once using Infrastructure's new-desktop-database-owner.ps1. The protected migration/runtime descriptors stay outside Git. Run `pnpm install --frozen-lockfile`, `pnpm db:migrate`, `pnpm test:postgres`, then `pnpm dev:session` to create the ignored local test token. Start `pnpm dev` in a separate terminal, bound to 127.0.0.1:3101. Run `pnpm test:http` and `pnpm test:browser` from another terminal (Microsoft Edge installed). The token is a synthetic fixture credential only; do not deploy this host publicly. The browser tests send the token in the request header; manual viewing requires an authorised local test browser as documented below.

The root headless suite checks package absence of framework imports and fails closed without persistence. Browser tests use real PostgreSQL-backed evidence, axe light/dark and responsive reflow. Manually review visual parity with Logging. DB-01 mandatory; this isolated fixture does not claim qualified time. Application integration separately exercises UTC-01. No production IAM, legal policy, external provider or production assurance is asserted.

For optional authenticated manual visual review, run `pnpm dev:review` in a second terminal while the loopback development server is ready. It opens a temporary headed Edge context and injects the synthetic credential only into the local Audit API requests. Close the review window to finish. No credential is persisted in browser storage or exposed in a URL.

The generic local host Vite CSS sourcemap compatibility hook matches the application-test-template reference; it is excluded from the Audit-specific composition measurement and does not alter Audit or Theme Manager behaviour.

## Operator transport acceptance

The host consumes the public Audit operator transport. The fixture-only intake is a separate local test endpoint, never part of the operational operator bridge. No provider or application operation is fabricated by the operator API. The shared Development Tools package verifies the canonical host toolchain and reports selected Audit composition lines. The selection remains explicitly incomplete pending full attribution, including a review of compact legacy wiring; the existing composition gate remains in place. The unauthenticated render smoke remains a presentation-only local test, not protected-workspace acceptance.
