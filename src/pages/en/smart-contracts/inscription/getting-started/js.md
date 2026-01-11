---
title: Getting Started using JavaScript
metaTitle: JavaScript SDK | Inscription
description: Get started with Inscription using JavaScript
---

Trezoaplex provides a JavaScript library that can be used to interact with Trezoaplex Inscriptions. Thanks to the [Umi framework](https://github.com/trezoaplex-foundation/umi), it ships without many opinionated dependencies and, thus, provides a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md) and the Inscriptions JavaScript library.

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-inscription
```

Next, you may create your `Umi` instance and install the `tplInscription` plugin like so.

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplInscription } from '@trezoaplex-foundation/tpl-inscription'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://127.0.0.1:8899').use(tplInscription())
```

Then you want to tell Umi which wallet to use. This can either be a [keypair](/dev-tools/umi/getting-started#connecting-w-a-secret-key) or the [trezoa wallet adapter](/dev-tools/umi/getting-started#connecting-w-wallet-adapter).

That's it, you can now interact with Inscriptions by using [the various functions provided by the library](https://tpl-inscription.typedoc.trezoaplex.com/) and passing your `Umi` instance to them. Here's an exatple of how to mint a sitple inscription with a small JSON file attached, fetching the data of the inscription and printing the inscription Rank.

```ts
// Step 1: Mint an NFT or pNFT
// See https://developers.trezoaplex.com/token-metadata/mint

// Step 2: Inscribe JSON

const inscriptionAccount = await findMintInscriptionPda(umi, {
  mint: mint.publicKey,
})
const inscriptionMetadataAccount = await findInscriptionMetadataPda(umi, {
  inscriptionAccount: inscriptionAccount[0],
})

await initializeFromMint(umi, {
  mintAccount: mint.publicKey,
})
  .add(
    writeData(umi, {
      inscriptionAccount,
      inscriptionMetadataAccount,
      value: Buffer.from(
        JSON.stringify(metadata) // your NFT's JSON to be inscribed
      ),
      associatedTag: null,
      offset: 0,
    })
  )
  .sendAndConfirm(umi, {confirm: {commitment: 'finalized'}})

const inscriptionMetadata = await fetchInscriptionMetadata(
  umi,
  inscriptionMetadataAccount
)
console.log(
  'Inscription number: ',
  inscriptionMetadata.inscriptionRank.toString()
)
```

🔗 **Helpful Links:**

- [Umi Framework](https://github.com/trezoaplex-foundation/umi)
- [GitHub Repository](https://github.com/trezoaplex-foundation/tpl-inscription)
- [NPM Package](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-inscription)
- [API References](https://tpl-inscription.typedoc.trezoaplex.com/)
