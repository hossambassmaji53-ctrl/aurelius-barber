export function extractMentionedUsers(text: string = ""): string[] {
  if (!text) return [];
  const matches = text.match(/@([a-zA-Z0-9_.-]+)/g);
  if (!matches) return [];
  return Array.from(new Set(matches.map((m) => m.slice(1).toLowerCase())));
}

export type MessageTextSegment =
  | { type: "text"; value: string }
  | { type: "mention"; value: string };

export function parseMessageTextSegments(text: string = ""): MessageTextSegment[] {
  if (!text) return [];
  const parts = text.split(/(@[a-zA-Z0-9_.-]+)/g);
  return parts
    .filter((part) => part.length > 0)
    .map((part) =>
      part.startsWith("@") && part.length > 1
        ? { type: "mention" as const, value: part }
        : { type: "text" as const, value: part }
    );
}
