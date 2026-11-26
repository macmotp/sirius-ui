import assert from 'node:assert/strict'
import test from 'node:test'
import { h, nextTick } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { SAmenityList, SRoomCard, SStaySearch, SReservationSummary, SPropertyLocation, stayDateValue, stayNights } from '../dist/index.js'
import { mountComponent } from '../../vue/tests/renderer.mjs'
import { loadDemo } from '../../dashboard/tests/demo-loader.mjs'

function nodes(node, match) { return [...(match(node) ? [node] : []), ...node.children.flatMap(child => nodes(child, match))] }
const find = (view, match) => nodes(view.element.parent ?? view.element, match)[0]
const text = node => (node.type === '#comment' ? '' : node.text) + node.children.map(text).join('')
const stay = { checkIn: '2099-06-12', checkOut: '2099-06-15', adults: 2, children: 0 }

test('date-only stay arithmetic rejects invalid dates and is independent of DST boundaries', () => {
  assert.equal(stayNights('2027-03-27', '2027-03-29'), 2)
  assert.equal(stayNights('2027-10-30', '2027-11-01'), 2)
  assert.equal(stayNights('2028-02-28', '2028-03-01'), 2)
  for (const date of ['2027-02-29', '2027-13-01', '0000-01-01', '2027-06-31', '2027-1-2', '']) assert.equal(stayDateValue(date), undefined, date)
  assert.equal(stayNights('2027-06-12', '2027-06-12'), undefined)
  assert.equal(stayNights('2027-06-12', '2027-06-11'), undefined)
})

test('stay search labels unique native controls and emits immutable model and submit values', async () => {
  const original = Object.freeze({ ...stay })
  const updates = [], submissions = []
  const view = mountComponent(SStaySearch, { modelValue: original, 'onUpdate:modelValue': next => updates.push(next), onSubmit: next => submissions.push(next) })
  try {
    const input = find(view, node => node.type === 'input' && node.props.name === 'check-in')
    input.props.onInput({ target: { value: '2099-07-12' } })
    assert.equal(updates[0].checkIn, '2099-07-12')
    assert.notEqual(updates[0], original)
    assert.equal(original.checkIn, stay.checkIn)
    find(view, node => node.type === 'form').props.onSubmit({ preventDefault() {} })
    assert.deepEqual(submissions, [stay])
    assert.notEqual(submissions[0], original)
  } finally { view.unmount() }
  const html = await renderToString(h('div', [h(SStaySearch, { modelValue: stay }), h(SStaySearch, { modelValue: stay })]))
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
  assert.equal(ids.length, new Set(ids).size)
  for (const [, label] of html.matchAll(/<label for="([^"]+)"/g)) assert.ok(ids.includes(label))
  assert.equal((html.match(/type="date"/g) ?? []).length, 4)
})

test('stay search focuses validation errors and blocks invalid or processing submissions', async () => {
  const submissions = [], focused = []
  const view = mountComponent(SStaySearch, { modelValue: { ...stay, checkOut: stay.checkIn }, onSubmit: value => submissions.push(value) })
  view.element.querySelector = () => ({ focus: () => focused.push(true) })
  const submit = () => find(view, node => node.type === 'form').props.onSubmit({ preventDefault() {} })
  try {
    submit(); await nextTick(); await nextTick()
    assert.equal(submissions.length, 0)
    assert.equal(focused.length, 1)
    assert.ok(find(view, node => node.props.role === 'alert'))
    for (const props of [{ modelValue: { ...stay, adults: 0 } }, { modelValue: stay, processing: true }, { processing: false, disabled: true }]) {
      view.state.value = { ...view.state.value, ...props }; await nextTick(); submit(); await nextTick()
    }
    assert.equal(submissions.length, 0)
    assert.equal(find(view, node => node.type === 'input').props.disabled, true)
  } finally { view.unmount() }
})

