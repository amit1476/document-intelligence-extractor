"use client"

import { useRef } from "react"
import { Upload } from "lucide-react"

type Props = {
  onFileLoaded: (payload: { fileName: string; text: string }) => void
  loading: boolean
}

export function UploadPanel({ onFileLoaded, loading }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)

  async function handleFileChange(file: File | null) {
    if (!file) return
    const text = await file.text()
    onFileLoaded({ fileName: file.name, text })
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <Upload className="h-5 w-5" />
        <h2 className="text-lg font-semibold">Upload text file</h2>
      </div>

      <p className="mb-4 text-sm text-slate-600">
        Supports .txt and .md files for v1.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept=".txt,.md,text/plain,text/markdown"
        className="hidden"
        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
      />

      <button
        type="button"
        disabled={loading}
        onClick={() => inputRef.current?.click()}
        className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {loading ? "Extracting..." : "Choose file"}
      </button>
    </div>
  )
}