# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

This is **not a Ghost source checkout** — it is a self-hosted **Ghost CMS installation managed by Ghost-CLI** (`ghost-local`, running Ghost `6.49.0` in **development** mode). It is not a git repository. The layout is created and maintained by the `ghost` CLI, so treat the top level as a deployment directory, not application source:

- `config.development.json` — the active config (dev mode). Ghost URL `http://localhost:2368/`, SQLite DB at `content/data/ghost-local.db`, mail transport `Direct`, logs to file + stdout.
- `.ghost-cli` — Ghost-CLI instance metadata (active version, channel `stable`, `running: development`). Do not hand-edit.
- `.ghostpid` / `.ghost-cli` are runtime state.
- `content/` — the **content path** (persistent, survives version upgrades): `data/` (SQLite DB), `themes/`, `images/`, `media/`, `files/`, `logs/`, `settings/`, `apps/`, `adapters/`, `public/`.
- `versions/<version>/` — the extracted Ghost release (the actual application code). `current` is a symlink to the active version (`versions/6.49.0`).
- `content/themes/casper` and `content/themes/source` are symlinks into `current/content/themes/` (the default bundled themes).

Custom work belongs in `content/` (themes, adapters, config) — **never** edit files under `versions/`, as they are replaced on `ghost update`.

## Running and managing the instance

Use the Ghost-CLI (`ghost`, installed globally via nvm; Node `v24.15.0`) from the installation root:

```bash
ghost start          # start Ghost (dev mode per .ghost-cli)
ghost stop
ghost restart
ghost ls             # list instances and status
ghost log            # tail logs
ghost update         # upgrade Ghost to a new version (adds a new versions/ dir, repoints current)
ghost setup          # (re)configure the instance
```

The site runs at `http://localhost:2368/`; admin at `http://localhost:2368/ghost/`.

Logs are also available directly at `content/logs/http___localhost_2368__development.log` and `.error.log`.

## The database

SQLite at `content/data/ghost-local.db`. There is no separate migration step for normal operation — Ghost runs pending migrations automatically on boot. To reset local data, stop Ghost and remove/replace the DB file (this destroys all posts/settings).

## Ghost application architecture (inside `versions/6.49.0/`)

The vendored Ghost release is a **pnpm workspace monorepo**. Entry point is `index.js` → `ghost.js` → `core/boot.js`. Key areas under `core/`:

- `core/server/` — the backend. Notable subtrees:
  - `web/` — Express apps and routing (split into the public **frontend** site, the **Admin API**, the **Content API**, and members).
  - `api/` — API controllers/serializers/validators (versioned; `endpoints/` holds the resource logic).
  - `models/` — Bookshelf/Knex ORM models.
  - `data/` — schema, migrations, and DB access.
  - `services/` — domain services (members, email/newsletters, settings, url generation, themes, etc.); most business logic lives here.
  - `adapters/` — pluggable storage/cache/scheduling adapters (overridable via `content/adapters/`).
- `core/frontend/` — theme rendering layer: Handlebars helpers, routing/dynamic routing, template loading, and the `{{ghost_head}}`/`{{ghost_foot}}` asset pipeline.
- `core/shared/` — cross-cutting concerns (config loading, logging, sentry, i18n) shared by server and frontend.
- `core/built/` — prebuilt Admin client and static assets shipped in the release (do not edit).

Ghost is **headless-capable**: the same backend serves the themed frontend, a JSON Content API (read), and an Admin API (read/write). Themes consume data through Handlebars context provided by the frontend rendering layer, not by calling APIs directly.

## Working on Ghost source (only if intentionally developing the release, not the install)

The scripts below live in `versions/6.49.0/package.json` and use **pnpm** + **vitest**. These are only relevant if you are modifying Ghost core itself (unusual for this instance-style repo):

```bash
pnpm dev                       # nodemon index.js
pnpm build:assets              # build CSS + minify JS
pnpm test                      # unit tests (vitest)
pnpm test:unit
pnpm test:integration
pnpm test:e2e
pnpm test:all                  # unit + integration + e2e + lint
pnpm test:single <path>        # run one test file (routes to the right vitest config by path)
pnpm test:watch                # vitest watch
pnpm migrate:create            # scaffold a new DB migration
```

`test:single` picks the config automatically: `test/unit/*` runs against the default vitest config; other paths run against `vitest.config.db.ts` (which provisions a database).
