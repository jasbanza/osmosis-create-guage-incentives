// Amino (SIGN_MODE_LEGACY_AMINO_JSON) conversion for MsgCreateGauge — needed for
// Ledger, which can only sign amino JSON. Field shapes mirror osmojs's generated
// amino converters exactly: default values are omitted, Duration becomes a
// nanosecond string, Timestamp becomes RFC3339 with the fractional part stripped.

export const MSG_CREATE_GAUGE_AMINO_TYPE = "osmosis/incentives/create-gauge";

function timestampToAmino({ seconds, nanos }) {
  const ms = Number(seconds) * 1000 + Math.floor((nanos || 0) / 1e6);
  return new Date(ms).toISOString().replace(/\.\d+Z$/, "Z");
}

function durationToAmino({ seconds, nanos }) {
  return (BigInt(seconds) * 1000000000n + BigInt(nanos || 0)).toString();
}

export function msgCreateGaugeToAmino(m) {
  const value = {};
  if (m.isPerpetual) value.is_perpetual = true;
  if (m.owner) value.owner = m.owner;
  if (m.distributeTo !== undefined) {
    const q = {};
    if (m.distributeTo.lockQueryType) q.lock_query_type = m.distributeTo.lockQueryType;
    if (m.distributeTo.denom) q.denom = m.distributeTo.denom;
    if (m.distributeTo.duration !== undefined) q.duration = durationToAmino(m.distributeTo.duration);
    if (m.distributeTo.timestamp !== undefined) q.timestamp = timestampToAmino(m.distributeTo.timestamp);
    value.distribute_to = q;
  }
  value.coins = (m.coins || []).map((c) => ({ denom: c.denom, amount: c.amount }));
  if (m.startTime !== undefined) value.start_time = timestampToAmino(m.startTime);
  if (m.numEpochsPaidOver && BigInt(m.numEpochsPaidOver) !== 0n) value.num_epochs_paid_over = m.numEpochsPaidOver.toString();
  if (m.poolId && BigInt(m.poolId) !== 0n) value.pool_id = m.poolId.toString();
  return { type: MSG_CREATE_GAUGE_AMINO_TYPE, value };
}
