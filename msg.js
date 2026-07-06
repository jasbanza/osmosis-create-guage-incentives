// Hand-rolled protobuf encoder for /osmosis.incentives.MsgCreateGauge.
// Field layout mirrors osmosis/incentives/tx.proto and osmosis/lockup/lock.proto (QueryCondition).
// `w` is a protobufjs-style writer (cosmjs-types BinaryWriter): fork() nests, ldelim() closes.

export const MSG_CREATE_GAUGE_TYPE_URL = "/osmosis.incentives.MsgCreateGauge";

export function encodeMsgCreateGauge(w, m) {
  if (m.isPerpetual === true) {
    w.uint32(8).bool(true);
  }
  if (m.owner && m.owner !== "") {
    w.uint32(18).string(m.owner);
  }
  if (m.distributeTo !== undefined) {
    w.uint32(26).fork();
    const q = m.distributeTo;
    if (q.lockQueryType && q.lockQueryType !== 0) {
      w.uint32(8).int32(q.lockQueryType);
    }
    if (q.denom && q.denom !== "") {
      w.uint32(18).string(q.denom);
    }
    if (q.duration !== undefined) {
      w.uint32(26).fork();
      if (q.duration.seconds && BigInt(q.duration.seconds) !== 0n) {
        w.uint32(8).int64(q.duration.seconds);
      }
      if (q.duration.nanos) {
        w.uint32(16).int32(q.duration.nanos);
      }
      w.ldelim();
    }
    if (q.timestamp !== undefined) {
      w.uint32(34).fork();
      if (q.timestamp.seconds && BigInt(q.timestamp.seconds) !== 0n) {
        w.uint32(8).int64(q.timestamp.seconds);
      }
      if (q.timestamp.nanos) {
        w.uint32(16).int32(q.timestamp.nanos);
      }
      w.ldelim();
    }
    w.ldelim();
  }
  for (const coin of m.coins || []) {
    w.uint32(34).fork();
    if (coin.denom !== "") {
      w.uint32(10).string(coin.denom);
    }
    if (coin.amount !== "") {
      w.uint32(18).string(coin.amount);
    }
    w.ldelim();
  }
  if (m.startTime !== undefined) {
    w.uint32(42).fork();
    if (m.startTime.seconds && BigInt(m.startTime.seconds) !== 0n) {
      w.uint32(8).int64(m.startTime.seconds);
    }
    if (m.startTime.nanos) {
      w.uint32(16).int32(m.startTime.nanos);
    }
    w.ldelim();
  }
  if (m.numEpochsPaidOver && BigInt(m.numEpochsPaidOver) !== 0n) {
    w.uint32(48).uint64(m.numEpochsPaidOver);
  }
  if (m.poolId && BigInt(m.poolId) !== 0n) {
    w.uint32(56).uint64(m.poolId);
  }
  return w;
}
