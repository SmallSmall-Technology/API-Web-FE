import { Card } from '@/components/ui/Card.jsx'

/** Icon at the top, then the contact's title and its value as a link. 133px tall, as in the design. */
export default function ContactCard({ title, value, href, icon, iconClassName = '' }) {
  return (
    <Card className="px-5 pt-[17px] pb-6">
      <img src={icon} alt="" width="20" height="20" className={iconClassName} />
      <h2 className="mt-[33px] text-[14px]/[18px] font-semibold text-ink">{title}</h2>
      <a href={href} className="mt-1 self-start text-[12px]/[15px] text-ink hover:underline">
        {value}
      </a>
    </Card>
  )
}
