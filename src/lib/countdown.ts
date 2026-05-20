export const COUNTDOWN_DURATION_MS = (1 * 3600 + 12 * 60 + 0) * 1000;

let countdownEndTime: number | undefined;

/** Single shared end time so hero, sticky bar, and modals stay in sync. */
export function getCountdownEndTime(): number {
  if (countdownEndTime === undefined) {
    countdownEndTime = Date.now() + COUNTDOWN_DURATION_MS;
  }
  return countdownEndTime;
}