test('room cards, amenities, and summaries retain semantics without inferring booking status or prices', async () => {
  const html = await renderToString(h('div', [
    h(SRoomCard, { title: '<Garden room>', href: '/rooms/garden', imageSrc: '/room.jpg', imageAlt: 'An illustrative bedroom', headingLevel: 4, statusLabel: 'On request', rateLabel: 'From €105 / night' }, { actions: () => h('a', { href: '/enquire/garden' }, 'Ask the host') }),
    h(SAmenityList, { label: 'Room comforts', items: [{ id: 'wifi', label: 'Wi-Fi', description: 'Included' }] }),
    h(SReservationSummary, { roomName: 'Garden room', total: '€315', totalLabel: 'Illustrative total', notice: 'Not a confirmed reservation.', lines: [{ id: 'room', label: 'Three nights', value: '€315' }] }),
  ]))
  assert.match(html, /&lt;Garden room&gt;/)
  assert.match(html, /<h4 /)
  assert.match(html, /href="\/rooms\/garden"/)
  assert.match(html, /href="\/enquire\/garden"/)
  assert.match(html, /alt="An illustrative bedroom"/)
  assert.match(html, /role="list" aria-label="Room comforts"/)
  assert.match(html, /Illustrative total/)
  assert.match(html, /Not a confirmed reservation/)
  assert.doesNotMatch(html, /Pay now|Reservation confirmed/)
})

test('hospitality routes resolve real demo rooms and all public pages retain one page heading', async () => {
  const demo = await loadDemo('hospitality')
  try {
    const { rooms, exampleStay } = await demo.module('data.ts')
    const { resolveDestination } = await demo.module('routes.ts')
    const Home = await demo.component('pages/HouseHome.vue')
    const Rooms = await demo.component('pages/HouseRooms.vue')
    const Room = await demo.component('pages/HouseRoom.vue')
    const Enquiry = await demo.component('pages/HouseEnquiry.vue')
    const Photos = await demo.component('pages/HousePhotos.vue')
    const Location = await demo.component('pages/HouseLocation.vue')
    for (const [component, props] of [[Photos, {}], [Location, {}], [Home, { modelValue: exampleStay }], [Rooms, { modelValue: exampleStay, rooms }], [Room, { room: rooms[0], stay: exampleStay }], [Enquiry, { room: rooms[0], stay: exampleStay, modelValue: { name: '', email: '', phone: '', message: '' } }]]) {
      const html = await renderToString(h(component, props))
      assert.equal((html.match(/<h1 /g) ?? []).length, 1)
      assert.match(html, /id="house-page-title"/)
      // Native closed dialogs are absent from the accessibility tree; their lazy title is not mounted yet.
      const accessibleHtml = html.replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/g, '')
      const ids = [...accessibleHtml.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
      assert.equal(ids.length, new Set(ids).size)
      for (const [, refs] of accessibleHtml.matchAll(/aria-(?:labelledby|describedby|controls)="([^"]+)"/g)) for (const id of refs.split(' ')) assert.ok(ids.includes(id), id)
    }
    for (const room of rooms) {
      assert.equal(resolveDestination(`room/${room.id}`).room.id, room.id)
      assert.equal(resolveDestination(`enquire/${room.id}`).room.id, room.id)
    }
    assert.equal(resolveDestination('gallery').page, 'gallery')
    assert.equal(resolveDestination('location/arrival').anchor, 'location/arrival')
    assert.equal(resolveDestination('location/unknown').anchor, undefined)
    assert.equal(resolveDestination('room/unknown').page, 'rooms')
    assert.equal(resolveDestination('home/location').anchor, 'home/location')
    assert.equal(resolveDestination('home/unknown').anchor, undefined)
  } finally { await demo.close() }
})

test('example estimates enforce app-owned stay rules, capacity, and property calendar dates', async () => {
  const demo = await loadDemo('hospitality')
  try {
    const { rooms } = await demo.module('data.ts')
    const { estimateStay, validateExampleStay, propertyToday } = await demo.module('stay.ts')
    assert.equal(propertyToday(new Date('2026-11-13T23:30:00Z')), '2026-11-14')
    assert.equal(validateExampleStay({ ...stay, checkOut: stay.checkIn }), 'Choose 2–30 nights for this example stay.')
    assert.equal(estimateStay(rooms[0], { ...stay, adults: 3 }), undefined)
    assert.equal(estimateStay(rooms[0], { ...stay, children: -1 }), undefined)
    assert.equal(estimateStay(rooms[0], stay).nights, 3)
    assert.equal(estimateStay(rooms[0], stay).total, '€315')
  } finally { await demo.close() }
})

