import { useCallback, useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";
import { Loader2, Mic, MicOff, PhoneOff, Send, Waves } from "lucide-react";

import QuickSymptoms from "./QuickSymptoms";
import {
  buildVapiAssistant,
  getOrCreateProfileId,
  type PreferredLanguage,
  VAPI_PUBLIC_KEY,
} from "@/lib/vapiAssistant";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function normalizeConversationMessages(messages: any[] | undefined): ChatMessage[] {
  if (!messages) {
    return [];
  }

  return messages
    .flatMap((message) => {
      const role = String(message?.role ?? "").toLowerCase();
      const content = String(message?.message ?? "").trim();

      if (!content) {
        return [];
      }

      if (role === "user") {
        return [{ role: "user" as const, content }];
      }

      if (role === "assistant" || role === "bot") {
        return [{ role: "assistant" as const, content }];
      }

      return [];
    });
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    const maybeError = error as {
      error?: { message?: string };
      message?: string;
    };

    return maybeError.error?.message ?? maybeError.message ?? "Unknown error";
  }

  return "Unknown error";
}

const languageOptions: { value: PreferredLanguage; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
  { value: "bn", label: "Bengali" },
  { value: "mr", label: "Marathi" },
  { value: "ta", label: "Tamil" },
  { value: "te", label: "Telugu" },
  { value: "kn", label: "Kannada" },
  { value: "ml", label: "Malayalam" },
  { value: "gu", label: "Gujarati" },
  { value: "pa", label: "Punjabi" },
  { value: "ur", label: "Urdu" },
];

