import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Strict server-side allowlist for the user's n8n webhook endpoints
const N8N_WEBHOOK_URLS = {
  production:
    'https://automation-n8n.rfvt8h.easypanel.host/webhook/55a4794a-e1d8-4766-abca-bb63996afcfe',
  test: 'https://automation-n8n.rfvt8h.easypanel.host/webhook-test/55a4794a-e1d8-4766-abca-bb63996afcfe',
} as const;

type WebhookMode = keyof typeof N8N_WEBHOOK_URLS;

interface ParsedWebhookResult {
  reply: string;
  assistantName?: string;
}

function extractReplyFromPayload(payload: unknown): ParsedWebhookResult | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed ? { reply: trimmed } : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyFromPayload(item);
      if (extracted) return extracted;
    }
    return null;
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const nameCandidate =
      record.webhookName ??
      record.assistantName ??
      record.botName ??
      record.agentName ??
      record.name;
    const assistantName =
      typeof nameCandidate === 'string' && nameCandidate.trim().length > 0
        ? nameCandidate.trim().slice(0, 60)
        : undefined;

    const textKeys = [
      'output',
      'reply',
      'response',
      'message',
      'text',
      'answer',
      'content',
      'result',
    ];

    for (const key of textKeys) {
      const value = record[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return { reply: value.trim(), assistantName };
      }
      if (value && typeof value === 'object') {
        const nested = extractReplyFromPayload(value);
        if (nested) {
          return {
            reply: nested.reply,
            assistantName: nested.assistantName ?? assistantName,
          };
        }
      }
    }

    if (record.data !== undefined) {
      const nested = extractReplyFromPayload(record.data);
      if (nested) {
        return {
          reply: nested.reply,
          assistantName: nested.assistantName ?? assistantName,
        };
      }
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  // Proxy endpoint for n8n Webhook POST + Respond to Webhook
  app.post('/api/n8n-chat', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    const rawMode = body?.mode === 'test' ? 'test' : 'production';
    const rawSessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

    if (!rawMessage) {
      res.status(400).json({
        ok: false,
        error: 'Pesan tidak boleh kosong.',
      });
      return;
    }

    if (rawMessage.length > 2000) {
      res.status(400).json({
        ok: false,
        error: 'Pesan maksimal 2.000 karakter.',
      });
      return;
    }

    const safeSessionId = /^[a-zA-Z0-9_-]{4,64}$/.test(rawSessionId)
      ? rawSessionId
      : `sn-${Date.now()}`;

    const mode: WebhookMode = rawMode;
    const targetUrl = N8N_WEBHOOK_URLS[mode];

    try {
      const upstreamResponse = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify({
          chatInput: rawMessage,
          message: rawMessage,
          prompt: rawMessage,
          sessionId: safeSessionId,
          source: 'SuryaNusa Landing Page',
          mode,
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(45000),
      });

      const contentType = upstreamResponse.headers.get('content-type') || '';
      const rawText = await upstreamResponse.text();

      if (!upstreamResponse.ok) {
        let upstreamMsg = '';
        let upstreamHint = '';
        if (rawText) {
          try {
            const errJson = JSON.parse(rawText) as { message?: string; hint?: string };
            if (typeof errJson.message === 'string') upstreamMsg = errJson.message.trim();
            if (typeof errJson.hint === 'string') upstreamHint = errJson.hint.trim();
          } catch {
            upstreamMsg = rawText.trim().slice(0, 240);
          }
        }

        let detail = `Webhook n8n merespons status ${upstreamResponse.status}.`;
        if (upstreamMsg.toLowerCase().includes('not registered for post requests')) {
          detail =
            'Node Webhook di n8n masih memakai metode GET, bukan POST. Buka node Webhook di n8n, ubah HTTP Method menjadi POST, lalu simpan & aktifkan ulang workflow.';
        } else if (upstreamResponse.status === 404 && mode === 'test') {
          detail =
            'Webhook mode Test belum aktif mendengarkan. Klik "Execute workflow" / "Listen for test event" di n8n, lalu kirim ulang pesan.';
        } else if (upstreamResponse.status === 404 && mode === 'production') {
          detail =
            'Webhook mode Production belum aktif di n8n. Pastikan workflow sudah berstatus Active dan metode node Webhook adalah POST.';
        } else if (upstreamMsg) {
          detail = upstreamHint ? `${upstreamMsg} (${upstreamHint})` : upstreamMsg;
        }

        res
          .status(
            upstreamResponse.status >= 400 && upstreamResponse.status < 600
              ? upstreamResponse.status
              : 502
          )
          .json({
            ok: false,
            error: detail,
            upstreamMessage: upstreamMsg || undefined,
            statusCode: upstreamResponse.status,
          });
        return;
      }

      if (!rawText.trim()) {
        res.json({
          ok: true,
          reply:
            'Pesan diterima oleh webhook n8n, namun node "Respond to Webhook" belum mengembalikan isi teks balasan.',
        });
        return;
      }

      let parsed: ParsedWebhookResult | null = null;
      if (contentType.includes('application/json') || rawText.trim().startsWith('{') || rawText.trim().startsWith('[')) {
        try {
          const jsonPayload = JSON.parse(rawText) as unknown;
          parsed = extractReplyFromPayload(jsonPayload);
          if (!parsed) {
            parsed = { reply: JSON.stringify(jsonPayload, null, 2) };
          }
        } catch {
          parsed = { reply: rawText.trim() };
        }
      } else {
        parsed = { reply: rawText.trim() };
      }

      res.json({
        ok: true,
        reply: parsed.reply,
        assistantName: parsed.assistantName,
        mode,
      });
    } catch (error) {
      const isTimeout = error instanceof Error && error.name === 'TimeoutError';
      res.status(isTimeout ? 504 : 502).json({
        ok: false,
        error: isTimeout
          ? 'Waktu tunggu respons dari webhook n8n habis. Coba kirim ulang pesan Anda.'
          : 'Tidak dapat terhubung ke server webhook n8n saat ini. Periksa koneksi atau status workflow Anda.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
