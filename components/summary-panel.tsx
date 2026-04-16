type Props = {
  summary?: {
    short: string
    key_points: string[]
  }
}

export function SummaryPanel({ summary }: Props) {
  if (!summary) {
    return <div className="rounded-2xl border bg-white p-6">No summary yet.</div>
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-lg font-semibold">Summary</h3>
      <p className="mb-4 text-sm text-slate-700">{summary.short}</p>
      <div>
        <h4 className="mb-2 text-sm font-semibold">Key points</h4>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
          {summary.key_points.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}