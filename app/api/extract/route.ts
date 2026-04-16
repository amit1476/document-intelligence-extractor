import { NextRequest, NextResponse } from "next/server"
import { runExtractionGraph } from "@/lib/graph"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fileName, text } = body

    if (!fileName || !text) {
      return NextResponse.json(
        { error: "fileName and text are required" },
        { status: 400 }
      )
    }

    const result = await runExtractionGraph({
      documentId: crypto.randomUUID(),
      fileName,
      rawText: text,
    })

    return NextResponse.json({
      ok: true,
      data: result.finalJson,
      debug: {
        documentType: result.documentType,
        validationErrors: result.validationErrors,
      },
      cleanedText: result.cleanedText,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Extraction failed" },
      { status: 500 }
    )
  }
}