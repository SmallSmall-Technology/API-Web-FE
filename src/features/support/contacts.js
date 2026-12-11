import envelope from '@/assets/icons/envelope.svg'
import phone from '@/assets/icons/phone.svg'

// Support contacts from the design. There is no endpoint for these, so they are fixed here.
export const supportContacts = [
  {
    id: 'email',
    title: 'Email support',
    value: 'partner-support@smallsmall.com',
    href: 'mailto:partner-support@smallsmall.com',
    icon: envelope,
  },
  {
    id: 'phone',
    title: 'Phone number',
    value: '02344440009900',
    href: 'tel:02344440009900',
    icon: phone,
    // The design shows the phone icon mirrored.
    iconClassName: '-scale-x-100',
  },
]
