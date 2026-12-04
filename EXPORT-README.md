# IPXCOM.COM source export

This archive is a source-and-assets export of the existing IPXCOM website project, captured on 2026-12-04 from the clean working tree at `/home/ubuntu/ipxcom-website`.

## Saved source identity

- Website project: `ipxcom-website`
- Project ID: `YN8Q6rhaLnbX2kFKG4vuZz`
- Webdev Resource URI: `manus-resource://manus-webdev/project/wdp_43e06bcfe7ed900dc1da7cf5`
- Saved checkpoint / Git commit: `cff771d173356f484bc8531aaea63e1139f5c76b`
- Commit date: `2026-11-24T19:05:40Z`
- Commit subject: `Added the supplied unchanged DefendingAgainstAIEnabledCyberThreats.docx to client/public/library/defending-against-ai-enabled-cyber-threats.docx...`
- Working-tree status at export: clean
- Webdev Auto Publish at export: false

## Included

The export preserves the project source and customer-facing assets, including:

- `client/src` React/TypeScript source, components, pages, hooks, and styles
- `client/public` static routes, HTML, CSS, JavaScript, images, videos/caption assets, Engineering Library source documents, and other public assets
- `server`, `shared`, tests, and the Drizzle schema/migrations under `drizzle`
- `package.json`, `pnpm-lock.yaml`, TypeScript/Vite/Vitest/Drizzle configuration, patches, project docs, and repository ignore/format rules
- `project-config.sanitized.json`, containing non-secret project identity and commands only

## Intentionally omitted

- `.git` history and repository metadata (the current checkpoint/commit is recorded above)
- `node_modules`, pnpm stores, `dist`, build output, coverage, caches, logs, and Webdev checkpoint artifacts
- `.env` files, database URLs, access tokens, API keys, private keys, and credential-bearing `.project-config.json`
- Live database records and external service account state
- Unrelated files outside the IPXCOM project workspace

## Local setup and commands

Use Node.js with pnpm matching the repository's `packageManager` declaration, then run:

```bash
pnpm install --frozen-lockfile
pnpm run dev       # existing development server command; listens on port 3000
pnpm run build     # Vite frontend build and esbuild server bundle
pnpm run check     # TypeScript no-emit check
pnpm test          # Vitest suite
pnpm start         # production server after pnpm run build
```

The project expects runtime configuration such as the database connection and platform-provided authentication/analytics values through environment variables. Those values are not part of this export and must be supplied separately in a secure environment. Drizzle schema and migration source is included, but no live database contents are included.

## Export validation

The accompanying ZIP was tested with `unzip -t`. Required source directories and files were checked after extraction: `client/src`, `client/public`, `server`, `shared`, `drizzle`, `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `vitest.config.ts`, and `tsconfig.json`.
