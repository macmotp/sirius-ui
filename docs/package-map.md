# SiriusUI package map

Choose the package that owns the surface you are building. Start with the shared Vue controls, then add each collection only where the app needs its templates or components.

Package names below use the `@macmotp/` scope. Install published libraries with `@alpha`, for example `npm install @macmotp/sirius-ui-dashboard@alpha`. For styles and component APIs, follow the package guide.

| Package | Use it for | Availability |
| --- | --- | --- |
| [sirius-ui-theme](../packages/theme/readme.md) | CSS tokens, light and dark palettes, and Tailwind utilities. Add it directly when your app imports the theme itself | npm alpha |
| [sirius-ui-vue](../packages/vue/readme.md) | Shared controls and layout primitives such as buttons, forms, tables, dialogs, grids, accordions, and galleries | npm alpha |
| [sirius-ui-dashboard](../packages/dashboard/readme.md) | Admin areas and authenticated workspaces with navigation, metrics, and activity views | npm alpha |
| [sirius-ui-auth](../packages/auth/readme.md) | Sign-in, registration, password recovery, and verification screens | npm alpha |
| [sirius-ui-charts](../packages/charts/readme.md) | Line, bar, donut, and sparkline charts on any surface | npm alpha |
| [sirius-ui-website](../packages/website/readme.md) | Public sites with navigation, landing pages, portfolios, content, FAQs, policy pages, and general contact | npm alpha from `0.1.0-alpha.5` |
| [sirius-ui-hospitality](../packages/hospitality/readme.md) | Room listings, property location, stay search, and reservation summaries for guest journeys | npm alpha from `0.1.0-alpha.5` |
| [sirius-ui-ecommerce](../packages/ecommerce/readme.md) | Product details, catalog browsing, cart and checkout layouts, and customer order views | npm alpha from `0.1.0-alpha.6` |

## Compose across packages

- **Hotel or B&B.** Use Website for the public shell, FAQ, policies, and general contact. Add Hospitality for rooms, stay search, and enquiry or booking presentation. The app supplies property policies, inventory, rates, and request handlers.
- **Product site and customer portal.** Use Website for public content, Dashboard for the signed-in workspace, and Auth for account access. Add Charts where the portal needs data visualization.
- **Storefront and store admin.** Use Website for store information, Ecommerce for product details, product lists, category navigation, shopping carts, checkout summaries, and order views, and Dashboard for the admin.

Each shared template has one owning package. Reuse it by composing packages at the app level. The core package bundles this map and links to the other guides. Install only the library or template collection you use. See the [component catalog](component-catalog.md) for specific exports and the [agent guide](agent-guide.md) for composition rules.
