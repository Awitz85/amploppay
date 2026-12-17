# AnomaPay SDK integration layer

Planned modules, following https://docs.anoma.net/build-simple-app :

- `config.ts` — chain selection (`allSupportedChains`: Base, Ethereum,
  Ethereum Sepolia testnet, BSC), backend/indexer/Envio URLs.
  **Credentials come from Heliax; never commit them.** Local config goes in
  `.env.local` (git-ignored).
- `keyring.ts` — passkey-derived keyring (`createUserKeyringFromPasskey`),
  Pay Address (`getPayAddressFromKeyring`). Runs fully locally.
  A serialized keyring contains private key material: device-only storage,
  never sent over the network.
- `transfer.ts` — atomic multi-receiver shielded transfer
  (`ParametersDraftResolver.addReceiver` per recipient → `PayloadBuilder` →
  `TransferBackendClient.transfer`). Requires backend credentials.
- `receipt.ts` — private receipt + manual selective disclosure.

Status: scaffold only until backend credentials arrive. The demo in
`../../index.html` is simulated and labelled as such.
