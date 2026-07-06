# osmosis-create-guage-incentives

A single-page tool for creating **external incentive gauges** on Osmosis classic (gamm) pools — no build step, served straight from GitHub Pages.

**Live:** https://jasbanza.github.io/osmosis-create-guage-incentives/

## What it does

- Connects to Keplr (`osmosis-1`) and loads your wallet balances from `lcd.osmosis.zone`.
- Lets you pick the reward asset from a dropdown of your balances (symbols/decimals resolved via the [Osmosis assetlist](https://github.com/osmosis-labs/assetlists)).
- Creates one `MsgCreateGauge` per filled-in lockup tier (1 / 7 / 14 day), targeting `gamm/pool/{id}`, split evenly over the chosen number of daily epochs.
- Simulates gas via the LCD, signs with Keplr `signDirect`, and broadcasts through `/cosmos/tx/v1beta1/txs`.

## Zero dependencies

No bundler, no CDN imports (an earlier cosmjs-via-esm.sh approach died on a broken `libsodium-wrappers` ESM conversion). The protobuf wire format is hand-rolled:

- [proto.js](proto.js) — minimal protobuf writer (varint + length-delimited nesting).
- [msg.js](msg.js) — `/osmosis.incentives.MsgCreateGauge` encoder, verified byte-for-byte against osmojs.
- [tx.js](tx.js) — `TxBody` / `AuthInfo` / `TxRaw` / secp256k1 `PubKey` encoders, verified byte-for-byte against cosmjs-types, plus a live simulate smoke test against `lcd.osmosis.zone` that executed into `x/incentives/keeper/gauge.go`.
- [amino.js](amino.js) — amino JSON converter for `MsgCreateGauge` (`SIGN_MODE_LEGACY_AMINO_JSON`), verified against osmojs's amino converters. Used automatically when Keplr reports a Ledger account, since Ledger can only sign amino.

## Costs to be aware of

- The chain charges a **50 OSMO creation fee per gauge** (hardcoded in `x/incentives`), on top of gas.
- Reward coins are **escrowed immediately** on creation.
- A gauge with duration *d* pays every lock on the denom with duration ≥ *d* — a 1-day gauge reaches all bonders.

## Development

It's just static files — serve the folder and open it (Keplr does not inject into `file://` pages):

```
npx serve .
```
