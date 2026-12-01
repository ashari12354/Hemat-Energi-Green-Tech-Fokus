import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  MessageSquare,
  RotateCcw,
  SendHorizontal,
  X,
} from 'lucide-react';

type WebhookMode = 'production' | 'test';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user' | 'error';
  text: string;
  timestamp: string;
  mode?: WebhookMode;
}

const DEFAULT_WEBHOOK_NAME = 'Webhook Chat Assistant';
const WEBHOOK_ID_SHORT = '55a4794a…6afcfe';

const QUICK_PROMPTS = [
  'Bagaimana cara paling cepat memangkas tagihan AC di rumah?',
  'Berapa estimasi balik modal pasang PLTS atap 2,2 kWp?',
  'Produk smart home apa yang cocok untuk memutus daya standby?',
];

function createSessionId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `sn-${Date.now().toString(36)}-${randomPart}`;
}

function getTimeLabel(): string {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

export function N8nChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<WebhookMode>('production');
  const [webhookName, setWebhookName] = useState<string>(DEFAULT_WEBHOOK_NAME);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Halo, saya terhubung langsung ke trigger webhook n8n. Tanyakan seputar penghematan listrik, manfaat panel surya & angin, atau rekomendasi produk LED dan smart home.',
      timestamp: getTimeLabel(),
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: getTimeLabel(),
      mode,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/n8n-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          mode,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reply?: string;
        assistantName?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'error',
            text:
              data.error ||
              'Gagal menerima balasan dari webhook n8n. Pastikan workflow aktif dan node Respond to Webhook sudah terpasang.',
            timestamp: getTimeLabel(),
            mode,
          },
        ]);
        return;
      }

      if (data.assistantName) {
        setWebhookName(data.assistantName);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: data.reply || 'Webhook berhasil merespons tanpa isi teks.',
          timestamp: getTimeLabel(),
          mode,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'error',
          text: 'Koneksi ke server chat terputus. Silakan coba kirim pesan kembali.',
          timestamp: getTimeLabel(),
          mode,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleResetSession = () => {
    setSessionId(createSessionId());
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'assistant',
        text: 'Sesi percakapan baru dimulai. Silakan tulis pertanyaan Anda untuk dikirim ke webhook n8n.',
        timestamp: getTimeLabel(),
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Panel */}
      {isOpen && (
        <section
          aria-label={webhookName}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[min(560px,calc(100vh-7rem))] bg-white border border-[#D4DDD8] rounded-2xl shadow-xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#111C18] text-white px-5 py-4 border-b border-white/10">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-base font-bold tracking-tight text-white truncate">
                  {webhookName}
                </h2>
                <p className="mt-0.5 text-[11px] font-mono text-[#9EB1A7] truncate">
                  n8n POST · {mode === 'production' ? 'webhook' : 'webhook-test'}/{WEBHOOK_ID_SHORT}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleResetSession}
                  aria-label="Mulai sesi baru"
                  title="Mulai sesi baru"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C5D3CC] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup jendela chat"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C5D3CC] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Production / Test Webhook Mode Switcher */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#9EB1A7] whitespace-nowrap">Endpoint aktif</span>
              <div
                role="group"
                aria-label="Pilih mode webhook n8n"
                className="inline-flex items-center p-0.5 bg-white/10 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setMode('production')}
                  className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'production'
                      ? 'bg-[#0F6B4A] text-white'
                      : 'text-[#C5D3CC] hover:text-white'
                  }`}
                >
                  Production
                </button>
                <button
                  type="button"
                  onClick={() => setMode('test')}
                  className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'test'
                      ? 'bg-[#0F6B4A] text-white'
                      : 'text-[#C5D3CC] hover:text-white'
                  }`}
                >
                  Test URL
                </button>
              </div>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F8F9F7]"
          >
            {messages.map((msg) => {
              if (msg.sender === 'user') {
                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0F6B4A] text-white px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words">
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[11px] text-[#5D6E66] font-mono tabular-nums">
                      Anda · {msg.timestamp}
                    </span>
                  </div>
                );
              }

              if (msg.sender === 'error') {
                return (
                  <div key={msg.id} className="flex flex-col items-start">
                    <div className="max-w-[90%] rounded-xl bg-[#FEF6E6] border border-[#EED297] text-[#6A3E02] px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="whitespace-pre-wrap break-words">{msg.text}</span>
                    </div>
                    <span className="mt-1 text-[11px] text-[#5D6E66] font-mono tabular-nums">
                      Peringatan · {msg.timestamp}
                    </span>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex flex-col items-start">
                  <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white border border-[#E2E8E4] text-[#111C18] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words">
                    {msg.text}
                  </div>
                  <span className="mt-1 text-[11px] text-[#5D6E66] font-mono tabular-nums">
                    {webhookName} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="rounded-2xl rounded-bl-sm bg-white border border-[#E2E8E4] px-4 py-2.5 text-xs text-[#4A5A53]">
                  Menunggu respons webhook n8n...
                </div>
              </div>
            )}

            {/* Quick starter questions on fresh conversation */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-medium text-[#5D6E66]">
                  Pertanyaan cepat untuk diuji:
                </p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-xs text-[#111C18] bg-white hover:bg-[#EDF4F0] border border-[#DCE4DF] hover:border-[#0F6B4A] rounded-lg px-3 py-2 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#E2E8E4] flex items-center gap-2"
          >
            <label htmlFor="n8n-chat-input" className="sr-only">
              Tulis pesan ke asisten webhook n8n
            </label>
            <input
              ref={inputRef}
              id="n8n-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              maxLength={2000}
              placeholder="Tulis pertanyaan Anda..."
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-[#6B7D75] bg-[#F8F9F7] border border-[#DCE4DF] focus:border-[#0F6B4A] focus:bg-white focus:outline-none rounded-lg transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Kirim pesan"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0F6B4A] hover:bg-[#0B5339] disabled:bg-[#B7C7BF] text-white transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <SendHorizontal className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup asisten chat' : `Buka ${webhookName}`}
        className="inline-flex items-center gap-2.5 h-12 px-5 rounded-full bg-[#111C18] hover:bg-[#0F6B4A] text-white shadow-lg border border-white/10 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B4A]"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-semibold">Tutup Chat</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-semibold">{webhookName}</span>
          </>
        )}
      </button>
    </div>
  );
}
