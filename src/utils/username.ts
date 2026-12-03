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
export function isNumericUserId(value: any): boolean {
  if (value === null || value === undefined) return false;
  const str = String(value).trim();
  return /^[0-9]+$/.test(str);
}

export function isReservedSpecialNumber(value: any): boolean {
  if (value === null || value === undefined) return false;
  const str = String(value).trim();
  if (!/^[0-9]+$/.test(str)) return false;
  const reservedExact = new Set(["0", "1", "7", "100", "777", "888", "999", "1000"]);
  if (reservedExact.has(str)) return true;
  if (/^(\d)\1{2,}$/.test(str)) return true;
  return str.length <= 3;
}

export function isValidUsername(username: any): boolean {
  if (typeof username !== "string") return false;
  const cleaned = username.trim().replace(/^@+/, "");
  return /^[a-zA-Z0-9_.-]{3,24}$/.test(cleaned);
}

export function normalizeNumericIdInput(value: any): string {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[^0-9]/g, "").slice(0, 12);
}

export function normalizeUsernameInput(value: any): string {
  if (value === null || value === undefined) return "";
  return String(value)
    .trim()
    .replace(/^@+/, "")
    .replace(/[^a-zA-Z0-9_.-]/g, "")
    .toLowerCase()
    .slice(0, 24);
}
