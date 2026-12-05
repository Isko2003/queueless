export interface NavItem {
  to: string
  label: string
}

export const NAV_LINKS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
]
