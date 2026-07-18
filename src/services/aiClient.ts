export interface AIResponse {
  summary: string;
  riskScore: number;
  recommendation: string;
  outcome: string;
  requiredStaff: string;
  timeEstimate: string;
  confidence: number;
  warning: string;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const REQUEST_TIMEOUT_MS = 10_000;
const MAX_QUESTION_LENGTH = 500;

const isAIResponse = (value: unknown): value is AIResponse => {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.summary === 'string' &&
    typeof item.riskScore === 'number' &&
    typeof item.recommendation === 'string' &&
    typeof item.outcome === 'string' &&
    typeof item.requiredStaff === 'string' &&
    typeof item.timeEstimate === 'string' &&
    typeof item.confidence === 'number' &&
    typeof item.warning === 'string'
  );
};

export const sanitizeQuestion = (question: string): string =>
  question.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_QUESTION_LENGTH);

export async function requestCopilotAnswer(question: string, context: unknown): Promise<AIResponse> {
  const sanitizedQuestion = sanitizeQuestion(question);
  if (!sanitizedQuestion) throw new Error('Question is empty.');
  if (!API_BASE_URL) throw new Error('AI backend is not configured.');

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}/api/ai/copilot`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      signal: controller.signal,
      body: JSON.stringify({ question: sanitizedQuestion, context }),
    });

    if (!response.ok) throw new Error(`AI backend returned ${response.status}.`);
    const payload: unknown = await response.json();
    if (!isAIResponse(payload)) throw new Error('AI backend returned an invalid response.');
    return payload;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
