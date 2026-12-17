# AmplopPay architecture & privacy notes

## Problem
Payroll on a public chain exposes every salary to everyone — coworkers,
competitors, scammers. Privacy is not a nice-to-have for payroll; it is the
product.

## Design
- **Sender** builds a batch (name, token, recipients, amounts). Only the sender
  sees the full list.
- **Settlement** is one AnomaPay shielded multi-receiver transfer: atomic,
  into the shielded pool on BNB Chain. Publicly visible: pool totals.
  Private: ownership, per-recipient amounts, internal transfers.
- **Recipient** opens an invite link, creates a passkey keyring locally
  (Anoma App SDK), gets a Pay Address, sees only their envelope and a private
  receipt they may selectively disclose.
- **Gift mode** reuses the same flow for a single envelope + greeting card.

## Trust & safety boundaries
- No custody: AmplopPay never holds funds or keys. Keyrings stay on-device.
- No mainnet funds in development/demo. Live testing on Sepolia testnet once
  Heliax provides backend/indexer/Envio credentials; BSC is the target chain
  (AnomaPay V1 live there; no BSC testnet in the SDK yet).
- Demo mode is labelled everywhere; simulated transfers are never presented
  as on-chain.

## Open questions for Heliax / organizers
1. Builder/hackathon access to backend, indexer and Envio endpoints?
2. Is there a BNB Chain testnet path for hackathon participants?
3. Faucet/test tokens for Sepolia shielded-pool testing?
