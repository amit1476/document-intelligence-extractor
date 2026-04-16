import { z } from "zod"

export const MentionSchema = z.object({
  text: z.string(),
  start: z.number().int().nonnegative().optional(),
  end: z.number().int().nonnegative().optional(),
  section: z.string().optional(),
})

export const EntitySchema = z.object({
  id: z.string(),
  type: z.enum([
    "person",
    "organization",
    "location",
    "date",
    "product",
    "event",
    "financial_term",
    "legal_term",
    "custom",
  ]),
  name: z.string(),
  normalized_name: z.string().optional(),
  attributes: z.record(z.string(), z.any()).default({}),
  mentions: z.array(MentionSchema).default([]),
  confidence: z.number().min(0).max(1).optional(),
})

export const RelationshipSchema = z.object({
  source_id: z.string(),
  target_id: z.string(),
  type: z.string(),
  attributes: z.record(z.string(), z.any()).default({}),
  confidence: z.number().min(0).max(1).optional(),
})

export const OutputSchema = z.object({
  document_id: z.string(),
  file_name: z.string(),
  document_type: z.string(),
  summary: z.object({
    short: z.string(),
    key_points: z.array(z.string()),
  }),
  entities: z.array(EntitySchema),
  relationships: z.array(RelationshipSchema),
  extracted_attributes: z.record(z.string(), z.any()).default({}),
  open_questions: z.array(z.string()).default([]),
  quality: z.object({
    schema_valid: z.boolean(),
    coverage_score: z.number().min(0).max(1).optional(),
  }),
})

export const ClassifierSchema = z.object({
  document_type: z.enum([
    "contract",
    "meeting_notes",
    "resume",
    "clinical_note",
    "generic",
  ]),
})

export const EntitiesOnlySchema = z.object({
  entities: z.array(EntitySchema),
})

export const AttributesOnlySchema = z.object({
  extracted_attributes: z.record(z.string(), z.any()).default({}),
})

export const RelationshipsOnlySchema = z.object({
  relationships: z.array(RelationshipSchema),
})

export const SummaryOnlySchema = z.object({
  summary: z.object({
    short: z.string(),
    key_points: z.array(z.string()),
  }),
  open_questions: z.array(z.string()).default([]),
})