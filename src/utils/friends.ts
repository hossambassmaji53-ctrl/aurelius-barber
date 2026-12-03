export function canSendFriendRequest(
  currentUserId?: string,
  targetUserId?: string,
  existingStatuses: string[] = []
): boolean {
  if (!currentUserId || !targetUserId || currentUserId === targetUserId) {
    return false;
  }
  const blockedStates = new Set(["pending", "accepted", "blocked"]);
  return !existingStatuses.some((status) => blockedStates.has(status));
}
export function makeFriendshipId(userAId?: string, userBId?: string): string {
  const a = String(userAId || "").trim();
  const b = String(userBId || "").trim();
  if (!a || !b) return "";
  return [a, b].sort().join("__");
}
