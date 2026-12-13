export const LEADER_INPUT_LIMITS = {
  name: 80,
  title: 100,
  country: 60,
  flag: 12,
  century: 30,
  yearsActive: 40,
  summary: 500,
  famousQuote: 240,
} as const;

const PROFANITY_PATTERNS: RegExp[] = [
  /\b(fuck|fucking|fucker|shit|bullshit|bitch|asshole|bastard|cunt|whore|slut|retard|faggot|nigger|nigga)\b/i,
  /\b(amk|aq|orospu|piç|pic|siktir|sikim|yarrak|yarak|göt|gotveren|pezevenk|kahpe|ibne|gerizekali|salak|aptal)\b/i,
];

function normalizeForFilter(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/Ş/g, 's')
    .replace(/ş/g, 's')
    .replace(/Ğ/g, 'g')
    .replace(/ğ/g, 'g')
    .replace(/Ü/g, 'u')
    .replace(/ü/g, 'u')
    .replace(/Ö/g, 'o')
    .replace(/ö/g, 'o')
    .replace(/Ç/g, 'c')
    .replace(/ç/g, 'c')
    .toLowerCase();
}

export function stripUnsafeMarkup(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeField(raw: string, maxLength: number): string {
  return stripUnsafeMarkup(raw).slice(0, maxLength).trim();
}

export function containsProfanity(raw: string): boolean {
  const normalized = normalizeForFilter(raw);
  return PROFANITY_PATTERNS.some((pattern) => pattern.test(normalized));
}
