import HeroSection from '../sections/hero/HeroSection'
import ServicesSection from '../sections/services/ServicesSection'
import WhyChooseUsSection from '../sections/why-choose-us/WhyChooseUsSection'
import { AboutSection, AppSection, GuideSection, JourneySection, ReachSection } from '../sections/overview/OverviewSections'
import { BlogSection, FAQSection } from '../sections/resources/ResourcesSections'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <JourneySection />
      <AppSection />
      <WhyChooseUsSection />
      <GuideSection />
      <BlogSection />
      <FAQSection />
      <ReachSection />
      <AboutSection />
    </>
  )
}


