export type Mention = {
  text: string
  start?: number
  end?: number
  section?: string
}

export type ExtractedEntity = {
  id: string
  type:
    | "person"
    | "organization"
    | "location"
    | "date"
    | "product"
    | "event"
    | "financial_term"
    | "legal_term"
    | "custom"
  name: string
  normalized_name?: string
  attributes: Record<string, unknown>
  mentions: Mention[]
  confidence?: number
}

export type Relationship = {
  source_id: string
  target_id: string
  type: string
  attributes: Record<string, unknown>
  confidence?: number
}

export type ExtractionOutput = {
  document_id: string
  file_name: string
  document_type: string
  summary: {
    short: string
    key_points: string[]
  }
  entities: ExtractedEntity[]
  relationships: Relationship[]
  extracted_attributes: Record<string, unknown>
  open_questions: string[]
  quality: {
    schema_valid: boolean
    coverage_score?: number
  }
}

export type ExtractionState = {
  documentId: string
  fileName: string
  rawText: string
  cleanedText: string
  documentType: string | null
  schemaName: string | null
  entities: ExtractedEntity[]
  attributes: Record<string, unknown>
  relationships: Relationship[]
  summary: {
    short: string
    key_points: string[]
  } | null
  validationErrors: string[]
  finalJson: ExtractionOutput | null
}