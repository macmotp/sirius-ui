export interface SCategoryFilterOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SCategoryFilterGroup {
  id: string
  label: string
  options: readonly SCategoryFilterOption[]
}

export interface SCategoryFiltersProps {
  groups: readonly SCategoryFilterGroup[]
  title?: string
  headingLevel?: 2 | 3 | 4 | 5 | 6
}
