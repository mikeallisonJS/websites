<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` to format, lint and type check changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

## This repo

These are Next.js apps, not Vite apps. `vp dev` and `vp build` are therefore not
used — each app has its own `dev`/`build`/`start` scripts that call `next`:

- `vp run dev:mjs` / `dev:slt` / `dev:cob` — start one app's Next.js dev server
- `vp -C apps/<app> run build` — production build of a single app
- `vp run -r build` — build every app

Lint (Oxlint) and format (Oxfmt) settings live in the `lint` and `fmt` blocks of
the root `vite.config.ts`; there is no ESLint or Prettier config in this repo.
`vp install` delegates to pnpm, pinned by `packageManager` in `package.json`.

## No comments

Don't write comments in TS/JS, tests included. Fix what a comment would explain:
rename, extract, add a type or a test. `local/no-comments`
(`lint/no-comments.ts`, an Oxlint JS plugin) fails `vp check` and CI on any
comment except:

- a license header at the top of a file;
- a tool directive (`eslint-disable*`/`oxlint-disable*` naming rules,
  `@ts-expect-error` with a reason, `prettier-ignore`, `/// <reference>`,
  `@vite-ignore`, `#__PURE__`, `v8`/`c8`/`istanbul ignore`, `@jsxImportSource`,
  `@vitest-environment`);
- a `/** */` doc directly before an exported declaration (`export` keyword or
  `export { name }`), or a member of an exported class, interface or type;
- a comment with an `http(s)://` link to the outside constraint it describes.

`*.config.*` files and the ignore list above are out of scope. Test the rule
with `vp test lint/`.

## Shared UI (`packages/ui`)

shadcn-style components on [UI SDK](https://ui-sdk.dev) (`@ui-sdk/react`,
pinned beta). They keep the shadcn/Radix props apps use, `asChild` included.
Before editing one, read `packages/ui/node_modules/@ui-sdk/react/docs/llms.txt`
and the component's page there.

- **Lazy popups:** `Dialog`, `Sheet` and `Drawer` render in site layouts, so
  their roots, triggers and close parts stay light, and the content loads
  `dialog-popup.tsx` / `drawer-popup.tsx` on first open or trigger
  hover/press/focus (`createLazyPopup` in `lib/lazy-popup.ts`, which also
  closes the popup and retries on the next open if its chunk fails to load).
  Import those two files only through `import()`; a static import puts UI
  SDK's ~40 KB gzip popup engine on every page.
- **Top layer:** UI SDK popups open in the browser's top layer, above any
  `z-index`. Keep what must stay visible outside the popup's box (e.g. the
  captainofbass.com player bar sits below the playlist drawer's margin).
- `asChild` maps to UI SDK's `render` via `lib/as-child.ts`; popups render into
  `document.body` via `lib/popup-container.ts`.
- Each app's `global.css` declares `@layer ui-sdk;` above Tailwind.
- Component tests sit beside each component, start with
  `// @vitest-environment jsdom`, import `@mikeallisonjs/ui/lib/test-dom`, and
  run with `vp test`.

## Agent skills

Skills live in `.agents/skills/` (from `mattpocock/skills`, `t3dotgg/tstack`,
`anthropics/skills` for `frontend-design`, and `pbakaus/impeccable`),
symlinked into `.claude/skills/`. Update with `npx skills@latest update -p`.

### Issue tracker

GitHub Issues on `mikeallisonJS/websites`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical roles, using their default names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context — root `CONTEXT-MAP.md` pointing at a `CONTEXT.md` per workspace package. See `docs/agents/domain.md`.
