// Text splitting utility for word/char-level animations

export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

export function splitChars(text: string): string[] {
  return text.split('');
}

export function splitLines(text: string): string[] {
  return text.split('\n').filter(Boolean);
}
