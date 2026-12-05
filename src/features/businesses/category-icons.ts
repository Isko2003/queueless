import {
  Camera,
  Dumbbell,
  Flower2,
  LayoutGrid,
  Scissors,
  Smile,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { type CategorySlug } from './categories'

export const CATEGORY_ICONS: Record<CategorySlug, LucideIcon> = {
  'barber-shops': Scissors,
  'beauty-salons': Sparkles,
  'medical-clinics': Stethoscope,
  'dental-clinics': Smile,
  'fitness-centers': Dumbbell,
  'massage-centers': Flower2,
  'photography-studios': Camera,
  'other-services': LayoutGrid,
}
