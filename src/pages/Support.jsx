import PageHeader from '@/components/ui/PageHeader.jsx'
import { ContactCard, supportContacts } from '@/features/support'

export default function Support() {
  return (
    <>
      <PageHeader title="Support" subtitle="Two escalation paths" />

      <div className="mt-[23px] grid gap-[14px] sm:grid-cols-[316px_325px]">
        {supportContacts.map(({ id, ...contact }) => (
          <ContactCard key={id} {...contact} />
        ))}
      </div>
    </>
  )
}
