type Props = {
  data: unknown
}

export function JsonViewer({ data }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">JSON Output</h3>
      <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-slate-100">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}