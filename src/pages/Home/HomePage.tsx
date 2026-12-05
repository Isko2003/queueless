import { CategoriesSection } from './sections/CategoriesSection'
import { FeaturedBusinessesSection } from './sections/FeaturedBusinessesSection'
import { HeroSection } from './sections/HeroSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { SearchSection } from './sections/SearchSection'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <SearchSection />
      <HowItWorksSection />
      <CategoriesSection />
      <FeaturedBusinessesSection />
    </div>
  )
}
