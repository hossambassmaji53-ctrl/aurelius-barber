export function getEffectiveLiveStatus(
  userOrStatus: any,
  nowMs: number = Date.now()
): boolean {
  if (!userOrStatus) return false;
  if (typeof userOrStatus === "boolean") return userOrStatus;
  if (typeof userOrStatus === "string") {
    return userOrStatus === "live" || userOrStatus === "online";
  }
  const isLiveFlag = Boolean(userOrStatus.isLive ?? userOrStatus.live);
  if (!isLiveFlag) return false;
  const rawExpiry =
    userOrStatus.liveUntil ?? userOrStatus.liveExpiresAt ?? userOrStatus.expiresAt;
  if (!rawExpiry) return true;
  const expiryMs =
    typeof rawExpiry === "number"
      ? rawExpiry
      : rawExpiry instanceof Date
      ? rawExpiry.getTime()
      : typeof rawExpiry?.toMillis === "function"
      ? rawExpiry.toMillis()
      : typeof rawExpiry?.seconds === "number"
      ? rawExpiry.seconds * 1000
      : 0;
  return expiryMs > 0 ? expiryMs > nowMs : true;
}

export async function awardAureliusCoins(
  _userIdOrPayload: any,
  _amountOrReason?: any,
  _meta?: any
): Promise<number> {
  const amount =
    typeof _amountOrReason === "number"
      ? _amountOrReason
      : typeof _userIdOrPayload?.amount === "number"
      ? _userIdOrPayload.amount
      : 0;
  return Number.isFinite(amount) ? amount : 0;
}
