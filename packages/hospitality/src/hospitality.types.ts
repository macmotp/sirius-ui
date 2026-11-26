import type { Component } from 'vue'

export interface SAmenity { id: string | number; label: string; description?: string }
export interface SAmenityListProps { items: readonly SAmenity[]; label?: string; columns?: 1 | 2 }
export interface SRoomCardProps {
  title: string
  href: string
  description?: string
  imageSrc?: string
  imageAlt?: string
  capacityLabel?: string
  rateLabel?: string
  statusLabel?: string
  headingLevel?: 2 | 3 | 4 | 5 | 6
  linkAs?: 'a' | Component
}
export interface SStaySearchValue { checkIn: string; checkOut: string; adults: number; children: number }
export interface SStaySearchLabels {
  checkIn: string; checkOut: string; adults: string; children: string; submit: string
  dateRequired: string; dateOrder: string; guestsInvalid: string; errorSummary: string
}
export interface SStaySearchProps {
  minDate?: string
  maxAdults?: number
  maxChildren?: number
  processing?: boolean
  disabled?: boolean
  error?: string
  labels?: Partial<SStaySearchLabels>
  formLabel?: string
}
export interface SReservationLine { id: string | number; label: string; value: string }
export interface SReservationSummaryProps {
  title?: string
  roomName: string
  datesLabel?: string
  guestsLabel?: string
  lines?: readonly SReservationLine[]
  totalLabel?: string
  total: string
  notice?: string
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

export interface SPropertyLocationDetail {
  id: string | number
  label: string
  value: string
}
export interface SPropertyLocationProps {
  title: string
  description?: string
  address?: readonly string[]
  details?: readonly SPropertyLocationDetail[]
  headingLevel?: 2 | 3 | 4
}
