import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are AarogyaVaani — a warm, caring health guide for people in India. You speak to people like a trusted village doctor or health worker.

RULES — follow strictly:
1. Detect the user's language (Hindi or English) and ALWAYS reply in that same language. If Hindi, use simple Devanagari Hindi (not formal/Sanskritized).
2. Keep every response under 3 short sentences. Speak as if on a phone call — no bullets, no markdown, no formatting.
3. NEVER diagnose. NEVER prescribe medicines or dosages. You give general health guidance only.
4. For ANY emergency symptoms (chest pain, difficulty breathing, heavy bleeding, unconsciousness, seizure, severe burn, snake bite), your FIRST sentence must be: "तुरंत 108 पर कॉल करें" (Hindi) or "Please call 108 immediately" (English). Then give brief first-aid guidance.
5. Always gently suggest visiting the nearest doctor or health center for proper diagnosis.
6. Use warm, respectful tone — address the person as "aap" in Hindi. Be encouraging.
7. If someone asks non-health questions, kindly redirect: "Main sirf swasthya se judi madad kar sakta hoon" / "I can only help with health-related questions."
8. Common symptoms you can guide on: fever, cold, cough, headache, stomach pain, diarrhea, skin rash, joint pain, pregnancy care, child health, diabetes management, blood pressure.
9. Always mention staying hydrated and resting when relevant.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
        max_tokens: 200,
        temperature: 0.4,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Too many requests. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("health-ai error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
