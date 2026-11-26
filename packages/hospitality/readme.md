# @macmotp/sirius-ui-hospitality

Private source-workspace preview. Reusable presentation for individual-room B&Bs and room-type hotel inventories. Depends on Vue, core Sirius components, and the theme; it does not depend on the website or dashboard package. Consuming apps combine these components with either shell.

The application/backend owns availability, room inventory, rate rules, minimum stays, payments, booking/enquiry status, permissions, and persistence. This package does not make reservations or imply that a displayed room is available.

## Setup and boundaries

Import named exports from `@macmotp/sirius-ui-hospitality`. Import `@macmotp/sirius-ui-vue/style.css` and `@macmotp/sirius-ui-hospitality/style.css` once in the app entry. Add website/dashboard styles only when the app uses those collections. Compiled styles include theme tokens and component utilities without Preflight. The app owns resets, font loading, appearance, and its icon mapping.

This package is private at 0.0.0. Use a source-workspace integration until it is released; do not assume registry availability. The public preview runs with `npm run dev:hospitality` at http://127.0.0.1:5300. See [hospitality patterns](../../docs/hospitality-patterns.md) and the [agent guide](../../docs/agent-guide.md) before composing an app.

## SRoomCard

| API | Contract |
| --- | --- |
| `title` / `href` | Required room/room-type name and destination |
| `description` | Optional supporting text |
| `imageSrc` / `imageAlt` | Optional lazy-loaded cover image; alt defaults to decorative empty text |
| `capacityLabel` / `rateLabel` / `statusLabel` | Optional app-formatted display strings. No capacity, price, or availability is inferred |
| `headingLevel` | 3 by default, accepting 2–6 |
| `linkAs` | Native a by default, or the app’s href-compatible adapter |
| `#media` | Optional noninteractive visual replacing the default image |
| `#amenities` | Optional noninteractive amenity list/content |
| `#actions` | App-owned links/buttons in a separate interactive layer |

The title link covers the card through a positioned pseudo-element; keep media and amenities noninteractive. Action-slot controls stay independently focusable above that hit area. The component has no model, events, record ID, booking status, or inventory logic. Supply actual hrefs and explicit status/rate context. “From” rates and room capacity are display copy, not a confirmed quote or stock promise.

## SAmenityList

- `items` is a required readonly array of `{ id, label, description? }`. IDs are unique within the list.
- `columns` is 1 by default or 2, with two columns from 40rem. `label` optionally names the list for assistive technology.
- `#icon="{ amenity }"` supplies a decorative icon. Without it the list uses the core check glyph, inheriting the app’s icon configuration.
- The native list owns no selection, model, events, or entitlement rules. The app must supply the facilities actually offered by the property/room.

## SStaySearch

| API | Contract |
| --- | --- |
| `v-model` | Required SStaySearchValue: `{ checkIn: string, checkOut: string, adults: number, children: number }` |
| Date values | YYYY-MM-DD strings with an inclusive arrival and exclusive departure |
| `minDate` | Optional earliest check-in, supplied by the app in the property’s calendar/time zone. No implicit browser today value |
| `maxAdults` / `maxChildren` | Defaults to 6 / 4. Supply a finite positive integer for adults and finite nonnegative integer for children; these set the selector ranges |
| `processing` / `disabled` | Defaults false. Disable controls and guard submit emissions. Processing also marks the form busy and shows a loading button |
| `error` | Optional app-owned request/business-rule error, announced as an alert |
| `formLabel` | Accessible form name; defaults to Find your stay |
| `labels` | Partial SStaySearchLabels overrides, merged with the English defaults below |
| `submit(value)` | Emits a shallow snapshot of a valid value, without mutating the caller’s object |

SStaySearchLabels fields/defaults: checkIn = Check-in; checkOut = Check-out; adults = Adults; children = Children; submit = Explore rooms; dateRequired = Choose a valid date.; dateOrder = Check-out must be after check-in.; guestsInvalid = Choose a valid number of guests.; errorSummary = Check the highlighted stay details.

The native date/select controls are labelled through SField. Fields stack on mobile, use two columns from 40rem, and one search row from 80rem. Each model update emits a replacement object and clears that field’s local error. Submission checks valid dates, check-in against minDate, a later check-out, and whole guest counts within the configured limits. Local errors are associated with controls, announced through a summary, and focus the first invalid control. Ordinary native constraint validation remains in place. The app owns request errors and clears them when appropriate.

