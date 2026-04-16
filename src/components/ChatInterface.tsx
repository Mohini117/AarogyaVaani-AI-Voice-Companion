import { useState, useRef, useEffect, useCallback } from "react";
import { Send, Mic, MicOff, Volume2, VolumeX, Loader2 } from "lucide-react";
import { streamHealthChat, type Msg } from "@/lib/healthChat";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import QuickSymptoms from "./QuickSymptoms";
import LanguageToggle from "./LanguageToggle";

const ChatInterface = () => {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lang, setLang] = useState<"hi-IN" | "en-IN">("hi-IN");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { isListening, transcript, startListening, stopListening, isSupported: micSupported } = useSpeechRecognition();
  const { speak, stop: stopSpeech, isSupported: ttsSupported } = useTextToSpeech();

  // When transcript comes in from speech, set it as input
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;
      const userMsg: Msg = { role: "user", content: text.trim() };
      const allMessages = [...messages, userMsg];
      setMessages(allMessages);
      setInput("");
      setIsLoading(true);

      let assistantContent = "";

      await streamHealthChat({
        messages: allMessages,
        onDelta: (chunk) => {
          assistantContent += chunk;
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (last?.role === "assistant") {
              return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantContent } : m));
            }
            return [...prev, { role: "assistant", content: assistantContent }];
          });
        },
        onDone: () => {
          setIsLoading(false);
          if (autoSpeak && ttsSupported && assistantContent) {
            speak(assistantContent, lang);
          }
        },
        onError: (err) => {
          setIsLoading(false);
          setMessages((prev) => [...prev, { role: "assistant", content: `⚠️ ${err}` }]);
        },
      });
    },
    [messages, isLoading, autoSpeak, ttsSupported, speak, lang]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const toggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeech();
      startListening(lang);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-57px)] max-w-3xl flex-col">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <LanguageToggle lang={lang} onChange={setLang} />
        <button
          onClick={() => { setAutoSpeak(!autoSpeak); if (autoSpeak) stopSpeech(); }}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary"
        >
          {autoSpeak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          {autoSpeak ? "Sound On" : "Sound Off"}
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center gap-6 pt-8">
            <div className="text-center">
              <h2 className="mb-2 text-xl font-bold text-foreground">
                {lang === "hi-IN" ? "नमस्ते! मैं आपकी स्वास्थ्य सहायक हूँ" : "Hello! I'm your health guide"}
              </h2>
              <p className="text-muted-foreground">
                {lang === "hi-IN"
                  ? "अपनी तकलीफ बताएं या नीचे दिए बटन दबाएं"
                  : "Describe how you feel, or tap a button below"}
              </p>
            </div>
            <QuickSymptoms onSelect={sendMessage} disabled={isLoading} />
          </div>
        )}

        <div className="space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl bg-secondary px-4 py-3 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                {lang === "hi-IN" ? "सोच रहा हूँ..." : "Thinking..."}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border/50 bg-card/80 px-4 py-3 backdrop-blur-sm">
        {messages.length > 0 && (
          <div className="mb-3">
            <QuickSymptoms onSelect={sendMessage} disabled={isLoading} />
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          {micSupported && (
            <button
              type="button"
              onClick={toggleMic}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all ${
                isListening
                  ? "animate-pulse-mic bg-destructive text-destructive-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          )}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === "hi-IN" ? "अपनी तकलीफ बताएं..." : "Describe how you feel..."}
            className="h-12 flex-1 rounded-xl border border-border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
