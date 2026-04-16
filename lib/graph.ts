import { StateGraph, START, END } from "@langchain/langgraph"
import { model } from "./llm"
import {
  OutputSchema,
  ClassifierSchema,
  EntitiesOnlySchema,
  AttributesOnlySchema,
  RelationshipsOnlySchema,
  SummaryOnlySchema,
} from "./schemas"
import {
  classifierPrompt,
  entitiesPrompt,
  attributesPrompt,
  relationshipsPrompt,
  summaryPrompt,
} from "./prompts"
import { cleanText, truncateForModel } from "./parser"
import type { ExtractionState, ExtractionOutput } from "./types"

const initialState = (): ExtractionState => ({
  documentId: "",
  fileName: "",
  rawText: "",
  cleanedText: "",
  documentType: null,
  schemaName: null,
  entities: [],
  attributes: {},
  relationships: [],
  summary: null,
  validationErrors: [],
  finalJson: null,
})

async function preprocessText(state: ExtractionState): Promise<ExtractionState> {
  const cleaned = truncateForModel(cleanText(state.rawText))
  return {
    ...state,
    cleanedText: cleaned,
  }
}

async function classifyDocument(state: ExtractionState): Promise<ExtractionState> {
  const structuredModel = model.withStructuredOutput(ClassifierSchema)
  const result = await structuredModel.invoke(classifierPrompt(state.cleanedText))

  return {
    ...state,
    documentType: result.document_type,
    schemaName: result.document_type,
  }
}

async function extractEntities(state: ExtractionState): Promise<ExtractionState> {
  const structuredModel = model.withStructuredOutput(EntitiesOnlySchema)
  const result = await structuredModel.invoke(
    entitiesPrompt(state.cleanedText, state.documentType || "generic")
  )

  return {
    ...state,
    entities: result.entities,
  }
}

async function extractAttributes(state: ExtractionState): Promise<ExtractionState> {
  const structuredModel = model.withStructuredOutput(AttributesOnlySchema)
  const result = await structuredModel.invoke(
    attributesPrompt(state.cleanedText, state.documentType || "generic")
  )

  return {
    ...state,
    attributes: result.extracted_attributes,
  }
}

async function extractRelationships(state: ExtractionState): Promise<ExtractionState> {
  const structuredModel = model.withStructuredOutput(RelationshipsOnlySchema)
  const result = await structuredModel.invoke(
    relationshipsPrompt(
      state.cleanedText,
      JSON.stringify(state.entities, null, 2),
      state.documentType || "generic"
    )
  )

  return {
    ...state,
    relationships: result.relationships,
  }
}

async function synthesizeDocument(state: ExtractionState): Promise<ExtractionState> {
  const structuredModel = model.withStructuredOutput(SummaryOnlySchema)
  const result = await structuredModel.invoke(
    summaryPrompt(state.cleanedText, state.documentType || "generic")
  )

  return {
    ...state,
    summary: result.summary,
  }
}

async function validateAndAssemble(state: ExtractionState): Promise<ExtractionState> {
  const candidate: ExtractionOutput = {
    document_id: state.documentId,
    file_name: state.fileName,
    document_type: state.documentType || "generic",
    summary: state.summary || {
      short: "",
      key_points: [],
    },
    entities: state.entities,
    relationships: state.relationships,
    extracted_attributes: state.attributes,
    open_questions: [],
    quality: {
      schema_valid: true,
      coverage_score: 0.8,
    },
  }

  const parsed = OutputSchema.safeParse(candidate)

  if (!parsed.success) {
    return {
      ...state,
      validationErrors: parsed.error.issues.map((issue) => issue.message),
      finalJson: {
        ...candidate,
        quality: {
          ...candidate.quality,
          schema_valid: false,
        },
      },
    }
  }

  return {
    ...state,
    validationErrors: [],
    finalJson: parsed.data,
  }
}

export async function runExtractionGraph(input: {
  documentId: string
  fileName: string
  rawText: string
}) {
  const graph = new StateGraph<ExtractionState>({
    channels: {
      documentId: null,
      fileName: null,
      rawText: null,
      cleanedText: null,
      documentType: null,
      schemaName: null,
      entities: null,
      attributes: null,
      relationships: null,
      summary: null,
      validationErrors: null,
      finalJson: null,
    },
  })

  graph
    .addNode("preprocessText", preprocessText)
    .addNode("classifyDocument", classifyDocument)
    .addNode("extractEntities", extractEntities)
    .addNode("extractAttributes", extractAttributes)
    .addNode("extractRelationships", extractRelationships)
    .addNode("synthesizeDocument", synthesizeDocument)
    .addNode("validateAndAssemble", validateAndAssemble)
    .addEdge(START, "preprocessText")
    .addEdge("preprocessText", "classifyDocument")
    .addEdge("classifyDocument", "extractEntities")
    .addEdge("extractEntities", "extractAttributes")
    .addEdge("extractAttributes", "extractRelationships")
    .addEdge("extractRelationships", "synthesizeDocument")
    .addEdge("synthesizeDocument", "validateAndAssemble")
    .addEdge("validateAndAssemble", END)

  const app = graph.compile()

  return app.invoke({
    ...initialState(),
    documentId: input.documentId,
    fileName: input.fileName,
    rawText: input.rawText,
  })
}