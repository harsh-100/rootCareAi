import { NextRequest, NextResponse } from 'next/server';
import { processAnswer } from '@/lib/ai/orchestrator';

interface AnswerBody {
  sessionId: string;
  answer: string;
}

export async function POST(request: NextRequest) {
  try {
    const { sessionId, answer }: AnswerBody = await request.json();

    if (!sessionId || !answer?.trim()) {
      return NextResponse.json({ error: 'sessionId and answer are required.' }, { status: 400 });
    }

    const result = await processAnswer(sessionId, answer.trim());
    return NextResponse.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Something went wrong.';

    if (message === 'Session not found') {
      return NextResponse.json({ error: 'Session not found.' }, { status: 404 });
    }
    if (message === 'Session is no longer active') {
      return NextResponse.json({ error: 'This session has already been completed.' }, { status: 409 });
    }

    console.error('[/api/answer]', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
