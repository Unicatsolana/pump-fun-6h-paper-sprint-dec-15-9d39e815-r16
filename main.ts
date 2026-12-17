// Pump.fun 6H Paper Sprint (Dec 15), entry e16. Wiring only:
// all trading decisions live in strategy.ts, handed to the kit
// SDK shim in vendor/makefun-bot.ts. e16 keeps e15's lane
// machine (momentum seed, breadth, guardrail, sniper, winner
// re-entry) and changes how size compounds: early-regime seed
// target 0.40 of equity, conviction reads reserve at entry as
// well as flow, guardrail lane capped at 0.5% of equity so its
// 20 round trips cost less slot time, skim takes 28% every 2
// slots above a 1.8x mark, hot-hand target x1.15 after a bank
// rung. See strategy.ts and TEST_RESULTS.md.
// No clock, environment, randomness, or network reads anywhere,
// so the same batch sequence always produces the same orders.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
