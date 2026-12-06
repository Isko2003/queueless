import { Link } from 'react-router'
import { Container } from './Container'
import { ROUTES } from '@/constants/routes'
import { APP_NAME, APP_TAGLINE } from '@/constants/app'
import { FOOTER_GROUPS } from '@/constants/navigation'

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link to={ROUTES.home} className="text-lg font-bold text-primary">
              {APP_NAME}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-foreground/70">{APP_TAGLINE}</p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/70 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-border pt-6 text-sm text-foreground/70">
          © {new Date().getFullYear()} {APP_NAME}. A portfolio project built for demonstration.
        </p>
      </Container>
    </footer>
  )
}
