import { ROUTES } from './routes'

export interface NavItem {
  to: string
  label: string
}

export const NAV_LINKS: NavItem[] = [
  { to: ROUTES.home, label: 'Home' },
  { to: ROUTES.explore, label: 'Explore' },
]
