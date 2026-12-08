import { NAV_LINKS } from '@/constants/navigation'
import { cn } from '@/lib/cn'
import { useState, type ReactNode } from 'react'
import { NavLink } from 'react-router'
import { Button } from '../ui/Button'
import { Menu, X } from 'lucide-react'
import { Container } from './Container'
import { Logo } from './Logo'

interface NavbarProps {
  actions?: ReactNode
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'text-sm font-medium transition-colors hover:text-primary',
    isActive ? 'text-primary' : 'text-muted',
  )

export function Navbar({ actions }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
      <nav aria-label="Main">
        <Container className="flex items-center justify-between py-3">
          <div className="flex items-center gap-8">
            <Logo />

            <ul className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden items-center gap-2 md:flex">{actions}</div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </Container>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="border-t border-border md:hidden">
          <Container>
            <ul className="flex flex-col gap-1 py-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={navLinkClass} onClick={() => setIsOpen(false)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div
              className="flex flex-col gap-2 border-t border-border pt-3 pb-3"
              onClick={() => setIsOpen(false)}
            >
              {actions}
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
