import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { HEALTH_KNOWLEDGE } from "../_shared/health-config.ts";
import { seedKnowledgeBase } from "../_shared/qdrant.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Use POST to seed Qdrant." }, 405);
  }

  try {
    const result = await seedKnowledgeBase(HEALTH_KNOWLEDGE);
    return jsonResponse({
      ok: true,
      ...result,
    });
  } catch (error) {
    console.error("qdrant-seed error:", error);

    return jsonResponse(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      500,
    );
  }
});
