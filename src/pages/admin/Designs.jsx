import { useSearchParams } from 'react-router'
import DesignsPanel from '../../components/admin/DesignsPanel.jsx'
import DropsPanel from '../../components/admin/DropsPanel.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import Tabs, { TabPanel } from '../../components/ui/Tabs.jsx'
import { useDesigns } from '../../hooks/useDesigns.js'

const TABS = [
  { id: 'disenos', label: 'Diseños' },
  { id: 'drops', label: 'Drops' },
]
const TAB_PARAM = 'pestana'
const ID_PREFIX = 'disenos'

/** Diseños y drops en una sola página, en pestañas. La pestaña vive en la URL (?pestana=drops). */
export default function Designs() {
  const data = useDesigns()
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get(TAB_PARAM) === 'drops' ? 'drops' : 'disenos'

  const selectTab = (id) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (id === 'drops') next.set(TAB_PARAM, id)
        else next.delete(TAB_PARAM)
        return next
      },
      { replace: true },
    )

  return (
    <div className="space-y-6">
      <PageHeader title="Diseños" description="Las camisetas y los drops (colecciones) a los que pertenecen." />
      <Tabs label="Diseños y drops" tabs={TABS} value={tab} onChange={selectTab} idPrefix={ID_PREFIX} />
      <TabPanel id="disenos" value={tab} idPrefix={ID_PREFIX}>
        <DesignsPanel data={data} />
      </TabPanel>
      <TabPanel id="drops" value={tab} idPrefix={ID_PREFIX}>
        <DropsPanel onChanged={data.reload} />
      </TabPanel>
    </div>
  )
}
