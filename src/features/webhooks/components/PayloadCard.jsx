import { Card, CardHeader } from '@/components/ui/Card.jsx'
import CodeBlock from '@/components/ui/CodeBlock.jsx'

/** "Example signed payload" card on the Payload tab. */
export default function PayloadCard({ payload }) {
  return (
    <Card>
      <CardHeader title="Example signed payload" />
      <div className="px-4 pt-8.75 pb-10.75 sm:px-7">
        <CodeBlock code={payload} language="JSON" />
      </div>
    </Card>
  )
}
