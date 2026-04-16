"use client"
import { useState } from "react"
import { UploadPanel } from "@/components/upload-panel"
import { SummaryPanel } from "@/components/summary-panel"
import { EntitiesTable } from "@/components/entities-table"
import { RelationshipsPanel } from "@/components/relationships-panel"
import { JsonViewer } from "@/components/json-viewer"
import { SourceTextPanel } from "@/components/source-text-panel"
import type { ExtractionOutput } from "@/lib/types"

export default function HomePage() {
  const [loading, setLoading] = useState(false)
  const [sourceText, setSourceText] = useState("")
  const [result, setResult] = useState<ExtractionOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleFileLoaded(payload: { fileName: string; text: string }) {
    setLoading(true)
    setError(null)
    setResult(null)
    setSourceText(payload.text)

    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const json = await res.json()

      if (!res.ok) {
        throw new Error(json.error || "Request failed")
      }

      setResult(json.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Document Intelligence Extractor
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Upload raw text and convert it into structured JSON with entities,
            attributes, relationships, and summary.
          </p>
        </div>

        <UploadPanel onFileLoaded={handleFileLoaded} loading={loading} />

        {error ? (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <SourceTextPanel text={sourceText || "Upload a file to see its contents."} />

          <div className="space-y-6">
            <SummaryPanel summary={result?.summary} />
            <EntitiesTable entities={result?.entities || []} />
            <RelationshipsPanel relationships={result?.relationships || []} />
            <JsonViewer data={result || { message: "No output yet." }} />
          </div>
        </div>
      </div>
    </main>
  )
}