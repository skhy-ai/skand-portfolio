# Graph-Guided Code Review Triage

Generated: `2026-12-21T15:12:59+00:00` | **What to Fix:** 444 | **What NOT to Fix:** 145

## What to Fix (Actionable Targets)

### `parse_errors` (0)
- _None_

### `import_cycles` (1)
- **[Required]** `src/routeTree.gen.ts` (`L1-L40`): Circular dependency across 2 modules: src/routeTree.gen.ts -> src/router.tsx -> _Extract shared types/interfaces into a lower-layer module_

### `oversized_modules` (10)
- **[Structural]** `.output/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): 15711 lines, 655 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/@tanstack/router-core+[...].mjs` (`L1-L120`): 3041 lines, 229 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/h3+rou3+srvx.mjs` (`L1-L120`): 523 lines, 32 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/seroval.mjs` (`L1-L120`): 498 lines, 53 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/tailwind-merge.mjs` (`L1-L120`): 3605 lines, 38 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/tanstack__query-core.mjs` (`L1-L120`): 3264 lines, 58 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/router-BfpdOP7V.mjs` (`L1-L120`): 873 lines, 5 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/server-D8mjWOro.mjs` (`L1-L120`): 1730 lines, 115 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/index.mjs` (`L1-L120`): 656 lines, 12 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `src/components/ui/sidebar.tsx` (`L1-L120`): 744 lines, 2 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_

### `untested_hotspots` (9)
- **[Required]** `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs` (`L1-L120`): High fan-in (10 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): High fan-in (8 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/lucide-react.mjs` (`L1-L120`): High fan-in (31 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/react+tanstack__react-query.mjs` (`L1-L81`): High fan-in (9 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_runtime.mjs` (`L1-L24`): High fan-in (11 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_ssr/button-B2wejuZy.mjs` (`L1-L48`): High fan-in (6 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_ssr/company-info-DoNbY6yr.mjs` (`L1-L120`): High fan-in (5 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/components/ui/button.tsx` (`L1-L49`): High fan-in (12 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/lib/utils.ts` (`L1-L6`): High fan-in (43 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_

### `missing_docstrings` (43)
- **[Docs]** `.output/public/assets/apps-DGXUahnK.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/circle-check-D1LSutmD.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/contact-FoFWMWe5.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/globe-CeRiEDpd.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/index-B72Mpq9z.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/lock-B6DZ3HOP.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/message-square-1S14j5IQ.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/routes-C9cPbT3Z.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/services-Cgf5YmL2.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/shield-D2H_w72j.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/public/assets/work-CBGxPv3P.js` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_chunks/ssr-renderer.mjs` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs` (`L28-L32`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/@radix-ui/react-slot+[...].mjs` (`L10-L12`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/@tanstack/react-router+[...].mjs` (`L73-L76`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/@tanstack/router-core+[...].mjs` (`L21-L24`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/class-variance-authority+clsx.mjs` (`L11-L14`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/h3+rou3+srvx.mjs` (`L15-L17`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/h3-v2+rou3+srvx.mjs` (`L73-L75`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/lucide-react.mjs` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/react+tanstack__react-query.mjs` (`L16-L32`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/seroval.mjs` (`L16-L24`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/tailwind-merge.mjs` (`L26-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/tanstack__history.mjs` (`L15-L18`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_libs/tanstack__query-core.mjs` (`L68-L72`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/apps-CbhtVOVD.mjs` (`L17-L235`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/button-B2wejuZy.mjs` (`L10-L12`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/contact-D9dayVto.mjs` (`L10-L416`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/createCsrfMiddleware-B2To0gPJ.mjs` (`L7-L12`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/router-BfpdOP7V.mjs` (`L116-L149`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/routes-BLKluYzM.mjs` (`L8-L341`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/server-D8mjWOro.mjs` (`L14-L16`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/services-BmTLwaYY.mjs` (`L144-L444`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/ssr.mjs` (`L4-L9`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/start-DiXqMXUp.mjs` (`L1-L30`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/_ssr/work-C9GkMep4.mjs` (`L8-L8`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `.output/server/index.mjs` (`L387-L391`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `src/routes/__root.tsx` (`L32-L56`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `src/routes/apps.tsx` (`L48-L246`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- **[Docs]** `src/routes/contact.tsx` (`L51-L452`): Missing module or public symbol docstring / why-comment -> _Add concise docstrings/why-comments per documentation-and-adrs (or confirm deletion if unused/orphan)_
- _...and 3 more in `review-triage.json`_

### `orphan_candidates` (381)
- **[Confirm Before Delete]** `.output/public/assets/apps-DGXUahnK.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/circle-check-D1LSutmD.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/contact-FoFWMWe5.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/globe-CeRiEDpd.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/index-B72Mpq9z.js` (`L1-L12`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/lock-B6DZ3HOP.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/message-square-1S14j5IQ.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/routes-C9cPbT3Z.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/services-Cgf5YmL2.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/shield-D2H_w72j.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/work-CBGxPv3P.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_chunks/ssr-renderer.mjs` (`L1-L15`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/apps-CbhtVOVD.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` (`L1-L5`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/router-BfpdOP7V.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/routes-BLKluYzM.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/services-BmTLwaYY.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/start-DiXqMXUp.mjs` (`L1-L45`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/work-C9GkMep4.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_tanstack-start-manifest_v-CUtN_4MQ.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/index.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `eslint.config.js` (`L1-L40`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `scripts/ensure-publish.js` (`L1-L52`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/accordion.tsx` (`L1-L51`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/alert-dialog.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/alert.tsx` (`L1-L49`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/aspect-ratio.tsx` (`L1-L5`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/avatar.tsx` (`L1-L47`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/badge.tsx` (`L1-L32`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/breadcrumb.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/calendar.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/card.tsx` (`L1-L55`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/carousel.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/chart.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/checkbox.tsx` (`L1-L26`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/collapsible.tsx` (`L1-L11`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/command.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/context-menu.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/drawer.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `src/components/ui/dropdown-menu.tsx` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- _...and 341 more in `review-triage.json`_

## What NOT to Fix (Do Not Touch / Already Healthy)

### `declared_roots` (4)
- `src/routes/index.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/app-routing.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/commercial-offer.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/interest-form.test.ts`: Declared root, test, entrypoint, or route handler

### `ignored_directories` (0)
- _None_

### `dynamic_hooks` (141)
- `.output/server/_chunks/ssr-renderer.mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.output/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- _...and 121 more in `review-triage.json`_

### `healthy_unchanged` (0)
- _None_
