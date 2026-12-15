import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Link } from 'react-router'
import { useShop } from '@/context/ShopContext'

export function Toast() {
  const { toast, dismissToast } = useShop()
  const toBag = toast?.message.includes('bag')

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[70] flex justify-center md:inset-x-auto md:right-6 md:bottom-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-4 bg-brand-deep p-3 pr-2 text-ivory shadow-xl"
          >
            {toast.product && <img src={toast.product.image} alt="" className="aspect-[4/5] w-12 object-cover" />}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="text-sm font-medium">{toast.message}</p>
              {toast.product && <p className="truncate text-xs text-ivory/70">{toast.product.name}</p>}
            </div>
            <Link
              to={toBag ? '/cart' : '/wishlist'}
              onClick={dismissToast}
              className="shrink-0 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold underline-offset-4 hover:underline"
            >
              View
            </Link>
            <button type="button" onClick={dismissToast} aria-label="Dismiss notification" className="flex size-9 shrink-0 items-center justify-center">
              <X size={16} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
