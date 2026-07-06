// Minimal protobuf wire-format writer with the same API shape as protobufjs/cosmjs-types
// (uint32(tag).string(v), fork()/ldelim() for nested messages). No dependencies.

const te = new TextEncoder();

function varint(value) {
  let v = BigInt(value);
  if (v < 0n) v += 1n << 64n; // two's complement for negative int32/int64
  const out = [];
  while (v > 127n) {
    out.push(Number(v & 127n) | 128);
    v >>= 7n;
  }
  out.push(Number(v));
  return Uint8Array.from(out);
}

export function concatBytes(list) {
  const total = list.reduce((n, b) => n + b.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const b of list) {
    out.set(b, offset);
    offset += b.length;
  }
  return out;
}

export class ProtoWriter {
  constructor() {
    this.chunks = [];
    this.stack = [];
  }
  _push(b) {
    this.chunks.push(b);
    return this;
  }
  uint32(v) { return this._push(varint(v)); }
  int32(v) { return this._push(varint(v)); }
  uint64(v) { return this._push(varint(v)); }
  int64(v) { return this._push(varint(v)); }
  bool(v) { return this._push(Uint8Array.from([v ? 1 : 0])); }
  string(s) { return this.bytes(te.encode(s)); }
  bytes(b) {
    this._push(varint(b.length));
    return this._push(b);
  }
  fork() {
    this.stack.push(this.chunks);
    this.chunks = [];
    return this;
  }
  ldelim() {
    const child = concatBytes(this.chunks);
    this.chunks = this.stack.pop();
    this._push(varint(child.length));
    return this._push(child);
  }
  finish() {
    return concatBytes(this.chunks);
  }
}
