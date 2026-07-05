# SoleUp

> Lift your heels, beat sitting. The desk break that keeps you energized.

A Chrome extension (the exercise moment) + a Next.js web app (stats, aquarium,
settings, payments) that reminds desk workers to do the **soleus push-up** (heel
raises from your chair) on a gentle timer. Retention incentive: an **aquarium**
that clears with each session and grows with your consistency.

📐 Product & design source of truth: [`CLAUDE.md`](./CLAUDE.md) + [`DESIGN.md`](./DESIGN.md) (Italian).
Product UI/copy is **English**.

## Monorepo (pnpm)

| Package      | What                                                                                                                                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shared/`    | Common React/TS: design tokens + theme, types, `useExerciseTimer`, the abstract **World** + registry, the **Aquarium** (view/fish/roster/css), metrics, copy (EN), pricing/gating, guest store. |
| `extension/` | MV3 Chrome extension: background service worker (alarms, silent notifications, progress badge) + 0-click popup (3·2·1 → guided timer → auto "Done", small Skip). Vite + React.                  |
| `web/`       | Next.js 15 App Router: public Landing + Pricing + legal; auth + onboarding; private Dashboard / World / Stats / Settings; Stripe checkout + webhook; Supabase auth/data.                        |
| `supabase/`  | `migrations/0001_init.sql` — schema + RLS + signup trigger.                                                                                                                                     |

## Commands

```bash
pnpm install
pnpm dev:web          # http://localhost:3000
pnpm build:web
pnpm dev:extension    # watch-build into extension/dist
pnpm build:extension  # then load extension/dist in chrome://extensions (Developer mode)
pnpm lint             # tsc/next lint across packages
pnpm format
```

## Preview vs configured

The web app **runs without a backend**: with no Supabase/Stripe env it renders
illustrative demo data (private routes don't redirect; checkout returns 503).
To go live:

1. Create a Supabase project, run `supabase/migrations/0001_init.sql`.
2. Create Stripe products and copy the price ids.
3. Fill `web/.env.local` from [`web/.env.example`](./web/.env.example).

## Key principles (never violate — see CLAUDE.md)

- **The exercise is the product; the aquarium is the incentive.**
- **Prudent scientific claims** — attribute to research, never invented numbers/reviews.
- **Brand ≠ World** — `brand` tokens are permanent UI; `aquarium`/water tokens live only inside the World component.
- **Asymmetry toward the positive** — good grows more than bad punishes (fish vanish/return, never die).
- **Payments on the web only** (Stripe) — the webhook is the single source of truth for Pro.
