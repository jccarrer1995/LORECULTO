import FestivityCard from '../../components/admin/FestivityCard.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import { useDrops } from '../../hooks/useDrops.js'
import { FESTIVITIES_2027, getFestivityStatus } from '../../utils/festivityCalendar.js'

/** La primera festividad que no ha pasado: se abre desplegada. */
const nextFestivityId = () => FESTIVITIES_2027.find((festivity) => getFestivityStatus(festivity).estado !== 'pasada')?.id

export default function Calendar() {
  const nextId = nextFestivityId()
  const { drops } = useDrops()
  const dropsBySlug = Object.fromEntries(drops.map((drop) => [drop.slug, drop]))

  return (
    <div className="space-y-6">
      <title>Calendario · LoreCulto</title>
      <PageHeader
        title="Calendario"
        description="Festividades de Ecuador 2027 con nombres de drop, slug e ideas de diseño. Lanza cada drop unas 4 semanas antes: se estampa bajo pedido y el envío tarda de 2 a 6 días."
      />
      <div className="space-y-3">
        {FESTIVITIES_2027.map((festivity) => (
          <FestivityCard
            key={festivity.id}
            festivity={festivity}
            drop={dropsBySlug[festivity.slug] ?? null}
            defaultOpen={festivity.id === nextId}
          />
        ))}
      </div>
    </div>
  )
}
