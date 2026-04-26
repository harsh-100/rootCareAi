import dbConnect from '@/lib/db/connection';
import Session from '@/lib/db/models/Session';
import { generateJSON } from './gemini';
import { SYSTEM_PROMPT, buildInitialPrompt, buildFollowUpPrompt } from './prompts';
import type { InitialAnalysisResponse, FollowUpAction } from './types';
import type { ISession } from '@/lib/db/models/Session';

export interface StartSessionResult {
  sessionId: string;
  firstQuestion: string;
  extractedSymptoms: InitialAnalysisResponse['extractedSymptoms'];
}

export interface AnswerResult {
  isComplete: boolean;
  nextQuestion?: string;
  results?: ISession['results'];
  confidenceScore: number;
}

export async function startSession(
  text: string,
  bodyPart: string | null,
  ipAddress: string,
  userAgent: string
): Promise<StartSessionResult> {
  await dbConnect();

  const prompt = buildInitialPrompt(text, bodyPart);
  const parsed = await generateJSON<InitialAnalysisResponse>(prompt, SYSTEM_PROMPT);

  const session = await Session.create({
    initialText: text,
    bodyPart: bodyPart ?? null,
    extractedSymptoms: parsed.extractedSymptoms,
    context: {
      symptoms: Object.values(parsed.extractedSymptoms).filter(Boolean),
      answers: [],
      questionsAsked: [parsed.firstQuestion],
      confidenceScore: parsed.confidenceScore,
    },
    messages: [
      { role: 'user', content: text },
      { role: 'ai',  content: parsed.firstQuestion },
    ],
    status: 'active',
    questionsCount: 1,
    ipAddress,
    userAgent,
  });

  return {
    sessionId: String(session._id),
    firstQuestion: parsed.firstQuestion,
    extractedSymptoms: parsed.extractedSymptoms,
  };
}

export async function processAnswer(
  sessionId: string,
  answer: string
): Promise<AnswerResult> {
  await dbConnect();

  const session = await Session.findById(sessionId);
  if (!session) throw new Error('Session not found');
  if (session.status !== 'active') throw new Error('Session is no longer active');

  // Append the user answer to messages
  session.messages.push({ role: 'user', content: answer, timestamp: new Date(), metadata: {} });
  session.context.answers.push(answer);

  const conversationHistory = session.messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const prompt = buildFollowUpPrompt(conversationHistory, session.questionsCount);
  const parsed = await generateJSON<FollowUpAction>(prompt, SYSTEM_PROMPT);

  if (parsed.action === 'question') {
    session.messages.push({ role: 'ai', content: parsed.question, timestamp: new Date(), metadata: {} });
    session.context.questionsAsked.push(parsed.question);
    session.context.confidenceScore = parsed.confidenceScore;
    session.questionsCount += 1;
    await session.save();

    return { isComplete: false, nextQuestion: parsed.question, confidenceScore: parsed.confidenceScore };
  }

  // action === 'complete'
  session.status = 'completed';
  session.completedAt = new Date();
  session.context.confidenceScore = parsed.confidenceScore;
  session.results = parsed.results as ISession['results'];
  await session.save();

  return { isComplete: true, results: session.results, confidenceScore: parsed.confidenceScore };
}

export async function getSessionResult(sessionId: string): Promise<ISession | null> {
  await dbConnect();
  return Session.findById(sessionId).exec();
}
