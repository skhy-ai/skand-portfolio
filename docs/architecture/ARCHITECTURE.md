# Architecture & Code Graph

Generated: `2026-12-21T15:12:48+00:00` | Modules: **114** | Edges: **185** | Symbols: **1371** | Missing Docs: **96** | Orphan Modules: **63**

## Dependency Graph

```mermaid
flowchart LR
  _output_server__chunks_ssr_renderer_mjs[".output/server/_chunks/ssr-renderer.mjs"] --> _output_server__libs_h3_rou3_srvx_mjs[".output/server/_libs/h3+rou3+srvx.mjs"]
  _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__libs__radix_ui_react_slot_______mjs[".output/server/_libs/@radix-ui/react-slot+[...].mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__libs__radix_ui_react_slot_______mjs[".output/server/_libs/@radix-ui/react-slot+[...].mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"] --> _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"]
  _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"] --> _output_server__libs_tanstack__history_mjs[".output/server/_libs/tanstack__history.mjs"]
  _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__libs__tanstack_router_core_______mjs[".output/server/_libs/@tanstack/router-core+[...].mjs"] --> _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"]
  _output_server__libs_lucide_react_mjs[".output/server/_libs/lucide-react.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__libs_lucide_react_mjs[".output/server/_libs/lucide-react.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__libs_seroval_mjs[".output/server/_libs/seroval.mjs"] --> _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"]
  _output_server__libs_seroval_mjs[".output/server/_libs/seroval.mjs"] --> _output_server__libs__tanstack_router_core_______mjs[".output/server/_libs/@tanstack/router-core+[...].mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__libs_lucide_react_mjs[".output/server/_libs/lucide-react.mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__ssr_apps_CbhtVOVD_mjs[".output/server/_ssr/apps-CbhtVOVD.mjs"] --> _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__libs__radix_ui_react_slot_______mjs[".output/server/_libs/@radix-ui/react-slot+[...].mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__libs_class_variance_authority_clsx_mjs[".output/server/_libs/class-variance-authority+clsx.mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__libs_tailwind_merge_mjs[".output/server/_libs/tailwind-merge.mjs"]
  _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__libs_lucide_react_mjs[".output/server/_libs/lucide-react.mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"]
  _output_server__ssr_contact_D9dayVto_mjs[".output/server/_ssr/contact-D9dayVto.mjs"] --> _output_server__ssr_company_info_DoNbY6yr_mjs[".output/server/_ssr/company-info-DoNbY6yr.mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__libs__radix_ui_react_compose_refs_______mjs[".output/server/_libs/@radix-ui/react-compose-refs+[...].mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__libs__tanstack_react_router_______mjs[".output/server/_libs/@tanstack/react-router+[...].mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__libs_lucide_react_mjs[".output/server/_libs/lucide-react.mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__libs_react_tanstack__react_query_mjs[".output/server/_libs/react+tanstack__react-query.mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__libs_tanstack__query_core_mjs[".output/server/_libs/tanstack__query-core.mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__runtime_mjs[".output/server/_runtime.mjs"]
  _output_server__ssr_router_BfpdOP7V_mjs[".output/server/_ssr/router-BfpdOP7V.mjs"] --> _output_server__ssr_button_B2wejuZy_mjs[".output/server/_ssr/button-B2wejuZy.mjs"]
  %% Truncated: showing 40 of 185 edges
```

## Modules Index

