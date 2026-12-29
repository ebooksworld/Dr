import { useEffect, useRef, useState } from 'react';
import { MessageSquareText, X, Send, ExternalLink, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: string;
  reference?: { title: string; url: string } | null;
}

export function VirtualAssistant() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: t.assistant.welcome,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ id: 'welcome', role: 'assistant', content: t.assistant.welcome }]
        : prev
    );
  }, [lang, t.assistant.welcome]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory
            .filter((m) => m.id !== 'welcome')
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        source?: string;
        reference?: { title: string; url: string } | null;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            'Service momentanément indisponible. Appelez le +212 5 22 56 20 13.'
        );
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply as string,
            source: data.source,
            reference: data.reference ?? null,
          },
        ]);
      }
    } catch {
      setErrorMsg(
        lang === 'ar'
          ? 'تعذر الاتصال بالمساعد حالياً. يرجى الاتصال بالعيادة على +212 5 22 56 20 13.'
          : lang === 'en'
          ? 'Unable to reach the assistant right now. Please call +212 5 22 56 20 13.'
          : 'Impossible de joindre l’assistant pour le moment. Appelez le +212 5 22 56 20 13.'
      );
    } finally {
      setLoading(false);
    }
  };

  const buttonLabel =
    lang === 'ar'
      ? 'اسأل المساعد الآن'
      : lang === 'en'
      ? 'Ask Assistant'
      : 'Poser une question';

  return (
    <>
      {/* Prominent yet lightweight modern floating assistant launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.assistant.title}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 pl-3.5 pr-5 py-3 rounded-full bg-[#5E1A29] text-white shadow-[0_12px_32px_rgba(23,20,18,0.28)] border border-white/15 hover:bg-[#45121E] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <MessageSquareText className="w-4 h-4" strokeWidth={1.85} />
            </span>
            <span className="text-[13px] font-medium whitespace-nowrap">
              {buttonLabel}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lightweight Sleek Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.assistant.title}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] max-h-[82vh] h-[570px] z-50 flex flex-col rounded-2xl bg-[#FAF7F3] border border-[#DED5C9] shadow-[0_24px_60px_rgba(23,20,18,0.25)] overflow-hidden"
          >
            <header className="px-5 py-4 bg-[#171412] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#5E1A29] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#E6D5BE]" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-xl leading-tight truncate">
                    {t.assistant.title}
                  </h2>
                  <p className="text-[11px] text-[#BFB5A9] truncate">
                    {t.assistant.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-2 rounded-full text-[#BFB5A9] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto thin-scroll p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-4 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'rounded-2xl rounded-br-sm bg-[#5E1A29] text-white'
                        : 'rounded-2xl rounded-bl-sm bg-white border border-[#E5DDD2] text-[#171412] shadow-sm'
                    }`}
                  >
                    {msg.content.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
                      part.startsWith('**') && part.endsWith('**') ? (
                        <strong key={idx} className="font-semibold">
                          {part.slice(2, -2)}
                        </strong>
                      ) : (
                        <span key={idx}>{part}</span>
                      )
                    )}
                  </div>
                  {(msg.source || msg.reference) && (
                    <div className="mt-1.5 px-1 flex flex-wrap items-center gap-2 text-[11px] text-[#6B625A]">
                      {msg.source && <span>{msg.source}</span>}
                      {msg.reference && (
                        <a
                          href={msg.reference.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#5E1A29] hover:underline"
                        >
                          <span>Wikipédia</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {t.assistant.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="text-[12px] px-3.5 py-2 rounded-full bg-white border border-[#DED5C9] text-[#171412] hover:border-[#5E1A29] hover:text-[#5E1A29] transition-colors cursor-pointer text-start shadow-xs"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5DDD2] text-[12px] text-[#5A524B]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#5E1A29]" />
                  <span>
                    {lang === 'ar'
                      ? 'جاري صياغة الإجابة...'
                      : lang === 'en'
                      ? 'Thinking...'
                      : 'Rédaction en cours…'}
                  </span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-[#5E1A29]/8 border border-[#5E1A29]/20 text-[12px] text-[#5E1A29]">
                  {errorMsg}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            <div className="border-t border-[#E5DDD2] bg-white p-3.5 shrink-0 space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.assistant.placeholder}
                  disabled={loading}
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-full text-[13px] bg-[#F7F3EE] border border-[#DED5C9] text-[#171412] placeholder:text-[#8E847A] focus:outline-none focus:border-[#5E1A29]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={t.assistant.send}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#5E1A29] text-white hover:bg-[#45121E] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[11px] text-[#6B625A] text-center leading-snug">
                {t.assistant.disclaimer}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
