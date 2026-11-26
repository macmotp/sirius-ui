/** Date-only arithmetic in UTC avoids local daylight-saving changes. No rate or inventory logic. */
export function stayDateValue(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number(value.slice(0, 4)) < 1) return undefined
  const time = Date.parse(`${value}T00:00:00.000Z`)
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : undefined
}
export function stayNights(checkIn: string, checkOut: string): number | undefined {
  const start = stayDateValue(checkIn)
  const end = stayDateValue(checkOut)
  return start !== undefined && end !== undefined && end > start ? (end - start) / 86400000 : undefined
}
