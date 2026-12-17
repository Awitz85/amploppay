# AmplopPay ✉️

**Private payroll & gifting envelopes on BNB Chain, powered by AnomaPay.**

> On a public chain, paying salaries on-chain means everyone can see everyone's salary.
> AmplopPay puts each payment in a sealed envelope: one shielded multi-receiver
> transfer pays the whole team, and nobody — not the public, not other recipients —
> can see who got how much.

Built for the **BNB Chain Privacy Hackathon** (15 Dec 2026 – 15 Jan 2027),
**AnomaPay track — "Onchain Privacy Made Easy"**.

## How it works

1. **Sender creates an envelope batch** — e.g. "December payroll", token (USDT/USDC),
   a list of recipients (AnomaPay Pay Address or invite link) and an amount per person.
2. **One shielded transfer pays everyone** — AnomaPay's multi-receiver transfer is
   atomic: the whole batch settles in a single transaction into the shielded pool.
   The pool total is public; who owns what inside it is private.
3. **Recipients open their envelope** — they follow a link, create a keyring from a
   passkey (no seed phrase, no hex address, no gas to think about — AnomaPay has gas
   abstraction), and see only their own amount and a private receipt they can choose
   to share (manual selective disclosure).
4. **Gift mode** — the same flow as a single envelope with a greeting card; the amount
   stays hidden until opened. *Amplop* is Indonesian for "envelope" — the way salaries,
   holiday bonuses (THR), donations and angpao are traditionally handed over.

## Status: honest live vs. demo

| Layer | Status |
|---|---|
| Frontend + envelope UX (this repo) | ✅ Working interactive demo |
| Passkey keyring / Pay Address (Anoma App SDK, local) | 🔨 Integrating — runs fully locally, no backend or funds needed |
| Shielded multi-receiver transfer (live) | ⏳ Waiting on AnomaPay backend/indexer/Envio credentials from Heliax, per the [Build a Simple App guide](https://docs.anoma.net/build-simple-app) prerequisites |
| Chain | AnomaPay V1 is live on BNB Smart Chain; the SDK's supported chains are Base, Ethereum, Ethereum Sepolia (testnet) and BSC. There is no BSC testnet in the SDK yet, so live testing will use Sepolia testnet and the architecture/config target BSC. **No mainnet funds are used in this project.** |

Until backend credentials arrive, the app runs in a clearly labelled **DEMO MODE**:
amounts are simulated locally in your browser and **no on-chain transfer happens**.
We will never claim a simulated transfer is live.

## Run the demo

No build step, no wallet, no funds:

```bash
# any static server works, e.g.
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser.

## Project structure

```
index.html          Landing + interactive demo (demo mode, labelled)
src/app.js          Demo logic: batch builder, envelope opening, explorer contrast
src/styles.css      Styling
src/anomapay/       Anoma App SDK integration layer (keyring, Pay Address, transfer)
docs/               Architecture and privacy notes
```

## Privacy model

- Shielded pool: deposits/withdrawals are visible as pool totals; ownership and
  internal transfers are private to the parties involved (AnomaPay resource model —
  resources are encrypted and only decryptable by their owner).
- A recipient learns only their own amount. The sender sees the batch they created.
  The public sees neither.
- Keyrings live only on the user's device. No server ever receives a serialized
  keyring (it contains private key material).

## Roadmap to submission (15 Jan 2027)

- [x] Concept, repo, interactive demo mode
- [ ] Passkey keyring + Pay Address via `@anomaorg/anoma-app-sdk`
- [ ] Backend credentials from Heliax → live shielded transfer on Sepolia testnet
- [ ] Deployed website judges can try without a wallet
- [ ] Video pitch + X post

## License

MIT
