import { Card, CardHeader } from '@/components/ui/Card.jsx'

/**
 * "Organization" panel with the organization's name and, when known, its website.
 * TODO: pass `website` once the backend provides an endpoint for it.
 */
export default function OrganizationCard({ name, website }) {
  return (
    <Card>
      {/* The design's header row is 46px tall, shorter than the default CardHeader. */}
      <CardHeader title={<span className="text-ink-soft">Organization</span>} className="py-[13px]" />
      <div className="px-[15px] pt-[23px] pb-[30px]">
        <div className="rounded-[15px] border border-edge px-[19px] pt-4 pb-9 sm:w-[320px]">
          <p className="text-[14px]/[18px] font-semibold break-words text-ink">{name}</p>
          {website && <p className="mt-1.5 text-[12px]/[15px] break-words text-ink-soft">{website}</p>}
        </div>
      </div>
    </Card>
  )
}
