import type { ExtractedEntity } from "@/lib/types"

type Props = {
  entities: ExtractedEntity[]
}

export function EntitiesTable({ entities }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Entities</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Type</th>
              <th className="py-2 pr-4">Normalized</th>
              <th className="py-2 pr-4">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {entities.map((entity) => (
              <tr key={entity.id} className="border-b align-top">
                <td className="py-3 pr-4 font-medium">{entity.name}</td>
                <td className="py-3 pr-4">{entity.type}</td>
                <td className="py-3 pr-4">{entity.normalized_name || "-"}</td>
                <td className="py-3 pr-4">
                  {typeof entity.confidence === "number"
                    ? entity.confidence.toFixed(2)
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}