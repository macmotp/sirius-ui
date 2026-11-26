import { stayNights } from '@macmotp/sirius-ui-hospitality'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import type { HouseRoom } from './data'
import { stayPolicy } from './data'

const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const money = (value: number) => currency.format(value)
export function stayDates(stay: SStaySearchValue) {
  return stayNights(stay.checkIn, stay.checkOut) ? `${date.format(new Date(`${stay.checkIn}T00:00:00Z`))} – ${date.format(new Date(`${stay.checkOut}T00:00:00Z`))}` : 'Choose your stay dates'
}
export function guestLabel(stay: SStaySearchValue) {
  return `${stay.adults} ${stay.adults === 1 ? 'adult' : 'adults'}${stay.children ? ` · ${stay.children} ${stay.children === 1 ? 'child' : 'children'}` : ''}`
}
export function propertyToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now)
  const part = (type: string) => parts.find(part => part.type === type)!.value
  return `${part('year')}-${part('month')}-${part('day')}`
}
export function validateExampleStay(stay: SStaySearchValue, earliestDate = propertyToday()): string | undefined {
  const nights = stayNights(stay.checkIn, stay.checkOut)
  if (stay.checkIn < earliestDate) return 'Choose check-in today or later.'
  if (!nights || nights < stayPolicy.minimumNights || nights > stayPolicy.maximumNights) return `Choose ${stayPolicy.minimumNights}–${stayPolicy.maximumNights} nights for this example stay.`
  if (!Number.isInteger(stay.adults) || stay.adults < 1 || stay.adults > 6 || !Number.isInteger(stay.children) || stay.children < 0 || stay.children > 4) return 'Choose a valid number of guests.'
}
export function estimateStay(room: HouseRoom, stay: SStaySearchValue) {
  if (validateExampleStay(stay) || stay.adults + stay.children > room.capacity) return undefined
  const nights = stayNights(stay.checkIn, stay.checkOut)!
  return { nights, total: money(nights * room.nightlyRate), lines: [{ id: 'room', label: `${nights} nights × ${money(room.nightlyRate)}`, value: money(nights * room.nightlyRate) }, { id: 'breakfast', label: 'Breakfast', value: 'Included' }] }
}
