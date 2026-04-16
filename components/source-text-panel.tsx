type Props = {
  text: string
}

export function SourceTextPanel({ text }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Source Text</h3>
      <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap text-sm text-slate-700">
        {text}
      </pre>
    </div>
  )
}