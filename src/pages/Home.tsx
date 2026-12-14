import HeroSection from '../sections/hero/HeroSection'
import ServicesSection from '../sections/services/ServicesSection'
import WhyChooseUsExperience from '../sections/why-choose-us/WhyChooseUsExperience'
import { AboutSection, GuideSection, JourneySection, ReachSection } from '../sections/overview/OverviewSections'
import { FAQSection } from '../sections/resources/ResourcesSections'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsExperience />
      <JourneySection />
      <GuideSection />
      <FAQSection />
      <ReachSection />
      <AboutSection />
    </>
  )
}


