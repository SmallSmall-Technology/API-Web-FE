import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Button from '@/components/ui/Button.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import {
  RequestBuilderCard,
  RequestHistoryCard,
  ResponseCard,
  defaultRequest,
  getSandboxHistory,
  sandboxHeaders,
  sandboxHost,
  sendSandboxRequest,
  validateRequest,
} from '@/features/sandbox'
import rotateRightIcon from '@/assets/icons/rotate-right.svg'

export default function ApiSandbox() {
  const queryClient = useQueryClient()
  const [request, setRequest] = useState(defaultRequest)
  const [errors, setErrors] = useState({})

  const history = useQuery({ queryKey: ['sandbox-history'], queryFn: getSandboxHistory })

  const send = useMutation({
    mutationFn: sendSandboxRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sandbox-history'] }),
  })

  function updateRequest(changes) {
    setRequest((current) => ({ ...current, ...changes }))
    // Clear the message for a field once it is edited.
    setErrors((current) => {
      const next = { ...current }
      Object.keys(changes).forEach((field) => delete next[field])
      return next
    })
  }

  function handleSend() {
    const nextErrors = validateRequest(request)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) send.mutate(request)
  }

  // Load a past request back into the builder, or start over.
  function loadRequest({ method, path, body }) {
    setRequest({ method, path, body })
    setErrors({})
    send.reset()
  }

  return (
    <>
      <PageHeader
        title="API Sandbox"
        subtitle="Pick an endpoint, send with sandbox auth, inspect the response"
        action={
          <Button
            size="compact"
            variant="secondary"
            onClick={() => loadRequest(defaultRequest)}
            className="w-[92px] gap-[10px]! px-0!"
          >
            <img src={rotateRightIcon} alt="" width="20" height="20" />
            Reset
          </Button>
        }
      />

      {/* Two columns (735 : 315 in the design) once there is room; stacked below that. */}
      <div className="mt-[35px] grid items-start gap-[18px] xl:grid-cols-[minmax(0,735fr)_minmax(0,315fr)]">
        <div className="flex min-w-0 flex-col gap-[23px]">
          <RequestBuilderCard
            host={sandboxHost}
            headers={sandboxHeaders}
            request={request}
            errors={errors}
            onChange={updateRequest}
            onSend={handleSend}
            isSending={send.isPending}
          />
          <ResponseCard response={send.data} error={send.error} isPending={send.isPending} />
        </div>

        <RequestHistoryCard
          history={history.data}
          isPending={history.isPending}
          error={history.error}
          onSelect={loadRequest}
        />
      </div>
    </>
  )
}
