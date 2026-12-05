import { APP_NAME } from '@/constants/app'
import { NAV_LINKS } from '@/constants/navigation'
import { cn } from '@/lib/cn'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Button } from '../ui/Button'
import { Menu, X } from 'lucide-react'
import { Container } from './Container'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'text-sm font-medium transition-colors hover:text-primary',
    isActive ? 'text-primary' : 'text-muted',
  )

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-border bg-surface">
      <nav aria-label="Main">
        <Container className="flex items-center justify-between py-3">
          <Link to="/" className="text-lg font-bold text-primary">
            {APP_NAME}
          </Link>

          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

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
          </Container>
        </div>
      )}
    </header>
  )
}
