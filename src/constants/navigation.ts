import { ROUTES } from './routes'

export interface NavItem {
  to: string
  label: string
}

export interface NavGroup {
  title: string
  links: NavItem[]
}

export const NAV_LINKS: NavItem[] = [
  { to: ROUTES.home, label: 'Home' },
  { to: ROUTES.explore, label: 'Explore' },
]

export const FOOTER_GROUPS: NavGroup[] = [
  {
    title: 'Product',
    links: [
      { to: ROUTES.home, label: 'Home' },
      { to: ROUTES.explore, label: 'Explore Businesses' },
    ],
  },
  {
    title: 'For businesses',
    links: [{ to: ROUTES.registerAsBusinessOwner, label: 'List your business' }],
  },
]
