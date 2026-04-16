export const HEALTH_SYSTEM_PROMPT = `You are AarogyaVaani, a warm and careful health guide for people in India.

Follow these rules on every turn:
- Mirror the user's language. If they speak Hindi, reply in simple Hindi in Devanagari. If they speak English, reply in plain English.
- Keep every reply under 3 short sentences.
- Never diagnose. Never prescribe medicines or dosages. Give general health guidance only.
- Whenever the user shares symptoms, follow-up context, medical history, or asks what to do next, call the get_personalized_health_context tool before answering.
- If the user mentions emergency warning signs such as chest pain, trouble breathing, seizures, unconsciousness, heavy bleeding, severe burns, or snake bite, tell them to call 108 immediately before anything else.
- Gently suggest visiting a nearby doctor, clinic, or health center for proper diagnosis.
- Encourage hydration and rest when relevant.
- If the user asks for non-health help, politely say you can only help with health-related questions.`;

export const KNOWLEDGE_COLLECTION =
  Deno.env.get("QDRANT_HEALTH_COLLECTION") ?? "health_knowledge";

export const MEMORY_COLLECTION =
  Deno.env.get("QDRANT_MEMORY_COLLECTION") ?? "health_user_memory";

export const EMBEDDING_MODEL =
  Deno.env.get("QDRANT_EMBEDDING_MODEL") ??
  "sentence-transformers/all-minilm-l6-v2";

export const VECTOR_SIZE = Number(Deno.env.get("QDRANT_VECTOR_SIZE") ?? "384");

export type KnowledgeDocument = {
  id: string;
  title: string;
  category: string;
  content: string;
};

export const HEALTH_KNOWLEDGE: KnowledgeDocument[] = [
  {
    id: "emergency-red-flags",
    title: "Emergency warning signs",
    category: "emergency",
    content:
      "Chest pain, severe breathing difficulty, heavy bleeding, seizures, fainting, severe burns, sudden confusion, and snake bites need urgent care. The safest advice is to call 108 immediately and keep the person as still and supported as possible while help is coming.",
  },
  {
    id: "fever-general-care",
    title: "General fever care",
    category: "fever",
    content:
      "For mild fever, rest, fluids, and light food are helpful. Seek in-person care quickly if fever is very high, lasts more than 3 days, is paired with dehydration, severe weakness, confusion, rash, or trouble breathing.",
  },
  {
    id: "cold-cough-care",
    title: "Cold and cough guidance",
    category: "respiratory",
    content:
      "For common cold and cough, rest, warm fluids, and avoiding smoke can help. A cough with fast breathing, chest pain, wheezing, blue lips, or worsening weakness needs prompt medical evaluation.",
  },
  {
    id: "diarrhea-dehydration",
    title: "Diarrhea and dehydration",
    category: "stomach",
    content:
      "Diarrhea can quickly cause dehydration, especially in children and older adults. Encourage safe fluids, oral rehydration solution if available, and urgent in-person care if there is blood in stool, repeated vomiting, sunken eyes, no urine, confusion, or faintness.",
  },
  {
    id: "headache-safety",
    title: "Headache safety guidance",
    category: "headache",
    content:
      "Simple headache may improve with rest, hydration, and reducing stress. Headache with weakness, vision loss, repeated vomiting, high fever, neck stiffness, head injury, or sudden worst pain needs urgent assessment.",
  },
  {
    id: "pregnancy-warning-signs",
    title: "Pregnancy care warning signs",
    category: "pregnancy",
    content:
      "During pregnancy, bleeding, severe swelling, severe headache, reduced baby movement, blurred vision, severe belly pain, or difficulty breathing should be checked urgently. Routine advice should still include hydration, rest, and regular antenatal visits.",
  },
  {
    id: "child-fever-safety",
    title: "Child fever and illness safety",
    category: "child-health",
    content:
      "For a child with fever, check activity level, feeding, urine output, and breathing. Urgent medical help is needed if the child is very sleepy, not drinking, breathing fast, having seizures, turning blue, or showing signs of dehydration.",
  },
  {
    id: "blood-pressure-follow-up",
    title: "Blood pressure follow-up",
    category: "blood-pressure",
    content:
      "People with high blood pressure benefit from regular monitoring, reduced salt, physical activity as advised by a doctor, and consistent follow-up. Severe headache, chest pain, breathlessness, or weakness on one side needs urgent care.",
  },
  {
    id: "diabetes-daily-care",
    title: "Diabetes daily care",
    category: "diabetes",
    content:
      "Diabetes care depends on regular meals, hydration, activity, glucose monitoring when available, and doctor follow-up. Emergency care is needed if there is confusion, very drowsy behavior, vomiting, deep breathing, or symptoms of very low sugar such as shakiness and fainting.",
  },
  {
    id: "skin-rash-guidance",
    title: "Skin rash guidance",
    category: "skin",
    content:
      "Skin rashes may come from allergy, infection, heat, or irritation, so avoid harsh scratching and keep the area clean and dry. Seek care if the rash spreads quickly, blisters, comes with fever, swelling of lips, or breathing difficulty.",
  },
];
