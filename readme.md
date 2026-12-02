<p align="center"><img src="./sirius_ui.svg" width="96" height="96" alt="SiriusUI logo" /></p>

# SiriusUI

[![npm alpha version](https://img.shields.io/npm/v/@macmotp%2Fsirius-ui-vue/alpha?label=alpha)](https://www.npmjs.com/package/@macmotp/sirius-ui-vue)
[![Vue monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-vue?label=vue%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-vue)
[![Theme monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-theme?label=theme%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-theme)
[![Dashboard monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-dashboard?label=dashboard%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-dashboard)
[![Charts monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-charts?label=charts%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-charts)
[![Auth monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-auth?label=auth%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-auth)
[![Website monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-website?label=website%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-website)
[![Hospitality monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-hospitality?label=hospitality%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-hospitality)
[![Ecommerce monthly npm downloads](https://img.shields.io/npm/dm/@macmotp%2Fsirius-ui-ecommerce?label=ecommerce%20downloads)](https://www.npmjs.com/package/@macmotp/sirius-ui-ecommerce)

Reusable Vue 3 components, CSS tokens, optional charts, and dashboard compositions for building interfaces with AI agents.

Start with the [agent guide](docs/agent-guide.md), then use the [component catalog](docs/component-catalog.md) to choose public exports and read their contracts. Use [dashboard patterns](docs/dashboard-patterns.md) when assembling pages. Agents should preserve component defaults, models, slots, events, and keyboard and focus behavior unless the task calls for a change. Applications own routes, API calls, permissions, and state.

## Choose a package

Use the [package map](docs/package-map.md) to find the collection that matches your app. It shows which packages are on npm and how to combine them. Website owns general public pages, while Hospitality owns the guest stay experience.

## Installation

Install the published packages from the `alpha` channel. Release `0.1.0-alpha.6` includes the first npm version of Ecommerce. Vue components require Vue `^3.5.0`.

```sh
yarn add @macmotp/sirius-ui-vue@alpha
```

For dashboard layouts and composed cards, add the dashboard package. Charts are optional.

```sh
yarn add @macmotp/sirius-ui-dashboard@alpha
# Optional
yarn add @macmotp/sirius-ui-charts@alpha
```

For authentication layouts and controlled forms, add the auth package.

```sh
yarn add @macmotp/sirius-ui-auth@alpha
```

For a property site, install Website for public pages and Hospitality for the guest journey. You can also use Website by itself for a general public site.

```sh
npm install @macmotp/sirius-ui-website@alpha @macmotp/sirius-ui-hospitality@alpha
```

For a storefront, add Ecommerce for product, cart, and order components.

```sh
yarn add @macmotp/sirius-ui-ecommerce@alpha
```

Import the styles for the packages you use once in your application entry.

```ts
import '@macmotp/sirius-ui-vue/style.css'
import '@macmotp/sirius-ui-dashboard/style.css'
import '@macmotp/sirius-ui-charts/style.css'
import '@macmotp/sirius-ui-auth/style.css'
import '@macmotp/sirius-ui-website/style.css'
import '@macmotp/sirius-ui-hospitality/style.css'
import '@macmotp/sirius-ui-ecommerce/style.css'
```

Compiled CSS includes theme tokens and component styles. Your application can use its own CSS or Tailwind to style slot content. The application owns resets, font loading, appearance, and its preferred icon set. See [icon configuration](docs/icons.md).

```vue
<script setup lang="ts">
import { SButton, SCard } from '@macmotp/sirius-ui-vue'
</script>

<template>
  <SCard>
    <template #header><h2>Workspace</h2></template>
    <SButton>Continue</SButton>
  </SCard>
</template>
```

The theme is installed through the component packages' dependencies. Install `@macmotp/sirius-ui-theme@alpha` directly if your application imports its CSS tokens or Tailwind entry.

## Agent documentation

The [agent guide](docs/agent-guide.md) defines how to translate generic requests into suitable page compositions, how components fit together, which adaptations belong in the app, and how to verify the result. Use [hospitality patterns](docs/hospitality-patterns.md) for property/guest journeys, [website patterns](docs/website-patterns.md) for public-facing pages and [dashboard patterns](docs/dashboard-patterns.md) for application shells.

Each prepared library includes a documentation bundle at `node_modules/@macmotp/sirius-ui-<package>/dist/docs/readme.md`. Follow that entry to the package map and component catalog, then read the relevant contracts. The bundle contains all package guides, so agents can choose components before adding an optional package. Check the registry for release availability and the installed package for its exports. Source and working-example links point to the corresponding Git release tag.

## Getting started

To develop SiriusUI itself, use the supported Node version from package.json and Yarn Classic 1.x.

```sh
yarn install --frozen-lockfile
npm run dev
npm run dev:dashboard
npm run dev:auth
npm run dev:website
npm run dev:hospitality
npm run dev:ecommerce
```

The primitive playground normally runs at http://127.0.0.1:5173, the Acme dashboard at http://127.0.0.1:5180, the auth preview at http://127.0.0.1:5190, the website preview at http://127.0.0.1:5200, and the hospitality preview at http://127.0.0.1:5300. Acme Studio includes Home, About, Projects, Project detail, Contact, Services, Service detail, Pricing, FAQ, Blog, and Article.

The ecommerce preview runs at http://127.0.0.1:5400. Acme Shop is a fictional storefront. Its Templates page demonstrates [Product Overview](packages/ecommerce/readme.md#sproductoverview), [Product Lists](packages/ecommerce/readme.md#sproductlist), [Category Preview](packages/ecommerce/readme.md#scategorypreview), [Shopping Cart](packages/ecommerce/readme.md#sshoppingcart), [Category Filters](packages/ecommerce/readme.md#scategoryfilters), [Product Quickview](packages/ecommerce/readme.md#sproductquickview), and [Product Features](packages/ecommerce/readme.md#sproductfeatures).

```sh
npm run check
npm run check:packages
```

The first command checks library builds, consumer types, all demo apps, and component tests. The second installs actual package archives in a temporary consumer and checks types, production bundling, server rendering, and documentation links.

See [contributing](CONTRIBUTING.md), [implementation rules](AGENTS.md), and [release preparation](docs/releasing.md).

## License

[MIT](LICENSE).
