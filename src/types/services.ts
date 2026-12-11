import type { LucideIcon } from 'lucide-react'

export type ServiceCard = {
  id: string
  title: string
  summary: string
  icon: LucideIcon
}

export type ServiceGroupKey = 'primeCustomer' | 'businesses'

export type ServiceGroup = {
  label: string
  services: ServiceCard[]
}
