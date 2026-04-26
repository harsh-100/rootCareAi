import { NextRequest, NextResponse } from 'next/server';
import { getSessionResult } from '@/lib/ai/orchestrator';

interface RouteParams {
  params: Promise<{ sessionId: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { sessionId } = await params;
    const session = await getSessionResult(sessionId);

    if (!session) {
      return NextResponse.json({ error: 'Session not found.' }, { status: 404 });
    }

    return NextResponse.json(session);
  } catch (error) {
    console.error('[/api/result]', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
