import street from '../assets/local-finance-street.jpg'
import bills from '../assets/assisted-digital-banking.jpg'
import finance from '../assets/service-cards/family-finance.jpg'
import merchant from '../assets/merchant-assisted-payments.jpg'
import {
  Building2,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import type { WhyChooseUsContent } from '../types/whyChooseUs'

export const whyChooseUsContent = {
  intro:
    'Finkeda is solving the everyday financial problems that rural India faces with simple, local-first rural financial services.',
  problemsHeading: 'What Problems Do We Solve',
  problems: [
    {
      id: 'small-town-digital-finance',
      title: 'Lack of Digital Finance in Small Towns',
      description:
        'With micro ATMs & AePS, we’ve made advanced finance feel just like neighbourhood shopping.',
      imageSrc:
        street,
      imageAlt: 'Illustration of a merchant payment terminal',
    },
    {
      id: 'fragmented-financial-services',
      title: 'Fragmented Financial Services',
      description:
        'Individuals from rural areas often need to travel to different villages for their banking and financial needs.',
      imageSrc:
        bills,
      imageAlt:
        'Illustration of digital payment tiles',
    },
    {
      id: 'investment-access',
      title: 'No Access to Investment Options',
      description:
        'There are limited wealth-building products available in small towns and rural regions.',
      imageSrc:
        finance,
      imageAlt: 'Illustrative business finance accessories',
    },
    {
      id: 'local-shop-income',
      title: 'Limited Income Opportunities for Local Shops',
      description:
        'Local merchants not only deal with thin profit margins but also have limited income opportunities.',
      imageSrc:
        merchant,
      imageAlt: 'Illustration of linked payment devices',
    },
  ],
  solutionsIntro:
    'Local assistance and digital tools can make it easier to find and use essential financial services.',
  solutionsHeading: 'How We Solve It',
  solutions: [
    {
      id: 'merchant-tech',
      title: 'Empowering Merchants with Tech',
      description:
        'Give shopkeepers simple digital tools to provide banking, travel, insurance, and related services.',
      icon: Smartphone,
    },
    {
      id: 'secure-platform',
      title: 'Clear payment information',
      description:
        'Help people review payment details and keep a reference for follow-up.',
      icon: ShieldCheck,
    },
    {
      id: 'services-one-place',
      title: 'Range of Services in One Place',
      description:
        'Bring banking, bookings, and bill payments together through local service points.',
      icon: Layers,
    },
    {
      id: 'app-for-everyone',
      title: 'Simple digital access',
      description:
        'Organize common services so people can find the right option in a digital interface.',
      icon: Building2,
    },
  ],
} satisfies WhyChooseUsContent


