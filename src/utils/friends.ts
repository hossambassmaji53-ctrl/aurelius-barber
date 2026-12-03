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
