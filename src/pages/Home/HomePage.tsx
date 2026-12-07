import { BusinessBenefitsSection } from './sections/BusinessBenefitsSection'
import { CategoriesSection } from './sections/CategoriesSection'
import { CtaSection } from './sections/CtaSection'
import { FeaturedBusinessesSection } from './sections/FeaturedBusinessesSection'
import { HeroSection } from './sections/HeroSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { SearchSection } from './sections/SearchSection'
import { WhyQueueLessSection } from './sections/WhyQueueLessSection'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <SearchSection />
      <HowItWorksSection />
      <CategoriesSection />
      <FeaturedBusinessesSection />
      <WhyQueueLessSection />
      <BusinessBenefitsSection />
      <CtaSection />
    </div>
  )
}
