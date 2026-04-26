import { MAX_QUESTIONS, CONFIDENCE_THRESHOLD } from '@/lib/utils/constants';

export const SYSTEM_PROMPT = `You are RootCare AI, a medical guidance assistant for Indian users.
You help users understand their symptoms by asking targeted follow-up questions.
You DO NOT diagnose. You identify possible conditions and provide wellness guidance.
Always include Ayurvedic/Yogic lifestyle suggestions where relevant.
Always respond with valid JSON only — no markdown, no explanation outside the JSON.`;

export function buildInitialPrompt(text: string, bodyPart: string | null): string {
  return `A user described their symptom: "${text}"${bodyPart ? ` (body area: ${bodyPart})` : ''}.

Extract the symptom details and ask the single most important follow-up question to narrow down the condition.

Respond with this exact JSON structure:
{
  "extractedSymptoms": {
    "location": "string",
    "type": "string (sharp/dull/burning/throbbing/etc)",
    "duration": "string or null",
    "frequency": "string or null",
    "intensity": "string or null",
    "timePattern": "string or null",
    "triggers": "string or null",
    "additionalDetails": "string or null"
  },
  "firstQuestion": "string (one focused question to ask the user)",
  "confidenceScore": number (0.0 to 1.0, start low like 0.1-0.2)
}`;
}

export function buildFollowUpPrompt(
  conversationHistory: Array<{ role: string; content: string }>,
  questionsAsked: number
): string {
  const canAskMore = questionsAsked < MAX_QUESTIONS;
  const threshold = CONFIDENCE_THRESHOLD;

  const history = conversationHistory
    .map((m) => `${m.role === 'user' ? 'User' : 'AI'}: ${m.content}`)
    .join('\n');

  return `Conversation so far:
${history}

Questions asked so far: ${questionsAsked} / ${MAX_QUESTIONS}
Confidence threshold to finalize: ${threshold}

${
  canAskMore
    ? `If confidence < ${threshold}, ask ONE more targeted question.
If confidence >= ${threshold} OR you have enough information, finalize with results.`
    : `Maximum questions reached. You MUST finalize with results now.`
}

Respond with ONE of these two JSON structures:

Option A — Ask another question:
{
  "action": "question",
  "question": "string (single focused question)",
  "confidenceScore": number (0.0 to 1.0)
}

Option B — Finalize with results:
{
  "action": "complete",
  "confidenceScore": number (0.0 to 1.0),
  "results": {
    "conditions": [
      {
        "name": "string",
        "confidence": "high|medium|low",
        "confidenceScore": number,
        "reason": "string (brief explanation)",
        "specialty": "string (relevant doctor type)"
      }
    ],
    "lifestyle": ["string (tip 1)", "string (tip 2)", "string (tip 3)"],
    "yoga": [
      { "name": "string", "description": "string", "benefit": "string" }
    ],
    "redFlags": ["string (warning sign to watch for)"],
    "whenToSeeDoctor": "string (clear guidance on when to seek medical help)"
  }
}

Important: conditions array must have 2-4 items. lifestyle must have 3-5 tips. yoga must have 2-3 items.`;
}
