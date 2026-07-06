// Encoders for the Cosmos SDK tx envelope (cosmos/tx/v1beta1/tx.proto):
// TxBody, AuthInfo, TxRaw, plus the secp256k1 PubKey Any. Signing itself is
// delegated to Keplr's signDirect; broadcast goes through the LCD.

import { ProtoWriter } from "./proto.js";

export const SIGN_MODE_UNSPECIFIED = 0;
export const SIGN_MODE_DIRECT = 1;
export const SIGN_MODE_LEGACY_AMINO_JSON = 127;

export function encodeTxBody({ messages, memo }) {
  const w = new ProtoWriter();
  for (const m of messages) {
    w.uint32(10).fork();      // Any
    w.uint32(10).string(m.typeUrl);
    w.uint32(18).bytes(m.value);
    w.ldelim();
  }
  if (memo) w.uint32(18).string(memo);
  return w.finish();
}

export function encodePubKeySecp256k1(keyBytes) {
  const w = new ProtoWriter();
  w.uint32(10).bytes(keyBytes);
  return w.finish();
}

export function encodeAuthInfo({ pubkeyAny, sequence, mode, feeAmount, gasLimit }) {
  const w = new ProtoWriter();
  w.uint32(10).fork();        // signer_infos[0]
  w.uint32(10).fork();        //   public_key (Any)
  w.uint32(10).string(pubkeyAny.typeUrl);
  w.uint32(18).bytes(pubkeyAny.value);
  w.ldelim();
  w.uint32(18).fork();        //   mode_info
  w.uint32(10).fork();        //     single
  if (mode) w.uint32(8).int32(mode);
  w.ldelim();
  w.ldelim();
  if (BigInt(sequence) !== 0n) w.uint32(24).uint64(sequence);
  w.ldelim();
  w.uint32(18).fork();        // fee
  for (const c of feeAmount) {
    w.uint32(10).fork();
    w.uint32(10).string(c.denom);
    w.uint32(18).string(c.amount);
    w.ldelim();
  }
  if (BigInt(gasLimit) !== 0n) w.uint32(16).uint64(gasLimit);
  w.ldelim();
  return w.finish();
}

export function encodeTxRaw({ bodyBytes, authInfoBytes, signatures }) {
  const w = new ProtoWriter();
  w.uint32(10).bytes(bodyBytes);
  w.uint32(18).bytes(authInfoBytes);
  for (const s of signatures) w.uint32(26).bytes(s);
  return w.finish();
}
