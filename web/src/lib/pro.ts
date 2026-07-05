import { isPro } from '@soleup/shared';
import type { UserProfile } from '@soleup/shared';

export { isPro };
export type { UserProfile };

/** Human label for the current subscription. */
export function proLabel(profile: UserProfile | null): string {
  if (!profile || !isPro(profile)) return 'Free plan';
  if (profile.premiumExpiresAt === null) return 'Pro · Lifetime';
  const d = new Date(profile.premiumExpiresAt);
  return `Pro · until ${d.toLocaleDateString()}`;
}
