import street from '../assets/visual-merchant-terminal.jpg'
import bills from '../assets/visual-bill-payments.jpg'
import finance from '../assets/visual-business-finance.jpg'
import merchant from '../assets/visual-domestic-transfer.jpg'
import {
  Building2,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import type { WhyChooseUsContent } from '../types/whyChooseUs'

export const whyChooseUsContent = {
  intro:
    'Everyday banking can be difficult to access when services are spread across towns or require a long trip.',
  problemsHeading: 'What Problems Do We Solve',
  problems: [
    {
      id: 'small-town-digital-finance',
      title: 'Lack of Digital Finance in Small Towns',
      description:
        'People in smaller towns may have limited access to nearby digital banking and payment services.',
      imageSrc:
        street,
      imageAlt: 'Illustration of a merchant payment terminal',
    },
    {
      id: 'fragmented-financial-services',
      title: 'Fragmented Financial Services',
      description:
        'Handling different banking and financial needs can require trips between towns and service locations.',
      imageSrc:
        bills,
      imageAlt:
        'Illustration of digital payment tiles',
    },
    {
      id: 'investment-access',
      title: 'No Access to Investment Options',
      description:
        'Investment and wealth-building choices can be difficult to find in small-town and rural communities.',
      imageSrc:
        finance,
      imageAlt: 'Illustrative business finance accessories',
    },
    {
      id: 'local-shop-income',
      title: 'Limited Income Opportunities for Local Shops',
      description:
        'Local merchants often face narrow margins and have few additional ways to grow their income.',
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


