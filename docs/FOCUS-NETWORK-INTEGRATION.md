# TIMEŒ Focus Network — platform integration

TimeBanjkee is the Focus-to-Earn experience inside the TIMEŒ platform.

## Shared system boundary

- **Product UI:** `05TIME/TimeBanjkee` (Telegram Mini App + TON Connect).
- **Temporal engine and command platform:** `05TIME/TIME--Project`.
- **Shared data plane:** Supabase project `TIMEŒ CHAMBER` (`yauaylftivkrhtaiepnu`).
- **Verified activity service:** Edge Function `timeoe-focus`.
- **Activity records:** `timeoe_focus_accounts`, `timeoe_focus_sessions`, `timeoe_focus_events`.

The focus app sends raw Telegram Mini App `initData` to the Edge Function. The function validates Telegram's HMAC signature and freshness, then records session state transitions server-side. Browser timers and `initDataUnsafe` are never accepted as evidence of completed focus time.

## Engine adapter

`time-app/timeoe-engine/src/engine/focus_activity.ts` converts completed CHAMBER sessions into a daily UTC time series. It includes only records marked completed with at least 1,500 accumulated seconds. This adapter is descriptive; it does not infer productivity, causation, or financial outcomes.

## Data and privacy boundary

The focus tables have RLS enabled and no direct grants to `anon` or `authenticated`. The Edge Function is the only current write path and uses a server-side Supabase credential. Do not expose the service credential or Telegram bot token in the Mini App.

Use aggregate activity for temporal analysis. Do not expose individual Telegram identities in shared analytics. Define user consent, retention, and anonymization rules before adding cross-user dashboards or model training.

## Token boundary

The app currently verifies focus activity only. It does not create points, balances, claims, or on-chain transfers. TIMEŒ on TON / TEP-74 remains a testnet-first design; supply and reward conversion/emission rules are undecided. No mainnet deployment or minting is authorized by this integration.
