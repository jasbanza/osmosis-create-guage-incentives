# osmosis-create-guage-incentives

A single-page tool for creating **external incentive gauges** on Osmosis classic (gamm) pools — no build step, served straight from GitHub Pages.

**Live:** https://jasbanza.github.io/osmosis-create-guage-incentives/

## What it does

- Connects to Keplr (`osmosis-1`) and loads your wallet balances from `lcd.osmosis.zone`.
- Lets you pick the reward asset from a dropdown of your balances (symbols/decimals resolved via the [Osmosis assetlist](https://github.com/osmosis-labs/assetlists)).
- Creates one `MsgCreateGauge` per filled-in lockup tier (1 / 7 / 14 day), targeting `gamm/pool/{id}`, split evenly over the chosen number of daily epochs.
- Signs and broadcasts via `@cosmjs/stargate` with a hand-rolled protobuf encoder for `/osmosis.incentives.MsgCreateGauge` ([msg.js](msg.js)), verified byte-for-byte against osmojs.

## Costs to be aware of

- The chain charges a **50 OSMO creation fee per gauge** (hardcoded in `x/incentives`), on top of gas.
- Reward coins are **escrowed immediately** on creation.
- A gauge with duration *d* pays every lock on the denom with duration ≥ *d* — a 1-day gauge reaches all bonders.

## Development

It's just static files — serve the folder and open it (Keplr does not inject into `file://` pages):

```
npx serve .
```
