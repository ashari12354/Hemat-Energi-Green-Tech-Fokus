import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  MessageSquare,
  Pencil,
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

const STORAGE_NAME_KEY = 'suryanusa_n8n_webhook_name';
const DEFAULT_WEBHOOK_NAME = 'Webhook Asisten n8n';
const WEBHOOK_PATH_ID = '55a4794a-e1d8-4766-abca-bb63996afcfe';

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

function loadSavedWebhookName(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_NAME_KEY);
    if (saved && saved.trim().length > 0) {
      return saved.trim().slice(0, 60);
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return DEFAULT_WEBHOOK_NAME;
}

export function N8nChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<WebhookMode>('production');
  const [webhookName, setWebhookName] = useState<string>(() => loadSavedWebhookName());
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(webhookName);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Halo, asisten chat ini terhubung via POST ke webhook n8n (Respond to Webhook). Pilih mode Production atau Test URL, lalu tulis pertanyaan Anda.',
      timestamp: getTimeLabel(),
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen && !isEditingName && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isEditingName]);

  useEffect(() => {
    if (isEditingName && nameInputRef.current) {
      nameInputRef.current.focus();
      nameInputRef.current.select();
    }
  }, [isEditingName]);

  const persistWebhookName = (nextName: string) => {
    const clean = nextName.trim().slice(0, 60) || DEFAULT_WEBHOOK_NAME;
    setWebhookName(clean);
    setNameDraft(clean);
    try {
      window.localStorage.setItem(STORAGE_NAME_KEY, clean);
    } catch {
      // Ignore storage failures
    }
  };

  const handleSaveName = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    persistWebhookName(nameDraft);
    setIsEditingName(false);
  };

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
              'Gagal menerima balasan dari webhook n8n. Pastikan workflow aktif, metode POST, dan node Respond to Webhook sudah terpasang.',
            timestamp: getTimeLabel(),
            mode,
          },
        ]);
        return;
      }

      if (data.assistantName) {
        persistWebhookName(data.assistantName);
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
      {isOpen && (
        <section
          aria-label={webhookName}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[410px] h-[min(580px,calc(100vh-7rem))] bg-white border border-[#D4DDD8] rounded-2xl shadow-xl flex flex-col overflow-hidden"
        >
          {/* Header synced to Webhook Name */}
          <div className="bg-[#111C18] text-white px-5 py-4 border-b border-white/10">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {isEditingName ? (
                  <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                    <label htmlFor="webhook-name-input" className="sr-only">
                      Ubah nama webhook asisten
                    </label>
                    <input
                      ref={nameInputRef}
                      id="webhook-name-input"
                      type="text"
                      maxLength={60}
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      className="flex-1 min-w-0 px-2.5 py-1 text-sm font-display font-semibold bg-white/10 text-white border border-white/25 rounded-md focus:border-[#8AD0B1] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Simpan nama webhook"
                      className="w-7 h-7 inline-flex items-center justify-center rounded-md bg-[#0F6B4A] hover:bg-[#14845C] text-white shrink-0 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-1.5 min-w-0">
                    <h2 className="font-display text-base font-bold tracking-tight text-white truncate">
                      {webhookName}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setNameDraft(webhookName);
                        setIsEditingName(true);
                      }}
                      aria-label="Ubah nama webhook"
                      title="Sesuaikan dengan nama node webhook di n8n"
                      className="w-6 h-6 inline-flex items-center justify-center rounded text-[#9EB1A7] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                  </div>
                )}

                <p className="mt-1 text-[11px] font-mono text-[#9EB1A7] truncate">
                  POST · {mode === 'production' ? 'webhook' : 'webhook-test'}/{WEBHOOK_PATH_ID.slice(0, 8)}…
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
              <span className="text-[11px] text-[#9EB1A7] whitespace-nowrap">
                Trigger Webhook
              </span>
              <div
                role="group"
                aria-label="Pilih endpoint webhook n8n"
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
                  Production URL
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
                    <div className="max-w-[92%] rounded-xl bg-[#FEF6E6] border border-[#EED297] text-[#6A3E02] px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="whitespace-pre-wrap break-words">{msg.text}</span>
                    </div>
                    <span className="mt-1 text-[11px] text-[#5D6E66] font-mono tabular-nums">
                      Status Webhook · {msg.timestamp}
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
                  Menunggu balasan Respond to Webhook...
                </div>
              </div>
            )}

            {messages.length === 1 && !isLoading && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-medium text-[#5D6E66]">
                  Coba kirim pertanyaan ke webhook:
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
              Tulis pesan ke {webhookName}
            </label>
            <input
              ref={inputRef}
              id="n8n-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              maxLength={2000}
              placeholder="Tulis pesan untuk webhook n8n..."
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
            <span className="text-sm font-semibold max-w-[200px] truncate">{webhookName}</span>
          </>
        )}
      </button>
    </div>
  );
}
