export const classifierPrompt = (text: string) => `
You are a document classifier.
Classify the following text into exactly one of these categories:
- contract
- meeting_notes
- resume
- clinical_note
- generic

Return only valid JSON.

Text:
${text}
`

export const entitiesPrompt = (text: string, documentType: string) => `
You extract entities from unstructured text.
Document type: ${documentType}

Return only valid JSON.
Extract important entities with:
- id
- type
- name
- normalized_name when appropriate
- attributes
- mentions
- confidence

Only include entities supported by the text.

Text:
${text}
`

export const attributesPrompt = (text: string, documentType: string) => `
You extract document-level attributes from unstructured text.
Document type: ${documentType}

Examples:
- effective_date
- owner
- payment_terms
- status
- action_items_count
- governing_law
- email
- phone

Return only valid JSON.

Text:
${text}
`

export const relationshipsPrompt = (
  text: string,
  entitiesJson: string,
  documentType: string
) => `
You identify relationships between extracted entities.
Document type: ${documentType}

Existing entities:
${entitiesJson}

Return only valid JSON.
Only include relationships clearly supported by the text.

Text:
${text}
`

export const summaryPrompt = (text: string, documentType: string) => `
You summarize an unstructured document.
Document type: ${documentType}

Return only valid JSON with:
- summary.short
- summary.key_points
- open_questions

The short summary should be concise.
The key points should be specific.
Open questions should list important ambiguities or missing information.

Text:
${text}
`