test('enquiry preview announces that nothing was sent or reserved, and cannot submit an unsuitable stay', async () => {
  const demo = await loadDemo('hospitality')
  const Enquiry = await demo.component('pages/HouseEnquiry.vue')
  const { rooms } = await demo.module('data.ts')
  const view = mountComponent(Enquiry, { room: rooms[0], stay, modelValue: { name: 'Alex Morgan', email: 'alex@acme.example', phone: '', message: '' } })
  const focused = []
  view.element.querySelector = () => ({ focus: () => focused.push(true) })
  try {
    find(view, node => node.type === 'form').props.onSubmit({ preventDefault() {} }); await nextTick(); await nextTick()
    assert.match(text(find(view, node => node.props.role === 'status')), /No request was sent/)
    assert.match(text(find(view, node => node.props.role === 'status')), /no room was reserved/)
    assert.equal(focused.length, 1)
  } finally { view.unmount() }
  const blocked = mountComponent(Enquiry, { room: rooms[0], stay: { ...stay, adults: 6 }, modelValue: { name: 'Alex', email: 'alex@acme.example', phone: '', message: '' } })
  try {
    find(blocked, node => node.type === 'form').props.onSubmit({ preventDefault() {} }); await nextTick()
    assert.equal(find(blocked, node => node.props.role === 'status'), undefined)
    assert.equal(find(blocked, node => node.type === 'button' && node.props.type === 'submit').props.disabled, true)
  } finally { blocked.unmount(); await demo.close() }
})


test('room photo gallery uses named dialog controls and keeps photo navigation explicit', async () => {
  const demo = await loadDemo('hospitality')
  const Gallery = await demo.component('components/HouseGallery.vue')
  const images = [{ src: '/room.jpg', alt: 'An illustrative bedroom', label: 'The room' }, { src: '/breakfast.jpg', alt: 'An illustrative breakfast plate', label: 'Breakfast' }]
  const view = mountComponent(Gallery, { images })
  try {
    const dialog = find(view, node => node.type === 'dialog')
    dialog.open = false
    dialog.showModal = () => { dialog.open = true }
    dialog.close = () => { dialog.open = false }
    find(view, node => node.type === 'button' && node.props['aria-label'] === 'Open photo: The room').props.onClick()
    await nextTick()
    assert.equal(dialog.open, true)
    const titleId = dialog.props['aria-labelledby']
    assert.equal(text(find(view, node => node.props.id === titleId)), 'The room')
    find(view, node => node.type === 'button' && node.props['aria-label'] === 'Next photo').props.onClick({})
    await nextTick()
    assert.equal(text(find(view, node => node.props.id === titleId)), 'Breakfast')
    assert.equal(find(view, node => node.type === 'button' && node.props['aria-label'] === 'Next photo').props.disabled, true)
    assert.match(text(find(view, node => node.props.role === 'status')), /Photo 2 of 2/)
    assert.ok(find(view, node => node.type === 'img' && node.props.alt === 'An illustrative breakfast plate'))
  } finally { view.unmount(); await demo.close() }
})


test('location sections associate unique headings, retain text alternatives and accept an app-owned map', async () => {
  const html = await renderToString(h('div', [
    h(SPropertyLocation, { title: 'Find us', address: ['Acme House', '<Example address>'], details: [{ id: 'arrival', label: 'Arrival', value: 'After 15:00' }] }, { map: () => h('div', { role: 'img', 'aria-label': 'Illustrative map' }, 'Map preview'), actions: () => h('a', { href: '/directions' }, 'Directions') }),
    h(SPropertyLocation, { title: 'Another location' }),
  ]))
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
  assert.equal(ids.length, new Set(ids).size)
  for (const [, id] of html.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(id))
  assert.match(html, /&lt;Example address&gt;/)
  assert.match(html, /aria-label="Illustrative map"/)
  assert.match(html, /href="\/directions"/)
})

test('gallery page filters preserve accessible pressed states and announce photo counts', async () => {
  const demo = await loadDemo('hospitality')
  const Gallery = await demo.component('pages/HousePhotos.vue')
  const view = mountComponent(Gallery)
  try {
    const count = () => nodes(view.element.parent, node => node.type === 'button' && node.props['aria-label']?.startsWith('Open photo:')).length
    assert.equal(count(), 5)
    for (const [label, expected] of [['Our rooms', 3], ['At the house', 1], ['Outside, slowly', 1], ['All photos', 5]]) {
      const button = find(view, node => node.type === 'button' && text(node) === label)
      button.props.onClick({}); await nextTick()
      assert.equal(button.props['aria-pressed'], true)
      assert.equal(count(), expected)
      assert.match(text(find(view, node => node.props.role === 'status')), new RegExp(`${expected} photo`))
    }
  } finally { view.unmount(); await demo.close() }
})
