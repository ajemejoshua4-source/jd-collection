import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { SearchOverlay } from '@/components/layout/SearchOverlay'
import { Toast } from '@/components/layout/Toast'
import { QuickViewModal } from '@/components/products/QuickViewModal'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only z-[80] bg-brand px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SearchOverlay />
      <QuickViewModal />
      <Toast />
    </div>
  )
}
