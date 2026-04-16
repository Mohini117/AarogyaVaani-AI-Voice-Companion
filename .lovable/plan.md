

## Plan: Build a Functional AarogyaVaani App

### Summary
Transform the current static landing page into a **working voice-first health assistant** with a modern, professional UI. Remove ghibli-style images. Add a real AI-powered health chat interface (text + simulated voice) that anyone can use -- literate or illiterate.

### Architecture

```text
┌─────────────────────────────────────┐
│           React Frontend            │
│                                     │
│  Landing Page  ←→  Health Assistant │
│  (modern UI)       (chat + voice)   │
│                                     │
│  Uses Lovable AI Gateway via        │
│  Supabase Edge Function             │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  Supabase Edge Function: /health-ai │
│  - System prompt: Hindi/English     │
│  - Health-focused, grounded         │
│  - RAG-style constrained responses  │
│  - Streaming SSE                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  Lovable AI Gateway (Gemini)        │
│  google/gemini-3-flash-preview      │
└─────────────────────────────────────┘
```

### What Changes

**1. Complete UI Redesign -- Professional Modern Style**
- Remove all ghibli/watercolor images from `src/assets/`
- New clean, icon-driven design using Lucide icons + gradient backgrounds
- Update color scheme to a more modern medical/health palette (clean whites, calming blues/greens)
- Replace serif Playfair Display with a clean sans-serif (Inter or keep DM Sans for everything)
- Mobile-first responsive design

**2. New Pages & Components**
- **Landing Page** (`/`): Clean hero with big CTA "Start Health Chat" / "स्वास्थ्य सहायता शुरू करें", benefits section (icon cards, no technical jargon), simple "How it works" with 3 steps, testimonial-style trust section
- **Health Assistant Page** (`/assistant`): Full-screen chat interface with large text, big buttons, language toggle (Hindi/English), voice input button (Web Speech API for speech-to-text), AI responses with text-to-speech playback (Web Speech Synthesis API), pre-built quick symptom buttons ("Fever / बुखार", "Headache / सिर दर्द", etc.)

**3. Backend -- Supabase Edge Function**
- `supabase/functions/health-ai/index.ts`: Streaming edge function calling Lovable AI Gateway
- System prompt constraining AI to: act as a warm health guide, respond in user's language (Hindi/English), max 3 sentences, never diagnose, always suggest seeing a doctor for serious symptoms, escalate emergencies to 108
- Enable Lovable Cloud for `LOVABLE_API_KEY`

**4. Voice Features (Browser APIs -- No external dependencies)**
- **Speech-to-Text**: Web Speech Recognition API -- user taps mic, speaks in Hindi/English, text appears
- **Text-to-Speech**: Web Speech Synthesis API -- AI responses are spoken aloud automatically
- Language detection based on user's speech or manual toggle

**5. Key UI Principles for Accessibility**
- Large touch targets (min 48px)
- High contrast text
- Bilingual labels everywhere (Hindi + English)
- Quick-action symptom chips so illiterate users can tap icons
- Minimal text, maximum visual cues
- Animated pulse on mic button to indicate "speak now"

### Files to Create/Modify

| File | Action |
|------|--------|
| `src/index.css` | Update color palette to modern medical theme |
| `tailwind.config.ts` | Update fonts, remove serif |
| `src/pages/Index.tsx` | Complete redesign -- clean modern landing |
| `src/pages/Assistant.tsx` | New -- full chat/voice health assistant |
| `src/components/Navbar.tsx` | Modernize, bilingual nav |
| `src/components/HeroSection.tsx` | Rewrite -- icon-based, no images |
| `src/components/HowItWorks.tsx` | Simplify for non-technical users |
| `src/components/Benefits.tsx` | New -- replace Architecture/Philosophy |
| `src/components/Footer.tsx` | Update |
| `src/components/ChatInterface.tsx` | New -- message bubbles, input, mic |
| `src/components/VoiceButton.tsx` | New -- animated mic with speech recognition |
| `src/components/LanguageToggle.tsx` | New -- Hindi/English switch |
| `src/components/QuickSymptoms.tsx` | New -- tap-to-send symptom chips |
| `src/hooks/useSpeechRecognition.ts` | New -- Web Speech API hook |
| `src/hooks/useTextToSpeech.ts` | New -- Speech Synthesis hook |
| `src/lib/healthChat.ts` | New -- streaming client for edge function |
| `supabase/functions/health-ai/index.ts` | New -- AI edge function |
| `src/App.tsx` | Add `/assistant` route |
| Delete `src/components/Architecture.tsx` | Remove technical section |
| Delete `src/components/Philosophy.tsx` | Remove technical section |
| Delete ghibli images from `src/assets/` | Clean up |

### Technical Details

- **AI Model**: `google/gemini-3-flash-preview` via Lovable AI Gateway
- **System Prompt**: Constrained health guide persona -- max 3 sentences, plain language, bilingual, always recommends doctor for serious cases, 108 for emergencies
- **Streaming**: SSE token-by-token rendering for fast perceived response
- **Voice I/O**: Browser-native Web Speech API (no dependencies) -- works on Chrome/Edge/Android browsers
- **Fallback**: Text input always available if voice isn't supported

