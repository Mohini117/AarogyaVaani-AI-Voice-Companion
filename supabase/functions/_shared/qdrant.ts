import { QdrantClient } from "npm:@qdrant/js-client-rest@1.17.0";

import {
  EMBEDDING_MODEL,
  KNOWLEDGE_COLLECTION,
  MEMORY_COLLECTION,
  VECTOR_SIZE,
  type KnowledgeDocument,
} from "./health-config.ts";

type SearchHit = {
  id: string;
  score: number;
  title: string;
  content: string;
  category?: string;
  createdAt?: string;
};

function requireEnv(name: string) {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(`${name} is not configured`);
  }
  return value;
}

const qdrant = new QdrantClient({
  url: requireEnv("QDRANT_URL"),
  apiKey: Deno.env.get("QDRANT_API_KEY"),
  checkCompatibility: false,
});

export function getQdrantClient() {
  return qdrant;
}

export async function ensureCollection(name: string) {
  try {
    await qdrant.getCollection(name);
  } catch {
    await qdrant.createCollection(name, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine",
      },
    });
  }
}

export async function ensureMemoryCollection() {
  await ensureCollection(MEMORY_COLLECTION);

  try {
    await qdrant.createPayloadIndex(MEMORY_COLLECTION, {
      wait: true,
      field_name: "profileId",
      field_schema: "keyword",
    });
  } catch {
    // Index may already exist.
  }
}

function inferenceDocument(text: string) {
  return {
    text: text.replace(/\s+/g, " ").trim(),
    model: EMBEDDING_MODEL,
  };
}

export async function seedKnowledgeBase(documents: KnowledgeDocument[]) {
  await ensureCollection(KNOWLEDGE_COLLECTION);

  const points = documents.map((document) => ({
      id: document.id,
      vector: inferenceDocument(document.content),
      payload: {
        title: document.title,
        category: document.category,
        content: document.content,
        source: "curated-health-playbook",
      },
    }));

  await qdrant.upsert(KNOWLEDGE_COLLECTION, {
    wait: true,
    points,
  });

  await ensureMemoryCollection();

  return {
    knowledgeDocuments: documents.length,
    collections: [KNOWLEDGE_COLLECTION, MEMORY_COLLECTION],
  };
}

function normalizeHit(point: any): SearchHit {
  const payload = point.payload ?? {};

  return {
    id: String(point.id),
    score: Number(point.score ?? 0),
    title: String(payload.title ?? payload.category ?? "Context"),
    content: String(payload.content ?? payload.text ?? ""),
    category: payload.category ? String(payload.category) : undefined,
    createdAt: payload.createdAt ? String(payload.createdAt) : undefined,
  };
}

export async function searchKnowledge(query: string, limit = 4) {
  await ensureCollection(KNOWLEDGE_COLLECTION);

  const hits = await qdrant.search(KNOWLEDGE_COLLECTION, {
    vector: inferenceDocument(query),
    limit,
    with_payload: true,
  });

  return hits.map(normalizeHit);
}

export async function rememberConversationTurn(input: {
  profileId: string;
  question: string;
  language?: string;
  focus?: string;
}) {
  await ensureMemoryCollection();

  const summary = [input.focus, input.question].filter(Boolean).join(". ");

  await qdrant.upsert(MEMORY_COLLECTION, {
    wait: true,
    points: [
      {
        id: crypto.randomUUID(),
        vector: inferenceDocument(summary),
        payload: {
          profileId: input.profileId,
          language: input.language ?? "unknown",
          content: input.question,
          focus: input.focus ?? "",
          createdAt: new Date().toISOString(),
        },
      },
    ],
  });
}

export async function searchMemory(profileId: string, query: string, limit = 3) {
  await ensureMemoryCollection();

  const hits = await qdrant.search(MEMORY_COLLECTION, {
    vector: inferenceDocument(query),
    limit,
    with_payload: true,
    filter: {
      must: [
        {
          key: "profileId",
          match: {
            value: profileId,
          },
        },
      ],
    },
  });

  return hits.map(normalizeHit);
}

export function buildGroundingNote(input: {
  question: string;
  memoryHits: SearchHit[];
  knowledgeHits: SearchHit[];
}) {
  const memorySection = input.memoryHits.length
    ? input.memoryHits
        .map((hit, index) => `${index + 1}. ${hit.content}`)
        .join("\n")
    : "No prior user context found.";

  const knowledgeSection = input.knowledgeHits.length
    ? input.knowledgeHits
        .map((hit, index) => `${index + 1}. ${hit.title}: ${hit.content}`)
        .join("\n")
    : "No matching health guidance found.";

  return [
    `Latest user concern: ${input.question}`,
    `Relevant prior context:\n${memorySection}`,
    `Relevant curated health guidance:\n${knowledgeSection}`,
    "Use this context for a brief, careful answer. Give general guidance only, do not diagnose, and escalate emergencies to 108 immediately.",
  ].join("\n\n");
}
