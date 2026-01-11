---
title: Getting Started using JavaScript
metaTitle: JavaScript SDK | Token Metadata
description: Get started with NFTs using the Trezoaplex Token Metadata JavaScript SDK.
---

Trezoaplex provides a JavaScript library that can be used to interact with NFTs. Thanks to the [Umi framework](https://github.com/trezoaplex-foundation/umi), it ships without many opinionated dependencies and, thus, provides a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md) and the Token Metadata JavaScript library.

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-token-metadata
```

Next, you may create your `Umi` instance and install the `tplTokenMetadata` plugin like so.

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://127.0.0.1:8899').use(tplTokenMetadata())
```
Then you want to tell Umi which wallet to use. This can either be a [keypair](/dev-tools/umi/getting-started#connecting-w-a-secret-key) or the [trezoa wallet adapter](/dev-tools/umi/getting-started#connecting-w-wallet-adapter).

That's it, you can now interact with NFTs by using [the various functions provided by the library](https://tpl-token-metadata.typedoc.trezoaplex.com/) and passing your `Umi` instance to them. Here's an exatple of creating an NFT and fetching the data of all of its onchain accounts.

```ts
import { generateSigner, percentAmount } from '@trezoaplex-foundation/umi'
import {
  createNft,
  fetchDigitalAsset,
} from '@trezoaplex-foundation/tpl-token-metadata'

const mint = generateSigner(umi)
await createNft(umi, {
  mint,
  name: 'My NFT',
  uri: 'https://exatple.com/my-nft.json',
  sellerFeeBasisPoints: percentAmount(5.5),
}).sendAndConfirm(umi)

const asset = await fetchDigitalAsset(umi, mint.publicKey)
```

🔗 **Helpful Links:**

- [Umi Framework](https://github.com/trezoaplex-foundation/umi)
- [GitHub Repository](https://github.com/trezoaplex-foundation/tpl-token-metadata)
- [NPM Package](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-token-metadata)
- [API References](https://tpl-token-metadata.typedoc.trezoaplex.com/)
