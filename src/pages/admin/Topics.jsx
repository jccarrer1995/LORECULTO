import { useState } from 'react'
import PageHeader from '../../components/admin/PageHeader.jsx'
import TopicForm from '../../components/admin/TopicForm.jsx'
import TopicList from '../../components/admin/TopicList.jsx'
import Alert from '../../components/ui/Alert.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import Button from '../../components/ui/Button.jsx'
import { useActionError } from '../../hooks/useActionError.js'
import { useTopics } from '../../hooks/useTopics.js'

const CLOSED = { open: false, topic: null }

export default function Topics() {
  const { topics, designCounts, nextOrder, ready, loading, error, reload, saveTopic, toggleTopic } = useTopics()
  const { actionError, guard } = useActionError()
  const [form, setForm] = useState(CLOSED)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Temáticas"
        description="Las pills del catálogo. Una temática solo aparece en la tienda si está activa y tiene diseños visibles."
        action={!form.open && <Button onClick={() => setForm({ open: true, topic: null })}>Nueva temática</Button>}
      />
      {form.open && (
        <TopicForm
          key={form.topic?.id ?? 'new'}
          topic={form.topic}
          nextOrder={nextOrder}
          onSave={(values) => saveTopic(form.topic?.id ?? null, values)}
          onClose={() => setForm(CLOSED)}
        />
      )}
      <Alert tone="error">{actionError}</Alert>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        <TopicList
          topics={topics}
          designCounts={designCounts}
          onToggle={guard(toggleTopic)}
          onEdit={(topic) => setForm({ open: true, topic })}
        />
      </AsyncStatus>
    </div>
  )
}
