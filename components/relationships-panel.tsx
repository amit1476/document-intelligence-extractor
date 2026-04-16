import type { Relationship } from "@/lib/types"

type Props = {
  relationships: Relationship[]
}

export function RelationshipsPanel({ relationships }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Relationships</h3>
      {relationships.length === 0 ? (
        <p className="text-sm text-slate-600">No relationships found.</p>
      ) : (
        <div className="space-y-3">
          {relationships.map((rel, idx) => (
            <div key={idx} className="rounded-xl border p-3 text-sm">
              <div>
                <span className="font-medium">{rel.source_id}</span>
                <span className="mx-2 text-slate-500">→</span>
                <span>{rel.type}</span>
                <span className="mx-2 text-slate-500">→</span>
                <span className="font-medium">{rel.target_id}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}