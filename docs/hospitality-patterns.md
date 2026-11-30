# SiriusUI hospitality patterns

Use the [agent guide](agent-guide.md), [website patterns](website-patterns.md), and [hospitality contracts](../packages/hospitality/readme.md). Hospitality joins the npm alpha channel at `0.1.0-alpha.5`. It supplies presentation components, not a property-management or booking engine.

## Package composition

| Surface | Shell | Shared hospitality pieces | Application/backend owns |
| --- | --- | --- | --- |
| Property homepage | SWebsiteLayout/Header/Footer | SStaySearch, SRoomCard, SAmenityList | Identity, room data, media, destination routes, conversion mode |
| Room results | Website shell | SStaySearch + SGrid/SRoomCard | Submitted query, loading/errors, capacity and live inventory results, pagination if needed |
| Room detail | Website shell | SAmenityList, SReservationSummary | Gallery, room facts, policies, quote data, actual availability |
| Enquiry/booking step | Website shell or an app-defined guest flow | SReservationSummary + core forms | Guest draft, validation, delivery/booking requests, status and confirmation semantics |
| Gallery | Website shell | Core SImageGallery | Photo records, rights, categories and filter state |
| Location | Website shell | SPropertyLocation | Verified address, maps, travel/arrival/access information |
| Future property admin | Existing SDashboardLayout/Nav | Relevant search/summary/amenity presentation + core table/forms/overlays | Roles, reservations, enquiries, inventory, rates, content, and persistence |

Do not nest a complete dashboard inside SWebsiteLayout or create a duplicate admin design system. Use separate route shells with one main landmark/h1 per route. The hospitality package depends on core/theme/Vue, not website or dashboard, so both surfaces can consume it without importing the other shell.

## Choose the guest journey explicitly

- **Enquiry-led B&B:** guests select dates and party, inspect rooms, and send a request. Acknowledgement means an enquiry was received only when a backend accepted it. The host confirms availability/rate separately. Do not label that acknowledgement Reservation confirmed.
- **Instant booking:** only offer confirmation after the real booking backend checks inventory, quotes the stay, validates rules, and records the booking. Payment states and booking states need explicit application contracts. Displaying a price or choosing a room is not confirmation.
- A property may use either journey, or an external booking service. Use the project’s real requirement rather than forcing every property through checkout. This phase implements only a local enquiry preview.

## Individual rooms versus room types

An individual room is a physical unit; a room type can represent several interchangeable units. Keep these identifiers and inventory quantities in the app/backend. SRoomCard can present either using app-supplied title, capacity/rate/status labels, and destinations. It does not allocate units or compute available stock.

For a small B&B, three room cards may each describe one physical room. For a hotel, cards may describe room types while the backend selects/reserves inventory. Multiple-room bookings, infant/child age policies, extra beds, date blocks, minimum stays, time-zone cutoffs, and seasonal rates belong to the domain model. Do not derive availability from a room’s guest capacity.

## Search and quote flow

1. Own a stayDraft model in the app and bind SStaySearch. Supply the property-local earliest date and appropriate guest limits.
2. On submit, validate business constraints and copy the query into issued/search state. Keep later form edits separate from the results/quote until submitted again.
3. Request availability/quotes through the app API layer. Cancel or ignore superseded results, expose processing/errors, and preserve input after failures. Native date validation is not server validation.
4. Render room records with explicit availability status. Use the server’s inventory decision; a capacity-only demo must say so.
5. Pass already formatted line items and totals to SReservationSummary. Show what is included, what remains unconfirmed, and any relevant final-price context supplied by the backend.
6. Bind guest forms to app-owned drafts and handle the required request. Focus meaningful errors and announce the actual outcome. Do not clear a draft or show success after a failed request.
7. Treat a local preview as a preview. It must not simulate a successful reservation/payment or send to an invented endpoint.

The [Acme controller](../apps/hospitality/src/App.vue), [example rules/estimates](../apps/hospitality/src/stay.ts), and [enquiry page](../apps/hospitality/src/pages/HouseEnquiry.vue) illustrate these boundaries without contacting a booking service.

## Public preview routes

| Route | Purpose |
| --- | --- |
| `#home` | Property introduction, stay search, amenities, room previews, and surrounding-area content |
| `#home/house` / `#home/location` | Focusable homepage destinations |
| `#rooms` | Room list and capacity-only example search |
| `#room/<id>` | Room detail, gallery, facilities, rules, and stay estimate |
| `#gallery` | Filterable room, house and outdoor photographs using core SImageGallery |
| `#location` | Address/map presentation, travel notes, arrival and accessibility information |
| `#location/arrival` / `#location/access` | Focusable Location page destinations |
| `#enquire/<id>` | Guest draft and explicitly local-only enquiry feedback |

Unknown room IDs resolve safely to the room list. The app owns these hashes, page titles, focus/scroll behavior, selected stay, and draft lifetime. They are examples rather than a library router API.

## Future dashboard-based admin

Plan admin pages around tasks rather than reusing a marketing homepage:

| Task | Reuse | Domain work required |
| --- | --- | --- |
| Reservations and enquiries | STable, server-driven SPagination, SDrawer/SDialog, status badges | Backend records, separate enquiry/reservation states, permitted transitions, search and filtering |
| Create/edit a stay | Core forms, stay inputs, reservation summary | Real date/occupancy/rate validation, inventory conflicts, mutations, audit/response behavior |
| Availability by room | Dashboard shell and core controls; an app-owned inventory board | Physical units/room types, blocked dates, overlapping stays, server availability checks |
| Rooms and content | Core forms, media controls, amenity presentation | Room metadata, images, publishing, permissions |
| Rates and stay rules | Core tables/forms | Seasons, rate plans, minimum stays, fees, and effective dates |

These admin views are a planned next phase, not exports delivered by this package. The existing dashboard calendar demo is not a booking engine or a public hospitality inventory calendar. Do not claim channel-manager, tax reporting, payment, or full PMS functionality unless actually implemented by the consuming application.

## Accessibility and responsive behavior

Use one page heading and appropriate section/card levels. Keep date and guest controls labelled, associate validation messages, and name image-gallery actions. Use core dialogs rather than rebuilding focus traps. Keep large media alternatives meaningful and decorative amenity icons hidden. Test narrow/wide containers and both appearances, native date entry, keyboard navigation, invalid ranges, no matching rooms, failed requests, and enquiry-versus-confirmation copy.


## Gallery and location composition

Use core SImageGallery on both a room detail and a full Gallery page. The app can filter a single set of media records by category; use pressed filter buttons and an announced result count. Keep per-room galleries restricted to relevant images. The viewer snapshots its records while open and does not own category state. Supply meaningful alternatives and real project media rather than presenting concept imagery as a verified property photograph.

Compose SPropertyLocation with app-owned travel notes and a map slot. Map provider URLs, keys, consent, verified addresses, transport details, parking and access claims belong to the app. Give maps accessible names and provide text alternatives. The Acme preview deliberately uses a labelled schematic without a real address or navigation link. Arrival/access anchors are page navigation, not booking or availability actions.
