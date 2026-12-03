import { useParams } from 'react-router'
import DesignDetail from '../../components/store/DesignDetail.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import { useDesignDetail } from '../../hooks/useDesignDetail.js'
import NotFound from './NotFound.jsx'

const DetailSkeleton = (
  <div className="grid gap-8 md:grid-cols-2 md:gap-12" aria-hidden>
    <div className="aspect-4/5 animate-pulse rounded-2xl bg-panel" />
    <div className="space-y-4">
      <div className="h-12 w-3/4 animate-pulse rounded-lg bg-panel" />
      <div className="h-8 w-24 animate-pulse rounded-lg bg-panel" />
    </div>
  </div>
)

export default function Design() {
  const { slug } = useParams()
  const { design, garments, deliveryNotice, notFound, loading, error, reload } = useDesignDetail(slug)

  if (notFound) return <NotFound />

  return (
    <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={Boolean(design)} fallback={DetailSkeleton}>
      {design && <DesignDetail key={design.id} design={design} garments={garments} deliveryNotice={deliveryNotice} />}
    </AsyncStatus>
  )
}
