import { getRecords, rm } from '@/lib/records'
import Empty from '@/app/_components/Empty'

export const dynamic = 'force-dynamic'

// Same records, grouped by status. (Copy of the Dashboard with a different lens.)
const STAGES = ['open', 'new', 'contacted', 'pending', 'won', 'done', 'lost']

export default async function Pipeline() {
  const rows = await getRecords()
  const stages = STAGES.filter(st => rows.some(r => r.status === st))

  return (
    <>
      <h1 className="ph">Pipeline</h1>
      <p className="cap">Grouped by status</p>
      {rows.length === 0 ? <Empty /> : (
        <div className="cols">
          {stages.map(st => {
            const items = rows.filter(r => r.status === st)
            return (
              <div className="col" key={st}>
                <h3>{st} · {items.length}</h3>
                {items.map(r => (
                  <div className="kc" key={r.id}>
                    <p className="t">{r.title}</p>
                    <p className="s">{r.amount ? rm(r.amount) : (r.category ?? '—')}</p>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
