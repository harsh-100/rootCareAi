import { NextRequest, NextResponse } from 'next/server';
import { startSession } from '@/lib/ai/orchestrator';
import { checkRateLimit, getClientIp } from '@/lib/utils/rateLimit';

interface AnalyzeBody {
  text: string;
  bodyPart?: string | null;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const { allowed, remaining, resetAt } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      {
        status: 429,
        headers: {
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(resetAt),
        },
      }
    );
  }

  try {
    const { text, bodyPart = null }: AnalyzeBody = await request.json();

    if (!text?.trim()) {
      return NextResponse.json({ error: 'Please describe your symptoms.' }, { status: 400 });
    }

    const result = await startSession(
      text.trim(),
      bodyPart ?? null,
      ip,
      request.headers.get('user-agent') ?? ''
    );

    return NextResponse.json(result, {
      headers: { 'X-RateLimit-Remaining': String(remaining) },
    });
  } catch (error) {
    console.error('[/api/analyze]', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