| Module | Lang | Role / Summary | Lines | Symbols | In | Out |
|---|---|---|---:|---:|---:|---:|
| `.output/public/assets/apps-DGXUahnK.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/circle-check-D1LSutmD.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/contact-FoFWMWe5.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/globe-CeRiEDpd.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/index-B72Mpq9z.js` | javascript | - | 12 | 0 | 0 | 0 |
| `.output/public/assets/lock-B6DZ3HOP.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/message-square-1S14j5IQ.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/routes-C9cPbT3Z.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/services-Cgf5YmL2.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/shield-D2H_w72j.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/work-CBGxPv3P.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/server/_chunks/ssr-renderer.mjs` | javascript | - | 15 | 2 | 0 | 1 |
| `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs` | javascript | - | 430 | 19 | 10 | 1 |
| `.output/server/_libs/@radix-ui/react-slot+[...].mjs` | javascript | - | 151 | 10 | 1 | 2 |
| `.output/server/_libs/@tanstack/react-router+[...].mjs` | javascript | - | 15711 | 655 | 8 | 4 |
| `.output/server/_libs/@tanstack/router-core+[...].mjs` | javascript | - | 3041 | 229 | 2 | 1 |
| `.output/server/_libs/class-variance-authority+clsx.mjs` | javascript | region node_modules/clsx/dist/clsx.mjs | 69 | 2 | 1 | 0 |
| `.output/server/_libs/h3+rou3+srvx.mjs` | javascript | region node_modules/h3/node_modules/srvx/dist/adapters/cloudflare.mjs | 523 | 32 | 2 | 0 |
| `.output/server/_libs/h3-v2+rou3+srvx.mjs` | javascript | region node_modules/srvx/dist/adapters/cloudflare.mjs | 294 | 9 | 2 | 0 |
| `.output/server/_libs/hookable.mjs` | javascript | region node_modules/hookable/dist/index.mjs | 41 | 1 | 1 | 0 |
| `.output/server/_libs/lucide-react.mjs` | javascript | - | 540 | 0 | 31 | 2 |
| `.output/server/_libs/react+tanstack__react-query.mjs` | javascript | - | 81 | 1 | 9 | 2 |
| `.output/server/_libs/seroval.mjs` | javascript | - | 498 | 53 | 1 | 2 |
| `.output/server/_libs/tailwind-merge.mjs` | javascript | region node_modules/tailwind-merge/dist/bundle-mjs.mjs | 3605 | 38 | 2 | 0 |
| `.output/server/_libs/tanstack__history.mjs` | javascript | region node_modules/@tanstack/history/dist/esm/index.js | 408 | 20 | 2 | 0 |
| `.output/server/_libs/tanstack__query-core.mjs` | javascript | region node_modules/@tanstack/query-core/build/modern/subscribable.js | 3264 | 58 | 1 | 0 |
| `.output/server/_runtime.mjs` | javascript | region \0rolldown/runtime.js | 24 | 0 | 11 | 0 |
| `.output/server/_ssr/apps-CbhtVOVD.mjs` | javascript | - | 237 | 1 | 0 | 6 |
| `.output/server/_ssr/button-B2wejuZy.mjs` | javascript | - | 48 | 1 | 6 | 6 |
| `.output/server/_ssr/company-info-DoNbY6yr.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/company-info-DoNbY6yr.js | 356 | 0 | 5 | 0 |
| `.output/server/_ssr/contact-D9dayVto.mjs` | javascript | - | 418 | 2 | 0 | 6 |
| `.output/server/_ssr/createCsrfMiddleware-B2To0gPJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/createCsrfMiddleware-B2To0gPJ.js | 82 | 7 | 2 | 0 |
| `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/empty-plugin-adapters-D9UWiqvJ.js | 5 | 0 | 0 | 0 |
| `.output/server/_ssr/router-BfpdOP7V.mjs` | javascript | - | 873 | 5 | 0 | 8 |
| `.output/server/_ssr/routes-BLKluYzM.mjs` | javascript | - | 343 | 1 | 0 | 5 |
| `.output/server/_ssr/server-D8mjWOro.mjs` | javascript | - | 1730 | 115 | 0 | 9 |
| `.output/server/_ssr/services-BmTLwaYY.mjs` | javascript | - | 446 | 2 | 0 | 7 |
| `.output/server/_ssr/ssr.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/index.js | 130 | 10 | 1 | 0 |
| `.output/server/_ssr/start-DiXqMXUp.mjs` | javascript | - | 45 | 1 | 0 | 2 |
| `.output/server/_ssr/work-C9GkMep4.mjs` | javascript | - | 247 | 2 | 0 | 5 |
| `.output/server/_tanstack-start-manifest_v-CUtN_4MQ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-CUtN_4MQ.js | 65 | 0 | 0 | 0 |
| `.output/server/index.mjs` | javascript | - | 656 | 12 | 0 | 3 |
| `eslint.config.js` | javascript | - | 40 | 0 | 0 | 0 |
| `scripts/ensure-publish.js` | javascript | - | 52 | 0 | 0 | 0 |
| `src/components/CloudBackdrop.tsx` | typescript | Turquoise-tinted "Skhy" sky and layered drifting clouds rendered behind the page. | 93 | 1 | 1 | 0 |
| `src/components/MarketingFlyerCard.tsx` | typescript | - | 135 | 3 | 1 | 3 |
| `src/components/ui/accordion.tsx` | typescript | - | 51 | 0 | 0 | 2 |
| `src/components/ui/alert-dialog.tsx` | typescript | - | 115 | 2 | 0 | 2 |
| `src/components/ui/alert.tsx` | typescript | - | 49 | 0 | 0 | 1 |
| `src/components/ui/aspect-ratio.tsx` | typescript | - | 5 | 0 | 0 | 0 |
| `src/components/ui/avatar.tsx` | typescript | - | 47 | 0 | 0 | 1 |
| `src/components/ui/badge.tsx` | typescript | - | 32 | 2 | 0 | 1 |
| `src/components/ui/breadcrumb.tsx` | typescript | - | 101 | 2 | 0 | 2 |
| `src/components/ui/button.tsx` | typescript | - | 49 | 1 | 12 | 1 |
| `src/components/ui/calendar.tsx` | typescript | - | 177 | 2 | 0 | 3 |
| `src/components/ui/card.tsx` | typescript | - | 55 | 0 | 0 | 1 |
| `src/components/ui/carousel.tsx` | typescript | - | 240 | 1 | 0 | 3 |
| `src/components/ui/chart.tsx` | typescript | - | 331 | 3 | 0 | 1 |
| `src/components/ui/checkbox.tsx` | typescript | - | 26 | 0 | 0 | 2 |
| `src/components/ui/collapsible.tsx` | typescript | - | 11 | 0 | 0 | 0 |
| `src/components/ui/command.tsx` | typescript | - | 143 | 2 | 0 | 3 |
| `src/components/ui/context-menu.tsx` | typescript | - | 186 | 1 | 0 | 2 |
| `src/components/ui/dialog.tsx` | typescript | - | 104 | 2 | 1 | 2 |
| `src/components/ui/drawer.tsx` | typescript | - | 98 | 3 | 0 | 1 |
| `src/components/ui/dropdown-menu.tsx` | typescript | - | 187 | 1 | 0 | 2 |
| `src/components/ui/form.tsx` | typescript | - | 171 | 1 | 0 | 2 |
| `src/components/ui/hover-card.tsx` | typescript | - | 27 | 0 | 0 | 1 |
| `src/components/ui/input-otp.tsx` | typescript | - | 73 | 0 | 0 | 2 |
| `src/components/ui/input.tsx` | typescript | - | 22 | 0 | 1 | 1 |
| `src/components/ui/label.tsx` | typescript | - | 21 | 0 | 1 | 1 |
| `src/components/ui/menubar.tsx` | typescript | - | 228 | 6 | 0 | 2 |
| `src/components/ui/navigation-menu.tsx` | typescript | - | 120 | 0 | 0 | 2 |
| `src/components/ui/pagination.tsx` | typescript | - | 98 | 5 | 0 | 3 |
| `src/components/ui/popover.tsx` | typescript | - | 31 | 0 | 0 | 1 |
| `src/components/ui/progress.tsx` | typescript | - | 25 | 0 | 0 | 1 |
| `src/components/ui/radio-group.tsx` | typescript | - | 36 | 0 | 0 | 2 |
| `src/components/ui/resizable.tsx` | typescript | - | 37 | 2 | 0 | 2 |
| `src/components/ui/scroll-area.tsx` | typescript | - | 44 | 0 | 0 | 1 |
| `src/components/ui/select.tsx` | typescript | - | 152 | 0 | 0 | 2 |
| `src/components/ui/separator.tsx` | typescript | - | 24 | 0 | 1 | 1 |
| `src/components/ui/sheet.tsx` | typescript | - | 122 | 3 | 1 | 2 |
| `src/components/ui/sidebar.tsx` | typescript | - | 744 | 2 | 0 | 9 |
| `src/components/ui/skeleton.tsx` | typescript | - | 7 | 1 | 1 | 1 |
| `src/components/ui/slider.tsx` | typescript | - | 23 | 0 | 0 | 1 |
| `src/components/ui/sonner.tsx` | typescript | - | 23 | 1 | 0 | 0 |
| `src/components/ui/switch.tsx` | typescript | - | 27 | 0 | 0 | 1 |
| `src/components/ui/table.tsx` | typescript | - | 94 | 0 | 0 | 1 |
| `src/components/ui/tabs.tsx` | typescript | - | 53 | 0 | 0 | 1 |
| `src/components/ui/textarea.tsx` | typescript | - | 21 | 0 | 0 | 1 |
| `src/components/ui/toggle-group.tsx` | typescript | - | 57 | 0 | 0 | 2 |
| `src/components/ui/toggle.tsx` | typescript | - | 42 | 0 | 1 | 1 |
| `src/components/ui/tooltip.tsx` | typescript | - | 32 | 0 | 1 | 1 |
| `src/hooks/use-mobile.tsx` | typescript | - | 19 | 2 | 1 | 0 |
| `src/lib/company-info.ts` | typescript | Centralized Single Source of Truth for SKAND Technologies Details & Legal Entities | 385 | 1 | 7 | 0 |
| `src/lib/error-capture.ts` | typescript | Captures the original Error out-of-band so server.ts can recover the stack | 81 | 6 | 1 | 0 |
| `src/lib/error-page.ts` | typescript | - | 30 | 1 | 2 | 0 |
| `src/lib/interest.ts` | typescript | - | 63 | 3 | 1 | 0 |
| `src/lib/utils.ts` | typescript | - | 6 | 1 | 43 | 1 |
| `src/routeTree.gen.ts` | typescript | eslint-disable | 141 | 7 | 2 | 8 |
| `src/router.tsx` | typescript | - | 16 | 1 | 1 | 1 |
| `src/routes/__root.tsx` | typescript | - | 478 | 4 | 1 | 4 |
| `src/routes/apps.tsx` | typescript | - | 246 | 1 | 1 | 2 |
| `src/routes/contact.tsx` | typescript | - | 452 | 2 | 1 | 3 |
| `src/routes/index.tsx` | typescript | Root/Entrypoint | 314 | 1 | 1 | 3 |
| `src/routes/services.tsx` | typescript | - | 303 | 1 | 1 | 4 |
| `src/routes/work.tsx` | typescript | - | 262 | 2 | 1 | 3 |
| `src/server.ts` | typescript | - | 61 | 3 | 0 | 2 |
| `src/start.ts` | typescript | - | 30 | 0 | 1 | 1 |
| `src/test/app-routing.test.tsx` | typescript | Root/Entrypoint | 45 | 0 | 0 | 1 |
| `src/test/commercial-offer.test.ts` | typescript | Root/Entrypoint | 58 | 0 | 0 | 1 |
| `src/test/interest-form.test.ts` | typescript | Root/Entrypoint | 97 | 0 | 0 | 1 |
| `src/test/setup.ts` | typescript | - | 23 | 0 | 0 | 0 |
| `vite.config.ts` | typescript | @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually | 15 | 0 | 0 | 0 |
| `vitest.config.ts` | typescript | - | 16 | 0 | 0 | 0 |

## External APIs & Background Services

_No external HTTP API or IPC service calls detected._

## Orphan Candidates (Confirm Before Deleting)

- **Module**: `.output/public/assets/apps-DGXUahnK.js`
- **Module**: `.output/public/assets/circle-check-D1LSutmD.js`
- **Module**: `.output/public/assets/contact-FoFWMWe5.js`
- **Module**: `.output/public/assets/globe-CeRiEDpd.js`
- **Module**: `.output/public/assets/index-B72Mpq9z.js`
- **Module**: `.output/public/assets/lock-B6DZ3HOP.js`
- **Module**: `.output/public/assets/message-square-1S14j5IQ.js`
- **Module**: `.output/public/assets/routes-C9cPbT3Z.js`
- **Module**: `.output/public/assets/services-Cgf5YmL2.js`
- **Module**: `.output/public/assets/shield-D2H_w72j.js`
- **Module**: `.output/public/assets/work-CBGxPv3P.js`
- **Module**: `.output/server/_chunks/ssr-renderer.mjs`
- **Module**: `.output/server/_ssr/apps-CbhtVOVD.mjs`
- **Module**: `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs`
- **Module**: `.output/server/_ssr/router-BfpdOP7V.mjs`
- **Module**: `.output/server/_ssr/routes-BLKluYzM.mjs`
- **Module**: `.output/server/_ssr/services-BmTLwaYY.mjs`
- **Module**: `.output/server/_ssr/start-DiXqMXUp.mjs`
- **Module**: `.output/server/_ssr/work-C9GkMep4.mjs`
- **Module**: `.output/server/_tanstack-start-manifest_v-CUtN_4MQ.mjs`
- **Module**: `.output/server/index.mjs`
- **Module**: `eslint.config.js`
- **Module**: `scripts/ensure-publish.js`
- **Module**: `src/components/ui/accordion.tsx`
- **Module**: `src/components/ui/alert-dialog.tsx`
- **Module**: `src/components/ui/alert.tsx`
- **Module**: `src/components/ui/aspect-ratio.tsx`
- **Module**: `src/components/ui/avatar.tsx`
- **Module**: `src/components/ui/badge.tsx`
- **Module**: `src/components/ui/breadcrumb.tsx`
- **Module**: `src/components/ui/calendar.tsx`
- **Module**: `src/components/ui/card.tsx`
- **Module**: `src/components/ui/carousel.tsx`
- **Module**: `src/components/ui/chart.tsx`
- **Module**: `src/components/ui/checkbox.tsx`
- **Module**: `src/components/ui/collapsible.tsx`
- **Module**: `src/components/ui/command.tsx`
- **Module**: `src/components/ui/context-menu.tsx`
- **Module**: `src/components/ui/drawer.tsx`
- **Module**: `src/components/ui/dropdown-menu.tsx`
- **Module**: `src/components/ui/form.tsx`
- **Module**: `src/components/ui/hover-card.tsx`
- **Module**: `src/components/ui/input-otp.tsx`
- **Module**: `src/components/ui/menubar.tsx`
- **Module**: `src/components/ui/navigation-menu.tsx`
- **Module**: `src/components/ui/pagination.tsx`
- **Module**: `src/components/ui/popover.tsx`
- **Module**: `src/components/ui/progress.tsx`
- **Module**: `src/components/ui/radio-group.tsx`
- **Module**: `src/components/ui/resizable.tsx`
- **Module**: `src/components/ui/scroll-area.tsx`
- **Module**: `src/components/ui/select.tsx`
- **Module**: `src/components/ui/sidebar.tsx`
- **Module**: `src/components/ui/slider.tsx`
- **Module**: `src/components/ui/sonner.tsx`
- **Module**: `src/components/ui/switch.tsx`
- **Module**: `src/components/ui/table.tsx`
- **Module**: `src/components/ui/tabs.tsx`
- **Module**: `src/components/ui/textarea.tsx`
- **Module**: `src/components/ui/toggle-group.tsx`
- **Module**: `src/test/setup.ts`
- **Module**: `vite.config.ts`
- **Module**: `vitest.config.ts`
- **Symbol**: `.output/server/_chunks/ssr-renderer.mjs:3` (`fetchViteEnv`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:57` (`ComponentDummy`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:59` (`PureComponent`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:70` (`noop`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:155` (`mapChildren`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:163` (`lazyInitializer`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-compose-refs+[...].mjs:205` (`addTransitionType`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-slot+[...].mjs:10` (`isFunction`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-slot+[...].mjs:46` (`createSlot`)
- **Symbol**: `.output/server/_libs/@radix-ui/react-slot+[...].mjs:82` (`createSlottable`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:352` (`compileDecodeCharMap`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:603` (`sortDynamic`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:644` (`processRouteMasks`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:659` (`findFlatMatch`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:670` (`findSingleMatch`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:682` (`findRouteMatch`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:702` (`processRouteTree`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1031` (`getSafeSessionStorage`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1132` (`parseSearchWith`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1161` (`stringifySearchWith`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1184` (`rewriteBasepath`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1227` (`createNonReactiveMutableStore`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1239` (`createNonReactiveReadonlyStore`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1244` (`createRouterStores`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1487` (`build`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1622` (`consider`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1634` (`invalidate`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1774` (`previousAt`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:1955` (`legacyMiddleware`)
- **Symbol**: `.output/server/_libs/@tanstack/react-router+[...].mjs:2009` (`findGlobalNotFoundRouteId`)