const ChatInterface = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [preferredLanguage, setPreferredLanguage] =
    useState<PreferredLanguage>("auto");
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [statusText, setStatusText] = useState("Ready to start");
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const vapiRef = useRef<Vapi | null>(null);
  const profileIdRef = useRef("");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    profileIdRef.current = getOrCreateProfileId();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    if (!VAPI_PUBLIC_KEY) {
      setError("Add VITE_VAPI_PUBLIC_KEY to .env to enable Vapi voice sessions.");
      return;
    }

    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    const handleCallStart = () => {
      setIsConnecting(false);
      setIsSessionActive(true);
      setStatusText("Voice session live");
      setError("");
    };

    const handleCallEnd = () => {
      setIsConnecting(false);
      setIsSessionActive(false);
      setIsAssistantSpeaking(false);
      setIsUserSpeaking(false);
      setStatusText("Session ended");
    };

    const handleError = (nextError: unknown) => {
      setIsConnecting(false);
      setStatusText("Session error");
      setError(getErrorMessage(nextError));
    };

    const handleMessage = (message: any) => {
      if (!message?.type) {
        return;
      }

      if (message.type === "speech-update") {
        if (message.role === "assistant") {
          const speaking = message.status === "started";
          setIsAssistantSpeaking(speaking);
          if (speaking) {
            setStatusText("Assistant speaking");
          } else {
            setStatusText("Listening");
          }
        }

        if (message.role === "user") {
          const speaking = message.status === "started";
          setIsUserSpeaking(speaking);
          if (speaking) {
            setStatusText("You are speaking");
          } else {
            setStatusText("Processing");
          }
        }

        return;
      }

      if (message.type === "status-update" && message.status === "ended") {
        handleCallEnd();
        return;
      }

      if (message.type === "language-change-detected") {
        const nextLanguage = String(message.language ?? "").trim();
        if (nextLanguage) {
          setStatusText(`Detected language: ${nextLanguage}`);
        }
        return;
      }

      if (message.type === "conversation-update") {
        const nextMessages = normalizeConversationMessages(message.messages);
        if (nextMessages.length > 0) {
          setMessages(nextMessages);
        }
        return;
      }
    };

    vapi.on("call-start", handleCallStart);
    vapi.on("call-end", handleCallEnd);
    vapi.on("error", handleError);
    vapi.on("message", handleMessage);

    return () => {
      vapi.off("call-start", handleCallStart);
      vapi.off("call-end", handleCallEnd);
      vapi.off("error", handleError);
      vapi.off("message", handleMessage);
      vapi.stop().catch(() => undefined);
      vapiRef.current = null;
    };
  }, []);

  const ensureSession = useCallback(async () => {
    if (!VAPI_PUBLIC_KEY) {
      setError("Add VITE_VAPI_PUBLIC_KEY to .env to enable Vapi voice sessions.");
      return false;
    }

    if (isSessionActive || isConnecting) {
      return true;
    }

    const vapi = vapiRef.current;
    if (!vapi) {
      setError("Vapi client failed to initialize.");
      return false;
    }

    try {
      setError("");
      setIsConnecting(true);
      setStatusText("Connecting to Vapi");
      await vapi.start(buildVapiAssistant(preferredLanguage), {
        variableValues: {
          profileId: profileIdRef.current || getOrCreateProfileId(),
          preferredLanguage,
        },
      });
      return true;
    } catch (nextError) {
      setIsConnecting(false);
      setStatusText("Unable to connect");
      setError(getErrorMessage(nextError));
      return false;
    }
  }, [isConnecting, isSessionActive, preferredLanguage]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) {
        return;
      }

      const ready = await ensureSession();
      if (!ready || !vapiRef.current) {
        return;
      }

      setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
      setInput("");
      setStatusText("Processing");

      vapiRef.current.send({
        type: "add-message",
        message: {
          role: "user",
          content: trimmed,
        },
        triggerResponseEnabled: true,
      });
    },
    [ensureSession],
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await sendMessage(input);
  };

  const toggleSession = async () => {
    if (isSessionActive && vapiRef.current) {
      await vapiRef.current.stop();
      return;
    }

    await ensureSession();
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-57px)] max-w-4xl flex-col">
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-foreground">Vapi voice assistant</p>
          <p className="text-sm text-muted-foreground">
            {statusText}
            {isConnecting && " ..."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Language</span>
            <select
              value={preferredLanguage}
              onChange={(event) => setPreferredLanguage(event.target.value as PreferredLanguage)}
              disabled={isConnecting || isSessionActive}
              className="rounded-md border border-border bg-background px-2 py-1.5 text-sm text-foreground"
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleSession}
            disabled={isConnecting || !VAPI_PUBLIC_KEY}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isSessionActive
                ? "bg-destructive text-destructive-foreground hover:opacity-90"
                : "bg-primary text-primary-foreground hover:opacity-90"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {isSessionActive ? <PhoneOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {isSessionActive ? "End session" : "Start session"}
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center gap-6 pt-8">
            <div className="max-w-2xl text-center">
              <h2 className="mb-2 text-xl font-bold text-foreground">
                Voice-first health support in Hindi or English
              </h2>
              <p className="text-muted-foreground">
                Start a Vapi session, speak naturally, or type a symptom below. Qdrant
                keeps the answers grounded in curated health guidance and your prior
                conversation context.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2">
                {isUserSpeaking ? <Waves className="h-4 w-4 text-primary" /> : <Mic className="h-4 w-4" />}
                {isUserSpeaking ? "Listening to you" : "Mic idle"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2">
                {isAssistantSpeaking ? (
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                ) : (
                  <MicOff className="h-4 w-4" />
                )}
                {isAssistantSpeaking ? "Assistant speaking" : "Assistant waiting"}
              </span>
            </div>

            <QuickSymptoms
              onSelect={(text) => {
                void sendMessage(text);
              }}
              disabled={isConnecting}
            />
          </div>
        )}

        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-md px-4 py-3 text-[15px] leading-relaxed ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border/50 bg-card/80 px-4 py-3 backdrop-blur-sm">
        {messages.length > 0 && (
          <div className="mb-3">
            <QuickSymptoms
              onSelect={(text) => {
                void sendMessage(text);
              }}
              disabled={isConnecting}
            />
          </div>
        )}

        {error && (
          <div className="mb-3 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Describe your symptom or ask a health question..."
            className="h-12 flex-1 rounded-md border border-border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            disabled={isConnecting}
          />

          <button
            type="submit"
            disabled={!input.trim() || isConnecting}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isConnecting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
