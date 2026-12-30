import { Link } from 'react-router'
import { Container } from './Container'
import { APP_NAME, APP_TAGLINE } from '@/constants/app'
import { FOOTER_GROUPS } from '@/constants/navigation'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="bg-ink text-white [&_a:focus-visible]:outline-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-white/75">{APP_TAGLINE}</p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold">{group.title}</h2>

              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/75">
          © {new Date().getFullYear()} {APP_NAME}. A portfolio project built for demonstration.
        </p>
      </Container>
    </footer>
  )
}
