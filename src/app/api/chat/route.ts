import { buildSystemPrompt } from '@/config/ChatPrompt';
import { createParser } from 'eventsource-parser';
import { NextRequest, NextResponse } from 'next/server';
import * as z from 'zod';

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const MAX_BODY_BYTES = 20_000;

const chatSchema = z.object({
  message: z.string().min(1).max(500),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        parts: z
          .array(z.object({ text: z.string().max(1000) }))
          .max(10),
      }),
    )
    .max(10)
    .optional()
    .default([]),
});

function getClientIP(request: NextRequest): string {
  // Vercel's edge terminates the client connection and appends the real
  // peer IP as the last hop of x-forwarded-for. Earlier entries are
  // whatever the client (or an upstream proxy) claimed and are spoofable,
  // so only the right-most value can be trusted for rate limiting.
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const ips = forwarded.split(',').map((ip) => ip.trim());
    return ips[ips.length - 1] || 'unknown';
  }

  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  if (cfConnectingIP) {
    return cfConnectingIP;
  }

  return 'unknown';
}

function checkRateLimit(clientIP: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const clientData = rateLimitStore.get(clientIP);

  if (!clientData || now > clientData.resetTime) {
    rateLimitStore.set(clientIP, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1 };
  }

  if (clientData.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false, remaining: 0 };
  }

  clientData.count++;
  rateLimitStore.set(clientIP, clientData);

  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - clientData.count,
  };
}

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request);
    const rateLimit = checkRateLimit(clientIP);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: 'Too many requests. Please try again later.',
          retryAfter: RATE_LIMIT_WINDOW / 1000,
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': RATE_LIMIT_MAX_REQUESTS.toString(),
            'X-RateLimit-Remaining': rateLimit.remaining.toString(),
            'X-RateLimit-Reset': (Date.now() + RATE_LIMIT_WINDOW).toString(),
          },
        },
      );
    }

    const llmKey = process.env.LLM_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!llmKey && !geminiKey) {
      console.error('Neither LLM_API_KEY nor GEMINI_API_KEY is configured');
      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 },
      );
    }

    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request too large' }, { status: 413 });
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request too large' }, { status: 413 });
    }

    const body = JSON.parse(rawBody);
    const validatedData = chatSchema.parse(body);
    const systemPrompt = buildSystemPrompt();

    let response: Response;
    let provider: 'openai' | 'gemini';

    if (llmKey) {
      // Open-weight model (Llama, gpt-oss, ...) behind any OpenAI-compatible API, e.g. Groq.
      provider = 'openai';
      const baseUrl = (
        process.env.LLM_BASE_URL ?? 'https://api.groq.com/openai/v1'
      ).replace(/\/$/, '');
      response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${llmKey}`,
        },
        body: JSON.stringify({
          model: process.env.LLM_MODEL ?? 'llama-3.3-70b-versatile',
          stream: true,
          max_tokens: 400,
          temperature: 0.6,
          messages: [
            { role: 'system', content: systemPrompt },
            ...validatedData.history.map((h) => ({
              role: h.role === 'model' ? 'assistant' : 'user',
              content: h.parts.map((p) => p.text).join(''),
            })),
            { role: 'user', content: validatedData.message },
          ],
        }),
      });
    } else {
      provider = 'gemini';
      const model = process.env.GEMINI_MODEL ?? 'gemini-flash-latest';
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // Header instead of ?key= so the key never lands in URLs or logs.
            'x-goog-api-key': geminiKey as string,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...validatedData.history,
              { parts: [{ text: validatedData.message }], role: 'user' },
            ],
            generationConfig: {
              maxOutputTokens: 512,
              temperature: 0.7,
              topP: 0.8,
              topK: 40,
            },
          }),
        },
      );
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(
        `${provider} API error: ${response.status} ${detail.slice(0, 300)}`,
      );
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const parser = createParser({
            onEvent: (event) => {
              if (event.data === '[DONE]') return;
              try {
                const data = JSON.parse(event.data);
                const text =
                  provider === 'openai'
                    ? data?.choices?.[0]?.delta?.content
                    : data?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                  // Send as Server-Sent Event format
                  const sseData = `data: ${JSON.stringify({ text })}\n\n`;
                  controller.enqueue(encoder.encode(sseData));
                }
              } catch (parseError) {
                console.error('Parse error:', parseError);
              }
            },
          });

          if (!response.body) {
            throw new Error('No response body');
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            parser.feed(decoder.decode(value));
          }

          // Send completion signal
          controller.enqueue(encoder.encode('data: {"done": true}\n\n'));
          controller.close();
        } catch (error) {
          console.error('Streaming error:', error);
          const errorData = `data: ${JSON.stringify({ error: 'Stream error occurred' })}\n\n`;
          controller.enqueue(encoder.encode(errorData));
          controller.close();
        }
      },
    });

    return new NextResponse(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
        'X-RateLimit-Limit': RATE_LIMIT_MAX_REQUESTS.toString(),
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Invalid request data',
          details: error.errors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
