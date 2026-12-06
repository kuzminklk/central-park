# Vercel deployment

## Project

| Field             | Value                                                             |
| ----------------- | ----------------------------------------------------------------- |
| Vercel project    | `central-park`                                                    |
| Project ID        | `prj_W0PPNef2kskQAEQili73AgKOEfUu`                                |
| Team              | `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)            |
| Framework         | Next.js                                                           |
| Production branch | `main`                                                            |
| Repository        | https://github.com/kuzminklk/central-park (`repoId` `1354886472`) |
| Production domain | https://central-park-volkovysk.vercel.app                         |

The project was migrated from `framework: null` to `nextjs` via the Composio **Vercel** MCP toolkit (`VERCEL_UPDATE_PROJECT2`) and deployed from `main` (`repoId` `1354886472`).

## Deployment history

| Date       | Deployment                         | Result                                                                   |
| ---------- | ---------------------------------- | ------------------------------------------------------------------------ |
| 2026-12-07 | `dpl_C5rorjsiFBPRgfK7y3j4LuAf8Cfg` | Production `READY`, aliased to https://central-park-volkovysk.vercel.app |

## Required configuration

- Framework preset: `nextjs` (migrated from the legacy static HTML sketch).
- Build command: `pnpm build` (default).
- Install command: `pnpm install` (default).
- Environment: `NEXT_PUBLIC_SITE_URL=https://central-park-volkovysk.vercel.app` (`production` and `preview`) so canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD point to the live domain.
- `pnpm-workspace.yaml` sets `verifyDepsBeforeRun: false` and `allowBuilds: false` for `sharp`, `@swc/core`, and `@parcel/watcher` so pnpm 11 skips prebuilt optional install scripts cleanly on Vercel.

## Deploy manually

1. Push `main` to GitHub (`git push origin main`).
2. Trigger `VERCEL_CREATE_NEW_DEPLOYMENT` for `project: prj_W0PPNef2kskQAEQili73AgKOEfUu` with `gitSource: { type: "github", repoId: "1354886472", ref: "main" }` and `target: "production"`.
3. Poll `VERCEL_GET_DEPLOYMENT` until `readyState` is `READY`.

## Rollback

1. List deployments with `VERCEL_GET_DEPLOYMENTS` for `prj_W0PPNef2kskQAEQili73AgKOEfUu`.
2. Re-deploy the last `READY` `deploymentId` or commit SHA via `VERCEL_CREATE_NEW_DEPLOYMENT`.
