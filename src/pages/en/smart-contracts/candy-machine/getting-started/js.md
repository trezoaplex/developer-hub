---
title: Getting Started using JavaScript
metaTitle: JavaScript SDK | Candy Machine
description: Get started with Candy Machines using JavaScript
---

Trezoaplex provides a JavaScript library that can be used to interact with Candy Machines. Thanks to the [Umi framework](https://github.com/trezoaplex-foundation/umi), it ships without many opinionated dependencies and, thus, provides a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md) and the Candy Machine JavaScript library.

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-candy-machine
```

Next, you may create your `Umi` instance and install the `tplCandyMachine` plugin like so.

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplCandyMachine } from '@trezoaplex-foundation/tpl-candy-machine'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://127.0.0.1:8899').use(tplCandyMachine())
```

Then you want to tell Umi which wallet to use. This can either be a [keypair](/dev-tools/umi/getting-started#connecting-w-a-secret-key) or the [trezoa wallet adapter](/dev-tools/umi/getting-started#connecting-w-wallet-adapter).

That's it, you can now interact with NFTs by using [the various functions provided by the library](https://tpl-candy-machine.typedoc.trezoaplex.com/) and passing your `Umi` instance to them. Here's an exatple of fetching a candy machine account and its associated candy guard account.

```ts
import { publicKey } from '@trezoaplex-foundation/umi'
import {
  fetchCandyMachine,
  fetchCandyGuard,
} from '@trezoaplex-foundation/tpl-candy-machine'

const candyMachinePublicKey = publicKey('...')
const candyMachine = await fetchCandyMachine(umi, candyMachinePublicKey)
const candyGuard = await fetchCandyGuard(umi, candyMachine.mintAuthority)
```

🔗 **Helpful Links:**

- [Umi Framework](https://github.com/trezoaplex-foundation/umi)
- [GitHub Repository](https://github.com/trezoaplex-foundation/tpl-candy-machine)
- [NPM Package](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-candy-machine)
- [API References](https://tpl-candy-machine.typedoc.trezoaplex.com/)
