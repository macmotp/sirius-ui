# SiriusUI Ecommerce

Ecommerce joins the npm alpha channel with `0.1.0-alpha.6`. Install with `yarn add @macmotp/sirius-ui-ecommerce@alpha`. Run `npm run dev:ecommerce` and open [Acme Shop Templates](http://127.0.0.1:5400/#templates) to try the catalog, cart, checkout, and order templates. The examples use fictional Acme Shop content and original generated demo photography.

The [storefront](../../apps/ecommerce/src/pages/DemoStorefront.vue) composes promotions, collection previews, products, and incentives. The [category page](../../apps/ecommerce/src/pages/DemoCategories.vue) scopes the catalog to the selected collection and lets shoppers filter and sort it. The [product page](../../apps/ecommerce/src/pages/DemoProduct.vue) presents the selected item and adds it to the shared demo cart. The Trailhead Daypack also shows the gallery, variant options, specifications, and sample reviews.

## SProductOverview

Put this component in a product page inside the application's existing storefront shell. Import it by name from `@macmotp/sirius-ui-ecommerce`. When using the compiled package, import `@macmotp/sirius-ui-vue/style.css` and `@macmotp/sirius-ui-ecommerce/style.css` once in the app entry.

```vue
<SProductOverview
  v-model:color="selectedColor"
  v-model:size="selectedSize"
  :title="product.name"
  :price="formattedPrice"
  :images="images"
  :colors="colors"
  :sizes="sizes"
  :rating="rating"
  :details="details"
  :add-disabled="!variantAvailable"
  :adding="adding"
  @add="addToCart"
/>
```

| API | Contract |
| --- | --- |
| `title`, `price`, `description` | Title and app-formatted price are required. Optional description is plain text |
| `originalPrice`, `promotion` | Optional formatted comparison price and badge text such as “20% off” or “Featured” |
| `images` | Required array of `{ id, src, alt, label, caption?, width?, height?, zoomSrc? }`. Supply unique IDs and descriptive alternative text. The first image is the initial view. Use `zoomSrc` for a high-resolution file if available |
| `colors`, `sizes` | Optional arrays of `{ id, label, disabled? }`; colors also require a CSS `swatch` color. Bind option IDs with `v-model:color` and `v-model:size`. Initialize both values in the app when a default is wanted |
| `rating` | Optional `{ average, count, href? }`. Provide the app’s review total, average out of five, and an optional native link to the review list |
| `details` | Optional full-width accordion below the gallery and purchase controls. Each panel has a unique `value`, a `label`, and optional plain-text `content`, bullet `items`, and `disabled` state |
| `defaultOpenDetails` | Panel values expanded on mount. Defaults to `['features']`. Pass `[]` to start collapsed. Panels can be opened or closed independently |
| `#detail="{ item, index }"` | Override the panel body with paragraphs, images, specifications, or other Vue content. Provide alt text for informative images |
| `headingLevel` | Product heading level from 1 to 5. Defaults to 1. Accordion headings use the next level |
| `addLabel`, `addDisabled`, `adding` | Submit label defaults to “Add to cart”. Availability and pending state are app-owned |
| `@add` | Emits `{ color, size }` IDs only when each supplied option group has an enabled selection and add is enabled. A group without options emits an empty string. The app owns validation across option combinations, variant IDs, purchase requests, and feedback |
| `#actions` | Optional secondary controls beside the submit button. Give each control an accessible name and use a non-submit button for toggles |
| `v-model:favorite` | Bind a boolean to display the heart toggle. The app owns persistence |
| `sizeGuideHref`, `#size-guide` | With size options present, pass a destination to show the size guide link, or supply the slot to show help in a popover |
| `shareLinks`, `@share` | Each supplied `facebook` or `instagram` key displays an SVG control. A URL renders a native link. A `null` value renders a button that emits the channel ID so the app can handle sharing |

Keep pricing, tax, inventory, reviews, image/color mapping, cart, and favorites in the consuming app. Replace the `images` prop when a variant has its own photography. The gallery handles thumbnail selection and focus in the enlarged viewer. The app supplies review destinations and cart feedback. See the [working example](../../apps/ecommerce/src/examples/DemoProductOverview.vue) and [public types](src/productOverview.types.ts).

## SProductReviews

Pass a `reviews` array with unique `id`, `author`, formatted `date`, ISO `datetime`, `rating` out of five, and plain-text `content`. Supply `avatarSrc` for a reviewer photo or let `SAvatar` show initials. The optional `title` defaults to “Customer reviews”, and `headingLevel` defaults to 2. Each reviewer heading uses the next level. Use the review section's ID as the destination of the overview's review link.

## SProductList

```vue
<SProductList
  title="Gear for an overnight trip"
  variant="detailed"
  :products="products"
  :collection="{ label: 'Explore camping gear', href: '/collections/camping' }"
/>
```

| Variant | Layout |
| --- | --- |
| `inline` (default) | Square images above a product name, price, and optional subtitle |
| `tall` | Portrait images in a 2:3 aspect ratio, with room for an apparel or lifestyle shot |
| `compact` | Horizontal tiles with thumbnails, suited to accessories and related products |
| `detailed` | Sirius cards with space for a description and an options badge |

Each product requires a unique `id`, `name`, formatted `price`, `imageSrc`, and `imageAlt`. Supply `href` to link a product card to its detail page. All layouts support a `subtitle`. The detailed layout also displays optional `description` and `options` text.

Use `#actions="{ product }"` for independent controls such as a Quick view button. The action sits above the card’s stretched title link, so both are reachable by mouse and keyboard.

The optional `collection` object adds a link beside the section heading. Set `headingLevel` from 1 to 5 (default 2) to fit the surrounding page. Set `emptyLabel` to customize the message shown for an empty product array. The app supplies product data, URLs, and price formatting. See the [working example](../../apps/ecommerce/src/examples/DemoProductLists.vue) and [public types](src/productList.types.ts).

## SCategoryPreview

```vue
<SCategoryPreview
  title="Explore the collections"
  variant="inline"
  :categories="categories"
  :browse="{ label: 'Browse all categories', href: '/collections' }"
/>
```

| Variant | Layout |
| --- | --- |
| `image-background` (default) | A wide lead image above smaller tiles, with category names on solid labels over the photos |
| `overlay` | Featured photography with an opaque inset Sirius card for the category name, description, and link |
| `inline` | A horizontally scrollable row with the category names below their photos |
| `split` | Large paired photos above category details and actions, stacked on small screens |

Each category requires a unique `id`, `name`, `href`, `imageSrc`, and `imageAlt`. Use `imageAlt: ''` when the image is decorative. `overlay` and `split` display the optional plain-text `description`. Use one category to feature a single collection with `overlay`, or two to fill a row with `split`.

Use `headingLevel` from 1 to 5 (default 2) to fit the surrounding page. The optional `browse` link stays available at every viewport width. An empty category array hides the section. The app supplies the category data, imagery, and link destinations. See the [working example](../../apps/ecommerce/src/examples/DemoCategoryPreview.vue) and [public types](src/categoryPreview.types.ts).

## SShoppingCart

Place `SShoppingCart` below the page heading. Items and the order summary stack on narrow screens and sit side by side on wide screens. `headingLevel` sets the items and summary headings from 2 to 5 and defaults to 2. Pass `continueHref` to render a Continue shopping link.

```vue
<SShoppingCart
  :items="items"
  :summary="orderSummary"
  continue-href="/collections"
  @quantity-change="changeQuantity"
  @remove="remove"
  @checkout="startCheckout"
/>
```

| API | Contract |
| --- | --- |
| `items` | Each line has a unique `id`, `name`, `imageSrc`, `imageAlt`, positive integer `quantity`, and formatted `unitPrice` and `lineTotal`. Set `href` for a product link, `details` for variant text, or `availability` to `{ label, color }` with `success`, `warning`, or `danger` |
| `quantityOptions` | Supply unique positive integers on a line to render a quantity selector. Otherwise the quantity is displayed as text |
| `summary` | Pass a formatted `subtotal`, optional `adjustments` as `{ id, label, amount }` records, optional formatted `total`, and an optional `note` |
| `checkoutLabel`, `checkoutDisabled`, `checkoutLoading` | Customize the action label or bind checkout state. An empty cart disables checkout |
| `@quantity-change`, `@remove`, `@checkout` | Emit `(id, quantity)`, `(id)`, and no payload, respectively. Update the controlled items and summary in the app |

## SShoppingCartDrawer

Use the same item and summary contracts in a right-side `SDrawer`. Bind `v-model:open`, optionally set `title`, and provide the trigger in the app. The drawer handles Escape, backdrop dismissal, and focus restoration. `@close` fires after the dialog closes. Continue shopping closes the drawer. Use the `actions` slot for any additional controls, such as a link to the full cart.

```vue
<SButton aria-haspopup="dialog" @click="cartOpen = true">Open cart</SButton>
<SShoppingCartDrawer
  v-model:open="cartOpen"
  :items="items"
  :summary="{ subtotal, note: 'Shipping and tax are estimated at checkout.' }"
  @quantity-change="changeQuantity"
  @remove="remove"
  @checkout="startCheckout"
/>
```

The consuming app owns cart state, quantity rules, currency, shipping and tax calculations, and checkout. Pass both views the same items to keep them in sync. See the [Acme Shop wiring](../../apps/ecommerce/src/App.vue) and [public types](src/shoppingCart.types.ts).

## SCheckoutSummary

Place the checkout summary alongside the checkout fields within the same form. It shares the cart's item and total types, plus the `quantity-change` and `remove` events. Use the `actions` slot for the form's submit button.

```vue
<SCheckoutSummary :items="items" :summary="summary" @quantity-change="changeQuantity" @remove="remove">
  <template #actions>
    <SButton type="submit" full-width>Confirm order</SButton>
  </template>
</SCheckoutSummary>
```

The consuming page owns the responsive placement, delivery rates, form validation, and order submission. The Acme Shop example keeps the summary sticky on desktop and puts it below the form fields on mobile. [Acme Shop checkout](../../apps/ecommerce/src/pages/DemoCheckout.vue)

## SOrderDetails

Place this component below the app's Order Details heading. Pass an `orderNumber`, `placedAt` with a formatted `label` and ISO `datetime`, the purchased `items`, and a formatted `summary` with a required total. Items share the shopping cart's display fields and render as one read-only list.

Pass one `delivery` object for the order. Its `status` is `placed`, `processing`, `shipped`, or `delivered`. The component renders a single accessible progress bar based on that status. Optional delivery fields include `method`, `estimate`, `address` as display lines, `email`, and `tracking` with a `number` and optional `href`.

Supply `billingAddress` as display lines and `paymentMethod` as a display label when available. The optional `actions` slot supports app-owned receipt or invoice controls.

```vue
<SOrderDetails v-bind="order">
  <template #actions>
    <SButton :href="invoiceHref" variant="outline">View invoice</SButton>
  </template>
</SOrderDetails>
```

Acme Shop uses a single Order Details page. After successful checkout, the app shows a success `SAlert` above `SOrderDetails` for that visit. Checkout, order storage, status updates, tracking destinations, and invoice generation belong to the app. See the [Acme Shop checkout and order views](../../apps/ecommerce/src/App.vue) and [public types](src/order.types.ts).

## SOrderHistory

Place this component below the customer’s Order History heading. Pass orders in display order. Each order supplies a unique `orderNumber`, a formatted `placedAt` date with an ISO `datetime`, a `status` with a label and optional badge color and date, a formatted `total`, and a `detailsHref`.

Pass each order’s purchased lines in `items`. They use the order details item contract and accept an optional `similarHref` link. Set `buyAgain` on eligible items to display the button. The `buy-again` event supplies `(orderNumber, itemId)`. Pass an optional `invoice` with an `href` and a custom `label` or `download` filename for invoice and receipt actions. Customize the empty state with `emptyLabel`. Order headings use level 2 by default and can be set through `headingLevel`.

```vue
<SOrderHistory :orders="customerOrders" @buy-again="addPurchasedItemToCart" />
```

The app supplies the customer’s order data, product availability, destinations, receipts, and reorder behavior. [Acme Shop](../../apps/ecommerce/src/App.vue) adds one unit to the demo cart when the customer chooses Buy again.

## SCategoryFilters

Compose filter controls around the app’s results. The controls sit beside the results on desktop and open a right-side drawer on smaller screens.

```vue
<SCategoryFilters v-model="selectedValues" :groups="filterGroups">
  <template #toolbar>
    <p role="status">{{ results.length }} products</p>
  </template>
  <SProductList title="Trail gear" :products="results" />
</SCategoryFilters>
```

Pass groups with unique `id` values and options with `label`, globally unique `value`, and optional `disabled`. Bind `v-model` to applied option values. The controls stage changes until Apply filters. Reset selections clears the draft, closing the drawer discards its draft, and removing a chip or selecting Clear all updates the model immediately. An incoming model update replaces the draft. `title` defaults to “Filters”. `headingLevel` sets the desktop filter heading from 2 to 6 and defaults to 2.

The default slot holds the results and the optional `toolbar` slot holds controls such as sorting and result counts. The app owns matching, sorting, URLs, and requests. Acme Shop matches any selected option within a group and requires a match across all selected groups. See the [working example](../../apps/ecommerce/src/examples/DemoCategoryFilters.vue) and [public types](src/categoryFilters.types.ts).

## SProductQuickview

Use this compact product dialog from a list card or another app-owned trigger with `aria-haspopup="dialog"`. It uses the core `SDialog` for dismissal, focus containment, and focus restoration.

```vue
<SProductQuickview
  v-model:open="quickviewOpen"
  v-model:color="selectedColor"
  v-model:size="selectedSize"
  :title="product.name"
  :price="formattedPrice"
  :image="image"
  :colors="colors"
  :sizes="sizes"
  :details-href="product.href"
  :add-disabled="!variantAvailable"
  :adding="adding"
  @add="addToCart"
/>
```

Pass a `title`, formatted `price`, and `image` with `src`, `alt`, and optional `width` and `height`. The optional `description`, `originalPrice`, `promotion`, `colors`, `sizes`, and `rating` use the Product Overview record formats. Quickview displays the rating and review count as text. Set `availability` to `{ label, color }` with `success`, `warning`, or `danger` for a status badge.

Initialize `v-model:color` and `v-model:size` in the app to preselect options. Add to cart requires an enabled selection for each supplied option group, and `@add` emits `{ color, size }` IDs. Each omitted group emits an empty string. Use `addLabel`, `addDisabled`, and `adding` to customize the action or bind the request state. Use `#status` for app-owned feedback, such as a live announcement after adding to cart.

`detailsHref` adds a native View full details link. An unmodified click closes the dialog unless `@details` prevents the default action. Use `@close` to wait for the dialog to finish closing before moving focus after app-managed navigation. The consuming app owns variants, cart requests, and routing. See the [working example](../../apps/ecommerce/src/examples/DemoProductQuickview.vue) and [public types](src/productQuickview.types.ts).

## SProductFeatures

```vue
<SProductFeatures
  variant="wide"
  title="Built for the way you carry"
  description="See how the Trailhead Daypack is organized."
  :features="features"
/>
```

| Variant | Data and layout |
| --- | --- |
| `intro` | `features` in illustrated cards below the title and introduction |
| `specs` | `specs` as `{ id, label, value }` records in a description list, with an optional panoramic `image` |
| `wide` | `features` in wide illustrated rows with alternating image placement on large screens |
| `tabs` | `tabs` as `{ value, label, features }` records. `STabs` displays the first panel by default and handles keyboard navigation |

Supply a `title` and optionally a `description`. `headingLevel` defaults to 2 and accepts values through 5. Each feature has an `id`, `title`, `description`, and `image` with `src`, `alt`, and optional `width` and `height`. Use `alt: ''` for decorative images. Feature and specification IDs must be unique within their lists, and tab values must be unique within the section. The app owns product copy, media, and specification values. See the [working examples](../../apps/ecommerce/src/examples/DemoProductFeatures.vue) and [public types](src/productFeatures.types.ts).

## SStoreNavigation

Use the navigation header with an app-owned brand link, collection groups, and direct links. At desktop widths, each group opens a full-width panel below the header with two category columns on the left and featured collections on the right. At narrower widths, the menu opens a left drawer with tabs for the same groups. The `announcement`, `logo`, and `actions` slots are available on both layouts.

```vue
<SStoreNavigation :brand="brand" :groups="groups" :links="links" :current-href="currentHref">
  <template #logo><ShopLogo /></template>
  <template #actions>
    <LanguagePicker />
    <AccountButton />
    <CartButton :count="count" @click="openCart" />
  </template>
</SStoreNavigation>
```

A link uses `{ label, href }`. Each group has a unique `id`, a `label`, and sections with unique `id` values, labels, and links. Provide two sections to fill both desktop category columns. The optional `featured` field accepts a link or an array of links, each with an image containing `src`, `alt`, and optional `width` and `height`. Supply `currentHref` to mark the matching link. The brand label supplies the accessible name for the logo link.

`@select` emits `(link, event, source)` for a normal link click, with `source` set to `desktop` or `drawer`. Links use normal browser navigation. Apps can intercept the original click for their router and use `@drawer-close` to defer navigation until the drawer closes. The app supplies destinations, announcements, language and account handling, and the cart drawer. See the [Acme Shop example](../../apps/ecommerce/src/examples/DemoStoreNavigation.vue).

## SPromoSection

Use `SPromoSection` for a storefront promotion with an image and a primary link. Supply a `title`, an `image` with `src` and `alt`, and an `action` with `label` and `href`. The optional `description` appears below the title. Set `headingLevel` to fit the page hierarchy. It defaults to 2.

| Variant | Content |
| --- | --- |
| `fade` (default) | Image fades into the section background. Optional `testimonials` use `id`, `quote`, and `attribution`. |
| `banner` | A full-width image with a scrim behind the callout. |
| `overlap` | Linked collection cards overlap the bottom of the hero. `collections` use `id`, `label`, `href`, `image`, and optional `description`. |
| `split` | Image and callout sit side by side at large widths. Optional `offers` above the callout use `id`, `label`, `href`, and optional `description`. |

```vue
<SPromoSection
  variant="banner"
  title="Stay out after sunset"
  :image="{ src: '/images/camp.webp', alt: '' }"
  :action="{ label: 'Shop camp gear', href: '/collections/camp' }"
/>
```

Use unique IDs within each list and set `alt: ''` for decorative images. The storefront owns campaign copy, prices, testimonials, images, and destinations. See the [four Acme Shop examples](../../apps/ecommerce/src/examples/DemoPromoSections.vue) and the [public types](src/promoSection.types.ts).

## SIncentives

Use `SIncentives` for a list of store benefits. Each item has a unique `id`, a `title`, an `icon` name, and an optional `description`. The icons are decorative. Sirius includes `truck`, `shieldCheck`, and `refreshCw` and accepts other configured [Sirius icon names](../../docs/icons.md).

| Variant | Layout |
| --- | --- |
| `with-image` | Heading and description beside a photograph, with icon tiles beneath |
| `with-header` | Heading and description above a grid of benefit cards |
| `simple` (default) | Compact icon strip with a visually hidden section heading |

Supply `image` as `{ src, alt, width?, height? }` for `with-image`. Use an empty alt for decorative photography. The optional section `title` defaults to “Shopping benefits”. The optional section `description` is displayed by the two variants with a visible heading. Set `headingLevel` from 2 to 5 to fit the page outline. An empty list hides the section.

```vue
<SIncentives
  variant="with-header"
  title="What comes with your order"
  :items="benefits"
/>
```

The storefront supplies the benefit copy and photography. See the [three Acme Shop examples](../../apps/ecommerce/src/examples/DemoIncentives.vue).
