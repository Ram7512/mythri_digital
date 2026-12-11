import {
  Building2,
  CreditCard,
  FileBadge,
  Fingerprint,
  GraduationCap,
  HandCoins,
  Plane,
  ReceiptText,
  Send,
  ShieldCheck,
  Smartphone,
  Tags,
  TrendingUp,
} from 'lucide-react'
import type { ServiceGroup, ServiceGroupKey } from '../types/services'

export const serviceGroups: Record<ServiceGroupKey, ServiceGroup> = {
  primeCustomer: {
    label: 'Individuals',
    services: [
      {
        id: 'prime-utility-bills',
        title: 'Utility Bill Payments',
        summary: 'Explore utility bills, mobile recharges, and credit card dues.',
        icon: ReceiptText,
      },
      {
        id: 'prime-education-fees',
        title: 'Education Fee Payment',
        summary: 'Explore school and college fee categories such as admission, transport, and uniforms.',
        icon: GraduationCap,
      },
      {
        id: 'prime-travel',
        title: 'Travel Services',
        summary: 'Explore bus and flight tickets, hotel bookings, and travel packages.',
        icon: Plane,
      },
      {
        id: 'prime-loans',
        title: 'Loans',
        summary: 'Explore financing options for personal, business, and MSME needs.',
        icon: HandCoins,
      },
      {
        id: 'prime-insurance',
        title: 'Insurance Services',
        summary: 'Browse life, health, general, travel, and motor insurance options.',
        icon: ShieldCheck,
      },
      {
        id: 'prime-wealth',
        title: 'Wealth Services',
        summary: 'Learn about equity, funds, and systematic investment plans.',
        icon: TrendingUp,
      },
      {
        id: 'prime-fastag',
        title: 'FASTag',
        summary: 'Learn about getting a FASTag and recharging it for toll payments.',
        icon: Tags,
      },
      {
        id: 'prime-municipal-tax',
        title: 'Municipal Tax',
        summary: 'Learn about municipal tax payments for local public services.',
        icon: Building2,
      },
    ],
  },
  businesses: {
    label: 'Businesses',
    services: [
      {
        id: 'business-dmt',
        title: 'Domestic Money Transfer (DMT)',
        summary: 'Learn about assisted money transfers to recipients within India.',
        icon: Send,
      },
      {
        id: 'business-micro-atm',
        title: 'Micro ATM (mATM)',
        summary: 'Learn how micro ATMs can support cash withdrawals and balance enquiries.',
        icon: Smartphone,
      },
      {
        id: 'business-aeps',
        title: 'Aadhaar Enabled Payment System (AePS)',
        summary: 'Learn about Aadhaar-enabled withdrawals, balance enquiries, and mini statements.',
        icon: Fingerprint,
      },
      {
        id: 'business-travel',
        title: 'Travel Services',
        summary: 'Explore assisted bus, hotel, and flight booking options.',
        icon: Plane,
      },
      {
        id: 'business-insurance',
        title: 'Insurance Services',
        summary: 'Explore health, motor, travel, and life insurance categories for assisted enquiries.',
        icon: ShieldCheck,
      },
      {
        id: 'business-utility-bills',
        title: 'Utility Bill Payments',
        summary: 'Explore assisted payments for electricity, water, FASTag, credit cards, and mobile bills.',
        icon: ReceiptText,
      },
      {
        id: 'business-credit-card',
        title: 'Credit Card Bill Payment',
        summary: 'Learn about paying credit card dues through an assisted service point.',
        icon: CreditCard,
      },
      {
        id: 'business-pan',
        title: 'PAN Card Services',
        summary: 'Learn about assistance with PAN applications and updates.',
        icon: FileBadge,
      },
    ],
  },
}


