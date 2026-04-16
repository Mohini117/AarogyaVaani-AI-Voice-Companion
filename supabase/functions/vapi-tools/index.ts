import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import {
  buildGroundingNote,
  rememberConversationTurn,
  searchKnowledge,
  searchMemory,
} from "../_shared/qdrant.ts";

const TRUSTED_MEDICAL_HOSTS = [
  "who.int",
  "www.who.int",
  "cdc.gov",
  "www.cdc.gov",
  "nih.gov",
  "www.nih.gov",
  "medlineplus.gov",
  "www.medlineplus.gov",
  "fda.gov",
  "www.fda.gov",
  "nhs.uk",
  "www.nhs.uk",
  "mohfw.gov.in",
  "www.mohfw.gov.in",
  "ncdc.mohfw.gov.in",
  "icmr.gov.in",
  "www.icmr.gov.in",
  "mayoclinic.org",
  "www.mayoclinic.org",
];

type ToolCall = {
  id?: string;
  function?: {
    name?: string;
    arguments?: string | Record<string, unknown>;
  };
  toolCall?: {
    id?: string;
    function?: {
      name?: string;
      arguments?: string | Record<string, unknown>;
    };
  };
};

function getMessage(body: any) {
  return body?.message ?? body;
}

function parseArguments(toolCall: ToolCall) {
  const rawArgs =
    toolCall.function?.arguments ?? toolCall.toolCall?.function?.arguments ?? {};

  if (typeof rawArgs === "string") {
    try {
      return JSON.parse(rawArgs);
    } catch {
      return {};
    }
  }

  return rawArgs ?? {};
}

function getFunctionName(toolCall: ToolCall) {
  return toolCall.function?.name ?? toolCall.toolCall?.function?.name ?? "";
}

function getToolCallId(toolCall: ToolCall) {
  return toolCall.id ?? toolCall.toolCall?.id ?? crypto.randomUUID();
}

function getProfileId(message: any) {
  const variableValues =
    message?.call?.assistantOverrides?.variableValues ??
    message?.call?.artifact?.variableValues ??
    message?.assistantOverrides?.variableValues ??
    {};

  return (
    variableValues?.profileId ??
    message?.call?.id ??
    message?.chat?.id ??
    crypto.randomUUID()
  );
}

function isTrustedMedicalSource(url: string) {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return TRUSTED_MEDICAL_HOSTS.some(
      (trustedHost) =>
        hostname === trustedHost || hostname.endsWith(`.${trustedHost}`),
    );
  } catch {
    return false;
  }
}

async function searchLatestMedicalGuidance(input: {
  question: string;
  language?: string;
  focus?: string;
}) {
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return {
      result:
        "Live web verification is not configured. Do not make current or time-sensitive claims. Give cautious general guidance only and advise the user to confirm with a qualified clinician.",
      metadata: {
        liveSearchAvailable: false,
      },
    };
  }

  const model = Deno.env.get("GEMINI_SEARCH_MODEL") ?? "gemini-2.5-flash";
  const prompt = [
    "You are preparing evidence-based health guidance for a voice assistant in India.",
    `User language: ${input.language ?? "auto-detect"}`,
    `Question: ${input.question}`,
    input.focus ? `Focus: ${input.focus}` : "",
    "Instructions:",
    "- Use current web information only when grounded by Google Search.",
    "- Prefer official or high-authority medical and public health sources such as WHO, CDC, NIH, MedlinePlus, FDA, NHS, India's MoHFW, NCDC, and ICMR.",
    "- Never diagnose and never prescribe drug dosages.",
    "- Include practical facts that users often miss.",
    "- Include emergency red flags when relevant.",
    "- Keep the summary compact and safe for a health assistant.",
    "Return plain text with these headings:",
    "Summary:",
    "Often missed:",
    "Red flags:",
    "Confidence:",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        tools: [
          {
            google_search: {},
          },
        ],
        generationConfig: {
          temperature: 0.2,
        },
      }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini grounded search failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const candidate = data.candidates?.[0] ?? {};
  const parts = candidate.content?.parts ?? [];
  const text = parts
    .map((part: { text?: string }) => part.text ?? "")
    .join("")
    .trim();

  const groundingChunks = candidate.groundingMetadata?.groundingChunks ?? [];
  const trustedSources = groundingChunks
    .map((chunk: any) => ({
      title: String(chunk?.web?.title ?? "").trim(),
      uri: String(chunk?.web?.uri ?? "").trim(),
    }))
    .filter((source: { uri: string }) => source.uri && isTrustedMedicalSource(source.uri))
    .filter(
      (source: { uri: string }, index: number, array: { uri: string }[]) =>
        array.findIndex((candidateSource) => candidateSource.uri === source.uri) ===
        index,
    )
    .slice(0, 4);

  if (!text || trustedSources.length === 0) {
    return {
      result:
        "Current trusted web guidance could not be verified from official medical or public health sources. Do not provide time-sensitive claims. Give cautious general guidance only and advise the user to confirm with a doctor or public health authority.",
      metadata: {
        groundedSearchUsed: true,
        trustedSourceCount: trustedSources.length,
      },
    };
  }

  const sourceSummary = trustedSources
    .map(
      (source: { title: string; uri: string }, index: number) =>
        `${index + 1}. ${source.title || source.uri} - ${source.uri}`,
    )
    .join("\n");

  return {
    result: `${text}\n\nTrusted sources:\n${sourceSummary}`,
    metadata: {
      groundedSearchUsed: true,
      trustedSourceCount: trustedSources.length,
    },
  };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const message = getMessage(body);

    if (message?.type !== "tool-calls") {
      return jsonResponse({ error: "Expected a tool-calls payload." }, 400);
    }

    const toolCalls: ToolCall[] =
      message.toolCallList ??
      message.toolWithToolCallList ??
      [];

    const profileId = getProfileId(message);

    const results = await Promise.all(
      toolCalls.map(async (toolCall) => {
        const name = getFunctionName(toolCall);
        const toolCallId = getToolCallId(toolCall);
        const args = parseArguments(toolCall);
        const question = String(args.question ?? "").trim();
        const language = args.language ? String(args.language) : undefined;
        const focus = args.focus ? String(args.focus) : undefined;

        if (
          name !== "get_personalized_health_context" &&
          name !== "search_latest_medical_guidance"
        ) {
          return {
            name,
            toolCallId,
            error: `Unsupported tool: ${name}`,
          };
        }

        if (!question) {
          return {
            name,
            toolCallId,
            error: "question is required",
          };
        }

        if (name === "get_personalized_health_context") {
          const [memoryHits, knowledgeHits] = await Promise.all([
            searchMemory(profileId, question),
            searchKnowledge(question),
          ]);

          await rememberConversationTurn({
            profileId,
            question,
            language,
            focus,
          });

          return {
            name,
            toolCallId,
            result: buildGroundingNote({
              question,
              memoryHits,
              knowledgeHits,
            }),
            metadata: {
              profileId,
              memoryMatches: memoryHits.length,
              knowledgeMatches: knowledgeHits.length,
            },
          };
        }

        const latestGuidance = await searchLatestMedicalGuidance({
          question,
          language,
          focus,
        });

        return {
          name,
          toolCallId,
          result: latestGuidance.result,
          metadata: latestGuidance.metadata,
        };
      }),
    );

    return jsonResponse({ results });
  } catch (error) {
    console.error("vapi-tools error:", error);

    return jsonResponse(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      500,
    );
  }
});
