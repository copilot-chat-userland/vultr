/**
 * Probe-verified additions to the live reasoning-effort list.
 *
 * The Vultr catalog's `reasoning.supported_efforts` omits `none`, yet every
 * probed route accepts it, and it does stop reasoning on the DeepSeek, Kimi,
 * MiMo, Qwen, and Raon routes. Without this, there is no way to request a fast,
 * reasoning-off completion, which inline suggestions need. Verified by sending
 * every effort to each route (`npm run probe-models`): DeepSeek and Raon on
 * 2026-12-29, the rest on 2026-12-03.
 *
 * The live list stays authoritative for everything else, and a model absent
 * from the table is left untouched, so a newly added route behaves exactly as
 * its live list says until it is probed.
 *
 * This is widening with *live probes*, not with third-party metadata: a
 * models.dev list is never used here. Re-run `npm run probe-models` and update
 * the date before changing the table.
 */

import { sortReasoningEfforts, type ReasoningEffort } from "./options";

/** Efforts accepted by the API though the live list omits them. */
const PROBE_VERIFIED_ADDITIONS: Readonly<Record<string, readonly ReasoningEffort[]>> = {
  "deepseek-v4.1-flash-1214": ["none"],
  "deepseek-v4.1-flash-1214:free": ["none"],
  "glm-5.3": ["none"],
  "glm-5.3-flash": ["none"],
  "kimi-k3.1-pro": ["none"],
  "mimo-v2.6-flash": ["none"],
  "mimo-v2.6-pro": ["none"],
  "minimax-m3.1-flash": ["none"],
  "nemotron-3-nano-omni": ["none"],
  "nemotron-3.5-content-safety": ["none"],
  "qwen3.8-27b": ["none"],
  "qwen3.8-flash-next": ["none"],
  "qwen3.8-flash-next:free": ["none"],
  "raon-1-mini": ["none"],
};

/**
 * Applies the probe-verified additions to a live effort list.
 * Returns the input unchanged for routes with no verified addition, and keeps the
 * canonical picker order.
 */
export function applyVerifiedEfforts(
  id: string,
  efforts: readonly ReasoningEffort[] | undefined,
): ReasoningEffort[] | undefined {
  if (!efforts?.length) return efforts ? [...efforts] : undefined;
  const key = id.trim().toLowerCase();
  const added = PROBE_VERIFIED_ADDITIONS[key] ?? [];
  return sortReasoningEfforts([...efforts, ...added]);
}
