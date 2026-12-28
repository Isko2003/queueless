import { PageLoader } from '@/components/common/Spinner'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { AuthActions } from '@/features/auth/components/AuthActions'
import { NotificationsLink } from '@/features/notifications/components/NotificationsLink'
import { NotificationsListener } from '@/features/notifications/components/NotificationsListener'
import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { RouteFocus } from '@/components/layout/RouteFocus'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'

export function RootLayout() {
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <ScrollToTop />
      <RouteFocus />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <NotificationsListener />

      <Navbar
        actions={
          <>
            <NotificationsLink />
            <AuthActions />
          </>
        }
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] flex-1 focus:outline-hidden"
      >
        {' '}
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout
