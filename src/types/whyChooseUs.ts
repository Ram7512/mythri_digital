import type { LucideIcon } from 'lucide-react'

export interface WhyChooseUsProblem {
  id: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

export interface WhyChooseUsSolution {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface WhyChooseUsContent {
  intro: string
  problemsHeading: string
  problems: WhyChooseUsProblem[]
  solutionsIntro: string
  solutionsHeading: string
  solutions: WhyChooseUsSolution[]
}
