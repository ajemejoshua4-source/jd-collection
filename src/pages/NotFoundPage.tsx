import { Compass } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8">
      <EmptyState icon={Compass} title="Page not found" text="The page you're looking for has moved or no longer exists." actionLabel="Back To Shop" />
    </div>
  )
}
