import Button from '@/components/ui/Button.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import { useSignOut } from '@/features/auth'
import { OrganizationCard } from '@/features/settings'
import { getSession } from '@/lib/session.js'

export default function Settings() {
  const session = getSession()
  const signOut = useSignOut()

  return (
    <>
      <PageHeader title="Settings" subtitle="Organization profile" />

      <div className="mt-[35px]">
        <OrganizationCard name={session?.user.companyName} />

        <div className="mt-[22px] flex justify-end">
          <Button
            size="compact"
            className="w-full sm:w-[182px]"
            onClick={() => signOut.mutate()}
            disabled={signOut.isPending}
          >
            {signOut.isPending ? 'Signing out…' : 'Sign out'}
          </Button>
        </div>
      </div>
    </>
  )
}
