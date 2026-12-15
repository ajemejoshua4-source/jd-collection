import { User } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'

export function AccountPage() {
  return (
    <>
      <PageHeader title="My Account" crumbs={[{ label: 'Account' }]} />
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <EmptyState
          icon={User}
          title="Accounts are coming soon"
          text="Sign-in, order history and saved addresses will arrive in the next stage. Your bag and wishlist are saved on this device for now."
          actionLabel="Shop The Collection"
        />
      </div>
    </>
  )
}
