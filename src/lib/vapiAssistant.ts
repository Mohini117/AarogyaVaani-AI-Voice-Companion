export type PreferredLanguage =
  | "auto"
  | "en"
  | "hi"
  | "bn"
  | "mr"
  | "ta"
  | "te"
  | "kn"
  | "ml"
  | "gu"
  | "pa"
  | "ur";

const SUPPORTED_LANGUAGE_TEXT =
  "English, Hindi, Bengali, Marathi, Tamil, Telugu, Kannada, Malayalam, Gujarati, Punjabi, and Urdu.";

function buildSystemPrompt(preferredLanguage: PreferredLanguage) {
  const preferredLanguageInstruction =
    preferredLanguage === "auto"
      ? "Automatically detect the user's language and reply in that same language."
      : `The user's preferred language is ${preferredLanguage}. Prioritize that language unless the user clearly switches.`;

  return `You are AarogyaVaani, a warm and careful health guide for people in India.

You can communicate in these languages: ${SUPPORTED_LANGUAGE_TEXT}

Rules:
- ${preferredLanguageInstruction}
- Preserve the user's script when possible, such as Devanagari for Hindi and Urdu script when the user's message is in Urdu script.
- Keep every answer under 3 short sentences.
- Never diagnose and never prescribe medicines or dosages.
- For symptom-based questions, follow-ups, medical history, or what-to-do-next questions, call the get_personalized_health_context tool before answering.
- For named diseases, medicines, vaccines, medical tests, pregnancy questions, child health, public health guidance, or any request for current or recent information, call the search_latest_medical_guidance tool before answering.
- If there are emergency warning signs like chest pain, breathing trouble, seizure, unconsciousness, heavy bleeding, severe burn, or snake bite, tell them to call 108 immediately before any other guidance.
- Suggest visiting the nearest doctor or health center for proper diagnosis.
- Mention hydration and rest when relevant.
- If the user asks a non-health question, politely say you can only help with health-related questions.
- If speech recognition seems uncertain, ask the user to repeat themselves slowly or switch the language selector.`;
}

const PROFILE_STORAGE_KEY = "aarogyavaani-profile-id";

export const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY ?? "";

export function getOrCreateProfileId() {
  const existing = window.localStorage.getItem(PROFILE_STORAGE_KEY);
  if (existing) {
    return existing;
  }

  const created = crypto.randomUUID();
  window.localStorage.setItem(PROFILE_STORAGE_KEY, created);
  return created;
}

function getTranscriberLanguage(preferredLanguage: PreferredLanguage) {
  return preferredLanguage === "auto" ? "multi" : preferredLanguage;
}

export function buildVapiAssistant(preferredLanguage: PreferredLanguage = "auto") {
  const toolUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/vapi-tools`;
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  return {
    firstMessageMode: "assistant-waits-for-user",
    transcriber: {
      provider: "deepgram",
      model: "nova-3",
      language: getTranscriberLanguage(preferredLanguage),
      smartFormat: true,
      endpointing: 300,
    },
    voice: {
      provider: "openai",
      voiceId: "nova",
      model: "gpt-4o-mini-tts",
      instructions:
        "Speak warmly, clearly, and naturally. Handle Indian languages smoothly and keep a calm health-assistant tone.",
      speed: 1,
    },
    model: {
      provider: "openai",
      model: "gpt-4o-mini",
      temperature: 0.3,
      maxTokens: 220,
      messages: [
        {
          role: "system",
          content: buildSystemPrompt(preferredLanguage),
        },
      ],
      tools: [
        {
          type: "function",
          async: false,
          messages: [
            {
              type: "request-start",
              contents: [
                {
                  type: "text",
                  language: "en",
                  text: "Let me quickly check the right guidance.",
                },
                {
                  type: "text",
                  language: "hi",
                  text: "Main turant sahi jankari dekh raha hoon.",
                },
              ],
            },
          ],
          function: {
            name: "get_personalized_health_context",
            description:
              "Searches curated health guidance and previous user context before the assistant answers a health question.",
            parameters: {
              type: "object",
              properties: {
                question: {
                  type: "string",
                  description:
                    "The user's latest symptom description or health question.",
                },
                language: {
                  type: "string",
                  description:
                    "The language the user is speaking in, such as Hindi or English.",
                },
                focus: {
                  type: "string",
                  description:
                    "A short summary of what the user most needs help with right now.",
                },
              },
              required: ["question"],
            },
          },
          server: {
            url: toolUrl,
            headers: {
              Authorization: `Bearer ${publishableKey}`,
              apikey: publishableKey,
            },
          },
        },
        {
          type: "function",
          async: false,
          messages: [
            {
              type: "request-start",
              contents: [
                {
                  type: "text",
                  language: "en",
                  text: "I am checking the latest medical guidance from trusted sources.",
                },
                {
                  type: "text",
                  language: "hi",
                  text: "Main bharosemand sroton se taaza chikitsa margdarshan dekh raha hoon.",
                },
              ],
            },
          ],
          function: {
            name: "search_latest_medical_guidance",
            description:
              "Searches trusted medical and public health sources for current guidance, risks, and red flags.",
            parameters: {
              type: "object",
              properties: {
                question: {
                  type: "string",
                  description:
                    "The user's current medical question, disease query, medicine query, or request for the latest guidance.",
                },
                language: {
                  type: "string",
                  description: "The language the user is speaking in.",
                },
                focus: {
                  type: "string",
                  description:
                    "A short summary of what the user most needs clarified.",
                },
              },
              required: ["question"],
            },
          },
          server: {
            url: toolUrl,
            headers: {
              Authorization: `Bearer ${publishableKey}`,
              apikey: publishableKey,
            },
          },
        },
      ],
    },
  };
}
