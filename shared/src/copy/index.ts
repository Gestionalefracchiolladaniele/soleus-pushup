/**
 * Product copy — ENGLISH (CLAUDE.md §Lingua). Warm, simple, never alarmist.
 * Messages rotate. ⚠️ Never put scientific numbers in popups/celebrations.
 */

/** Reminder = gentle invitation, never an alarm. */
export const REMINDER_MESSAGES = [
  'Your fish are waiting. Time to clear the water?',
  'Quick heel raises — a little energy for the next hour.',
  'Stretch the calves, lift your heels. Just a minute.',
  'Time to move. Your aquarium could use a clean.',
  'A short break keeps the afternoon slump away.',
] as const;

/** Done = gratification + a benefit. Never numbers. */
export const DONE_MESSAGES = [
  'Done! More energy for the next hours.',
  'Water’s crystal clear. Nice break.',
  'That’s movement in the bank — feel the focus.',
  'Legs moving, blood flowing. Well done.',
  'One more break beaten. Your back thanks you.',
] as const;

/** Skip = neutral, kind, never guilt. */
export const SKIP_MESSAGES = [
  'No worries — see you in a bit.',
  'Maybe next time. The water can wait.',
  'All good. We’ll catch the next break.',
  'Skipped for now — no pressure.',
] as const;

/** Unlock = short celebration. */
export const UNLOCK_MESSAGES = [
  'New friend unlocked! Give your fish a name.',
  'A new inhabitant just swam in 🐠',
  'Your aquarium grew — meet the newcomer.',
] as const;

export const COMEBACK_MESSAGE = 'Your fish are coming back — welcome back, consistency.';

export const EXERCISE_INSTRUCTION =
  'Sit tall, feet flat. Lift your heels as high as you can, then lower slowly. Keep a steady rhythm.';

/** Verbatim — must not be reworded. */
export const DISCLAIMER =
  'SoleUp promotes movement and wellbeing. It is not a medical device and does not replace professional medical advice.';

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] as T;
}

export const reminderMessage = (): string => pick(REMINDER_MESSAGES);
export const doneMessage = (): string => pick(DONE_MESSAGES);
export const skipMessage = (): string => pick(SKIP_MESSAGES);
export const unlockMessage = (): string => pick(UNLOCK_MESSAGES);
