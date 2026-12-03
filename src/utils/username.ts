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
export function getUserHandle(userOrName: any): string {
  if (!userOrName) return "@user";
  const raw =
    typeof userOrName === "string"
      ? userOrName
      : userOrName.username ||
        userOrName.handle ||
        userOrName.displayName ||
        userOrName.name ||
        "user";
  const cleaned = String(raw)
    .trim()
    .replace(/^@+/, "")
    .replace(/\s+/g, "_")
    .toLowerCase();
  return `@${cleaned || "user"}`;
}

export function isActiveSpecialId(specialIdOrUser: any, nowMs: number = Date.now()): boolean {
  if (!specialIdOrUser) return false;
  if (typeof specialIdOrUser === "string") {
    return specialIdOrUser.trim().length > 0;
  }
  const code = specialIdOrUser.specialId || specialIdOrUser.customId || specialIdOrUser.badgeId;
  if (!code) return false;
  const expiresAt =
    specialIdOrUser.specialIdExpiresAt ??
    specialIdOrUser.customIdExpiresAt ??
    specialIdOrUser.expiresAt;
  if (!expiresAt) return true;
  const expiryMs =
    typeof expiresAt === "number"
      ? expiresAt
      : expiresAt instanceof Date
      ? expiresAt.getTime()
      : typeof expiresAt?.toMillis === "function"
      ? expiresAt.toMillis()
      : typeof expiresAt?.seconds === "number"
      ? expiresAt.seconds * 1000
      : 0;
  return expiryMs > 0 ? expiryMs > nowMs : true;
}