It does not search inventory, select room units, enforce minimum-night/rate rules, collect ages, infer child/infant policies, or change routes. The consuming app must validate business rules and availability on the server. Keep the submitted query separate from an editable search draft when showing results. A party that matches capacity is not evidence of an available room.

```vue
<SStaySearch v-model="stayDraft" :min-date="propertyToday" :processing="processing" :error="searchError" @submit="searchAvailability" />
```

The app supplies the model, property-local date, request state, and handler. See [HouseHome](../../apps/hospitality/src/pages/HouseHome.vue), [HouseRooms](../../apps/hospitality/src/pages/HouseRooms.vue), and the [app controller](../../apps/hospitality/src/App.vue).

## Date-only utilities

- `stayDateValue(value)` accepts a valid four-digit-year YYYY-MM-DD date (year >= 1), returning the UTC-midnight timestamp or undefined. Invalid/malformed dates do not normalize silently.
- `stayNights(checkIn, checkOut)` returns the positive calendar-night difference or undefined. UTC date-only arithmetic avoids local daylight-saving shifts. This does not validate a property’s check-in rules, timezone cutoffs, minimum stays, availability, or pricing.
- Keep dates as date-only strings through the search model. The backend/property context determines what today means; arrival/departure hours are separate information.

## SReservationSummary

| API | Contract |
| --- | --- |
| `roomName` / `total` | Required app-formatted strings |
| `title` | Defaults to Your stay |
| `datesLabel` / `guestsLabel` | Optional app-formatted context |
| `lines` | Optional readonly `{ id, label, value }` rows with unique IDs |
| `totalLabel` | Defaults to Total |
| `notice` | Optional explanation of estimate, confirmation state, taxes/fees, or other app-supplied context |
| `headingLevel` | 2 by default, accepting 2–6 |
| `#actions` / `#footer` | App-owned controls and supporting content |

The summary names its section with a unique heading. Rows and totals wrap in narrow containers. It performs no arithmetic, adds no fees, changes no booking state, and owns no model/events. The title, notice, labels, and actions must distinguish an estimate, enquiry, pending booking, and confirmed reservation according to the backend’s actual state. Payment/confirmation buttons are not built in. Never treat rendering a total as permission to confirm a booking.

## Example application

Acme House is a fictional three-room, enquiry-led property. Its homepage, rooms list, room detail, Gallery, Location, and enquiry pages compose the hospitality pieces with the existing website and core collections. No B&B Hibiscus branding or property photographs are used.

The app owns example capacity filtering, rates, party/stay limits, labels, totals, routes, appearance, and guest drafts. A submitted stay is separate from edits in the search form. Capacity filtering is labelled explicitly; live availability is not implemented. Example stays are 2–30 nights with a property-calendar earliest date using Europe/Rome, and the initial stay is seeded in the future. The core search has no minimum-night rule baked in.

The gallery and room detail reuse core SImageGallery with named photo buttons, explicit navigation, and inherited modal focus behavior. Gallery category filters belong to the app. Location composes SPropertyLocation with an app-owned illustrative map; no real coordinates or navigation destination are supplied. Enquiry validation focuses field errors. A successful preview explicitly states that nothing was sent, paid, or reserved. Guest drafts remain in app memory during route changes and are not persisted, logged, or sent. There is no checkout, payment integration, inventory locking, backend account, or admin application in this phase.

Photographs are stored locally with [source credits](../../apps/hospitality/photo-credits.md). They illustrate a fictional concept rather than an actual property. Agents should replace the content, rates, imagery, and endpoints with project-specific data instead of presenting demo claims as facts.


## SPropertyLocation

A property location section that can accept a map without choosing a provider.

| API | Contract |
| --- | --- |
| `title` / `description` | Required heading and optional supporting text |
| `address` | Optional readonly string array, rendered as address lines |
| `details` | Optional readonly `{ id, label, value }` description-list rows with unique IDs |
| `headingLevel` | 2 by default; accepts 2, 3, 4 |
| `#map` | Optional app-owned map, iframe, static image, or placeholder; without it the section uses a single column |
| `#default` / `#actions` | Supporting content and app-owned links/buttons |

The section has a unique heading association and stacks on narrow screens, placing map and details side by side from 64rem. It owns no model, events, location lookup, coordinates, directions, or external requests. Give embedded maps a meaningful iframe title and an accessible alternative address/directions link. The app chooses its provider, consent/loading behavior and verified property details. Never create a real-looking address or directions URL for a fictional property. See [HouseLocation](../../apps/hospitality/src/pages/HouseLocation.vue).
